"use client";

import { useEffect, useRef } from "react";
import type { TechItem } from "@/content/skills";

type Props = { techs: TechItem[] };

/**
 * Slide-by-slide Three.js technology showcase.
 *
 * The section keeps the reference's card grid for the six capability areas and
 * replaces the reference's static tech tiles with an original 3D carousel:
 * nine glass cards on a shallow arc, one in focus at a time, driven by a single
 * GSAP ScrollTrigger. Everything is a pure function of scroll progress, so
 * forward, reverse, replay and refresh all land on identical frames.
 */
export function TechStackShowcase({ techs }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const head = headRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const dots = dotsRef.current;
    const count = countRef.current;
    const hint = hintRef.current;
    if (!root || !head || !stage || !canvas || !dots || !count || !hint) return;

    // Reduced motion and browsers without WebGL keep the reference's static
    // tile grid. The markup is already in the DOM, so this is a no-op visual
    // state rather than a second component tree.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    if (!gl) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      let THREE: typeof import("three");
      let gsap: typeof import("gsap").gsap;
      let ST: typeof import("gsap/ScrollTrigger").ScrollTrigger;
      try {
        const [threeMod, gsapMod, stMod] = await Promise.all([
          import("three"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        THREE = threeMod;
        gsap = gsapMod.gsap;
        ST = stMod.ScrollTrigger;
      } catch {
        return;
      }
      if (disposed) return;
      gsap.registerPlugin(ST);

      // Switch to the pinned layout before measuring: the stage is display:none
      // in the fallback state, so it has no box until this attribute flips.
      root.dataset.techMode = "rail";

      const isMobile = window.matchMedia("(max-width: 900px)").matches;

      // Baked card faces need the real face before they are drawn.
      await document.fonts.ready.catch(() => {});
      await Promise.all([
        document.fonts.load('700 62px "General Sans"').catch(() => {}),
        document.fonts.load('600 22px "General Sans"').catch(() => {}),
      ]);
      if (disposed) return;

      const loadImage = (src: string) =>
        new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.decoding = "async";
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = src;
        });

      const logoImages = await Promise.all(
        techs.map((tech) =>
          Promise.all(tech.logos.map((logo) => loadImage(logo.src))),
        ),
      );
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: !isMobile,
          powerPreference: "high-performance",
        });
      } catch {
        root.dataset.techMode = "fallback";
        return;
      }

      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);

      // --- card face -------------------------------------------------------
      const TW = 720;
      const TH = 1008;
      const hexAlpha = (hex: string, alpha: number) => {
        const h = hex.replace("#", "");
        const full =
          h.length === 3
            ? h
                .split("")
                .map((c) => c + c)
                .join("")
            : h;
        const r = Number.parseInt(full.slice(0, 2), 16);
        const g = Number.parseInt(full.slice(2, 4), 16);
        const b = Number.parseInt(full.slice(4, 6), 16);
        return `rgba(${r},${g},${b},${alpha})`;
      };

      const fitText = (
        ctx: CanvasRenderingContext2D,
        text: string,
        maxWidth: number,
        start: number,
        weight: number,
        family: string,
      ) => {
        let size = start;
        do {
          ctx.font = `${weight} ${size}px ${family}`;
          if (ctx.measureText(text).width <= maxWidth) break;
          size -= 2;
        } while (size > 26);
        return size;
      };

      const makeCardCanvas = (tech: TechItem, index: number, art: (HTMLImageElement | null)[]) => {
        const c = document.createElement("canvas");
        c.width = TW;
        c.height = TH;
        const ctx = c.getContext("2d");
        if (!ctx) return c;

        const R = 62;
        const path = () => {
          ctx.beginPath();
          ctx.roundRect(1.5, 1.5, TW - 3, TH - 3, R);
        };

        ctx.save();
        path();
        ctx.clip();

        // glass body: lit at the top, sinking to near-black at the base
        let g = ctx.createLinearGradient(0, 0, 0, TH);
        g.addColorStop(0, "rgba(48,46,58,0.66)");
        g.addColorStop(0.34, "rgba(26,25,33,0.58)");
        g.addColorStop(0.72, "rgba(13,12,17,0.66)");
        g.addColorStop(1, "rgba(8,7,11,0.78)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, TW, TH);

        // soft sheen sweeping from the upper-left corner
        g = ctx.createLinearGradient(0, 0, TW * 0.9, TH * 0.72);
        g.addColorStop(0, "rgba(255,255,255,0.11)");
        g.addColorStop(0.28, "rgba(255,255,255,0.028)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, TW, TH);

        // brand halo behind the mark
        const halo = ctx.createRadialGradient(
          TW * 0.5,
          TH * 0.405,
          0,
          TW * 0.5,
          TH * 0.405,
          TH * 0.34,
        );
        const haloAlpha = tech.accent.toLowerCase() === "#ffffff" ? 0.05 : 0.15;
        halo.addColorStop(0, hexAlpha(tech.accent, haloAlpha));
        halo.addColorStop(0.55, hexAlpha(tech.accent, haloAlpha * 0.32));
        halo.addColorStop(1, hexAlpha(tech.accent, 0));
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, TW, TH);

        // house red pooling from the lower-left, matching the site palette
        const blush = ctx.createRadialGradient(
          TW * 0.02,
          TH * 1.04,
          0,
          TW * 0.02,
          TH * 1.04,
          TH * 0.62,
        );
        blush.addColorStop(0, "rgba(225,29,46,0.2)");
        blush.addColorStop(0.5, "rgba(225,29,46,0.055)");
        blush.addColorStop(1, "rgba(225,29,46,0)");
        ctx.fillStyle = blush;
        ctx.fillRect(0, 0, TW, TH);

        // bottom shade keeps the segment rail readable
        g = ctx.createLinearGradient(0, TH * 0.62, 0, TH);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(1, "rgba(0,0,0,0.3)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, TW, TH);

        ctx.restore();

        // border and top highlight
        ctx.save();
        path();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = "rgba(255,255,255,0.2)";
        ctx.stroke();
        ctx.restore();
        ctx.save();
        path();
        ctx.clip();
        g = ctx.createLinearGradient(0, 0, 0, TH * 0.45);
        g.addColorStop(0, "rgba(255,255,255,0.5)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.roundRect(1.5, 1.5, TW - 3, TH - 3, R);
        ctx.stroke();
        ctx.restore();

        // inner bevel: a second hairline that reads as glass thickness
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(18, 18, TW - 36, TH - 36, R - 16);
        ctx.strokeStyle = "rgba(255,255,255,0.055)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();

        // upper meta row
        ctx.textBaseline = "top";
        ctx.textAlign = "left";
        ctx.fillStyle = "rgba(255,255,255,0.62)";
        ctx.font = '600 32px "General Sans", system-ui, sans-serif';
        ctx.fillText(String(index + 1).padStart(2, "0"), 52, 44);
        g = ctx.createLinearGradient(104, 0, 160, 0);
        g.addColorStop(0, "rgba(255,255,255,0.3)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(104, 60, 56, 1.6);

        ctx.textAlign = "right";
        ctx.fillStyle = hexAlpha(tech.accent, 0.9);
        ctx.beginPath();
        ctx.arc(TW - 55, 60, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.28)";
        ctx.font = '600 21px "General Sans", system-ui, sans-serif';
        ctx.fillText(`/ ${String(techs.length).padStart(2, "0")}`, TW - 72, 46);

        // marks
        const marks = art.filter((img): img is HTMLImageElement => !!img);
        const logoY = TH * 0.405;
        if (marks.length > 1) {
          const size = TW * 0.235;
          const gap = 42;
          const total = marks.length * size + (marks.length - 1) * gap;
          marks.forEach((img, i) => {
            const x = TW / 2 - total / 2 + i * (size + gap);
            ctx.drawImage(img, x, logoY - size / 2, size, size);
          });
        } else if (marks[0]) {
          const size = TW * 0.35;
          ctx.drawImage(marks[0], TW / 2 - size / 2, logoY - size / 2, size, size);
        }

        // hairline under the mark
        g = ctx.createLinearGradient(TW * 0.2, 0, TW * 0.8, 0);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.5, "rgba(255,255,255,0.14)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(TW * 0.2, TH * 0.635, TW * 0.6, 1.4);

        // name
        const family = '"General Sans", system-ui, sans-serif';
        const nameSize = fitText(ctx, tech.name, TW * 0.82, 62, 700, family);
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#ffffff";
        ctx.font = `700 ${nameSize}px ${family}`;
        ctx.fillText(tech.name, TW / 2, TH * 0.735);

        // role line in the brand colour
        ctx.fillStyle = hexAlpha(tech.accent, 0.9);
        ctx.font = '700 20px "General Sans", system-ui, sans-serif';
        ctx.fillText(tech.note.toUpperCase(), TW / 2, TH * 0.805);

        // progress line: the filled part is this card's position in the set
        const railY = TH - 66;
        const railX0 = 52;
        const railW = TW - railX0 * 2;
        g = ctx.createLinearGradient(railX0, 0, railX0 + railW, 0);
        g.addColorStop(0, "rgba(255,255,255,0.2)");
        g.addColorStop(1, "rgba(255,255,255,0.12)");
        ctx.fillStyle = g;
        ctx.fillRect(railX0, railY, railW, 2);
        const done = (index + 1) / techs.length;
        ctx.fillStyle = hexAlpha(tech.accent, 0.95);
        ctx.fillRect(railX0, railY - 1, railW * done, 4);
        ctx.beginPath();
        ctx.arc(railX0 + railW * done, railY + 1, 5, 0, Math.PI * 2);
        ctx.fillStyle = hexAlpha(tech.accent, 0.95);
        ctx.fill();

        return c;
      };

      const glowCanvas = document.createElement("canvas");
      glowCanvas.width = glowCanvas.height = 256;
      {
        const gctx = glowCanvas.getContext("2d");
        if (gctx) {
          const g = gctx.createRadialGradient(128, 128, 0, 128, 128, 128);
          g.addColorStop(0, "rgba(255,60,80,0.9)");
          g.addColorStop(0.35, "rgba(225,29,46,0.34)");
          g.addColorStop(0.7, "rgba(180,16,32,0.08)");
          g.addColorStop(1, "rgba(120,8,20,0)");
          gctx.fillStyle = g;
          gctx.fillRect(0, 0, 256, 256);
        }
      }
      const glowTexture = new THREE.CanvasTexture(glowCanvas);
      glowTexture.colorSpace = THREE.SRGBColorSpace;

      // Contact shadow under each card: grounds it in the stage without a floor
      // plane, and costs one shared texture for the whole set.
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = 256;
      shadowCanvas.height = 96;
      {
        const sctx = shadowCanvas.getContext("2d");
        if (sctx) {
          const g = sctx.createRadialGradient(128, 48, 0, 128, 48, 128);
          g.addColorStop(0, "rgba(0,0,0,0.85)");
          g.addColorStop(0.45, "rgba(0,0,0,0.42)");
          g.addColorStop(0.75, "rgba(0,0,0,0.12)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          sctx.fillStyle = g;
          sctx.fillRect(0, 0, 256, 96);
        }
      }
      const shadowTexture = new THREE.CanvasTexture(shadowCanvas);

      // --- geometry --------------------------------------------------------
      const CARD_W = 4.15;
      const CARD_H = 5.81;
      const SPACING = 5.15;
      const DEPTH = 2.3;
      const CAM_Z = 10.4;

      const radius = 0.3;
      const shape = new THREE.Shape();
      shape.moveTo(-CARD_W / 2 + radius, -CARD_H / 2);
      shape.lineTo(CARD_W / 2 - radius, -CARD_H / 2);
      shape.absarc(CARD_W / 2 - radius, -CARD_H / 2 + radius, radius, -Math.PI / 2, 0, false);
      shape.lineTo(CARD_W / 2, CARD_H / 2 - radius);
      shape.absarc(CARD_W / 2 - radius, CARD_H / 2 - radius, radius, 0, Math.PI / 2, false);
      shape.lineTo(-CARD_W / 2 + radius, CARD_H / 2);
      shape.absarc(-CARD_W / 2 + radius, CARD_H / 2 - radius, radius, Math.PI / 2, Math.PI, false);
      shape.lineTo(-CARD_W / 2, -CARD_H / 2 + radius);
      shape.absarc(-CARD_W / 2 + radius, -CARD_H / 2 + radius, radius, Math.PI, Math.PI * 1.5, false);
      const panelGeometry = new THREE.ShapeGeometry(shape, 12);
      const faceGeometry = new THREE.PlaneGeometry(CARD_W, CARD_H);

      const ambient = new THREE.AmbientLight(0xffffff, 0.4);
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(5, 7, 9);
      const redRim = new THREE.PointLight(0xff2a3b, 80, 44, 2);
      redRim.position.set(-7, 2, 7);
      const coolRim = new THREE.DirectionalLight(0xb8c6ff, 0.8);
      coolRim.position.set(-4, 2, -8);
      scene.add(ambient, key, redRim, coolRim);

      type Card = {
        group: import("three").Group;
        panel: import("three").Mesh;
        panelMat: import("three").MeshPhysicalMaterial;
        faceMat: import("three").MeshBasicMaterial;
        glowMat: import("three").SpriteMaterial;
        shadowMat: import("three").SpriteMaterial;
      };

      const cards: Card[] = [];
      const textures: import("three").Texture[] = [];

      techs.forEach((tech, i) => {
        const tex = new THREE.CanvasTexture(makeCardCanvas(tech, i, logoImages[i]));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        textures.push(tex);

        const group = new THREE.Group();
        const panelMat = new THREE.MeshPhysicalMaterial({
          color: 0x0a090d,
          metalness: 0.5,
          roughness: 0.26,
          clearcoat: 1,
          clearcoatRoughness: 0.12,
          transparent: true,
          opacity: 0.9,
        });
        const panel = new THREE.Mesh(panelGeometry, panelMat);
        panel.renderOrder = 1;

        const faceMat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          depthWrite: false,
        });
        const face = new THREE.Mesh(faceGeometry, faceMat);
        face.position.z = 0.012;
        face.renderOrder = 2;

        const glowMat = new THREE.SpriteMaterial({
          map: glowTexture,
          color: 0xff2038,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const glow = new THREE.Sprite(glowMat);
        glow.scale.set(CARD_W * 2.6, CARD_H * 2, 1);
        glow.position.z = -0.6;
        glow.renderOrder = 0;

        const shadowMat = new THREE.SpriteMaterial({
          map: shadowTexture,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const shadow = new THREE.Sprite(shadowMat);
        shadow.scale.set(CARD_W * 2.5, 1.15, 1);
        shadow.position.set(0, -CARD_H / 2 - 0.62, -0.5);
        shadow.renderOrder = -1;

        group.add(shadow, glow, panel, face);
        scene.add(group);
        cards.push({ group, panel, panelMat, faceMat, glowMat, shadowMat });
      });

      // --- layout and progress mapping ------------------------------------
      // The cursor advances in whole steps with a short hold at every card, so
      // any resting scroll position frames exactly one technology. Only the
      // swap itself shows two, and it takes a fraction of one step.
      const N = techs.length;
      const ENTER = 0.34;
      const ENTER_FRAC = 0.075;
      const HOLD_FRAC = 0.055;
      const STEP_FRAC = (1 - ENTER_FRAC - HOLD_FRAC) / Math.max(1, N - 1);
      const SETTLE = 0.42;

      let stageW = 0;
      let stageH = 0;
      let visible = true;
      let lastIndex = -1;
      let spacingX = SPACING;
      let sinkY = 0.3;

      const resize = () => {
        stageW = stage.clientWidth;
        stageH = stage.clientHeight;
        if (!stageW || !stageH) return;
        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75),
        );
        renderer.setSize(stageW, stageH, false);
        camera.aspect = stageW / stageH;
        camera.updateProjectionMatrix();

        // Fit the card to the stage in both axes: a narrow phone stage would
        // otherwise crop the card sideways at the desktop camera distance.
        const halfFov = (camera.fov * Math.PI) / 360;
        const tanHalf = Math.tan(halfFov);
        const fitHeight = (CARD_H * 1.24) / 2 / tanHalf;
        const fitWidth = (CARD_W * 1.35) / 2 / (tanHalf * camera.aspect);
        camera.position.set(0, 0, Math.max(CAM_Z, fitHeight, fitWidth));
        camera.lookAt(0, 0, 0);
        scene.updateMatrixWorld();

        // A phone stage is too narrow for two cards side by side: keep the exit
        // lateral but swing the card down and back so nothing is cropped.
        const halfW = camera.position.z * tanHalf * camera.aspect;
        spacingX = Math.min(SPACING, halfW * 0.82);
        sinkY = camera.aspect < 1.15 ? 1.05 : 0.3;
      };

      const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
      const smoothstep = (a: number, b: number, v: number) => {
        const t = clamp01((v - a) / (b - a));
        return t * t * (3 - 2 * t);
      };

      /** Continuous card position in step units: 0 = first card in focus. */
      const cursorAt = (p: number) => {
        if (p < ENTER_FRAC) {
          return -ENTER + ENTER * smoothstep(0, 1, p / ENTER_FRAC);
        }
        const q = (p - ENTER_FRAC) / STEP_FRAC;
        const i = Math.floor(q);
        if (i >= N - 1) return N - 1;
        return i + smoothstep(SETTLE, 1, q - i);
      };

      const apply = (progress: number) => {
        const p = clamp01(progress);
        const cursor = cursorAt(p);

        for (let i = 0; i < N; i++) {
          const card = cards[i];
          const d = i - cursor;
          const ad = Math.abs(d);
          const near = Math.min(ad, 1.3);

          const vis = 1 - smoothstep(0.2, 0.85, ad);
          const lift = 1 - smoothstep(0, 0.55, ad);
          const group = card.group;

          group.position.x = d * spacingX;
          group.position.y = -sinkY * near + 0.1 * lift;
          group.position.z = -DEPTH * near + 0.28 * lift;

          const yaw = Math.max(-1.1, Math.min(1.1, d * 0.85));
          group.rotation.set(0.03 * near, -yaw, -0.015 * d);
          group.scale.setScalar(1 - 0.16 * near + 0.012 * lift);

          group.visible = vis > 0.004;
          card.panelMat.opacity = 0.92 * vis;
          card.faceMat.opacity = vis;
          card.glowMat.opacity = 0.4 * lift * vis;
          card.shadowMat.opacity = 0.42 * lift * vis;
        }

        const active = Math.max(0, Math.min(N - 1, Math.round(cursor)));
        count.textContent = String(active + 1).padStart(2, "0");
        hint.style.opacity = String(1 - clamp01(p / 0.05));
        if (active !== lastIndex) {
          lastIndex = active;
          root.dataset.techSlide = String(active + 1);
          for (let i = 0; i < dots.children.length; i++) {
            dots.children[i].classList.toggle("is-active", i === active);
          }
        }
      };

      const render = () => {
        if (!visible) return;
        renderer.render(scene, camera);
      };

      resize();
      apply(0);
      render();
      root.dataset.techReady = "1";

      // --- scroll orchestration ------------------------------------------
      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) render();
        },
        { rootMargin: "180px 0px" },
      );
      io.observe(root);

      const onVisibility = () => {
        visible = !document.hidden;
        if (visible) render();
      };
      document.addEventListener("visibilitychange", onVisibility);

      const state = { p: 0 };
      const ctx = gsap.context(() => {
        gsap.fromTo(
          head,
          { opacity: 0, y: 28, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            ease: "power2.out",
            duration: 1.05,
            scrollTrigger: { trigger: root, start: "top 76%", once: true },
          },
        );

        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => {
            apply(state.p);
            render();
          },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.55,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              resize();
              apply(self.progress);
              render();
            },
          },
        });

        requestAnimationFrame(() => ST.refresh());
      }, root);

      cleanup = () => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        ctx.revert();
        for (const card of cards) {
          card.panelMat.dispose();
          card.faceMat.dispose();
          card.glowMat.dispose();
          card.shadowMat.dispose();
        }
        for (const tex of textures) tex.dispose();
        glowTexture.dispose();
        shadowTexture.dispose();
        panelGeometry.dispose();
        faceGeometry.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        root.dataset.techMode = "fallback";
        delete root.dataset.techReady;
        delete root.dataset.techSlide;
      };
    })().catch(() => {
      // Any failure leaves the accessible static grid in place.
      root.dataset.techMode = "fallback";
      delete root.dataset.techReady;
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [techs]);

  return (
    <div
      className="tech-showcase"
      ref={rootRef}
      data-tech-mode="fallback"
      data-no-ripple
    >
      <div className="tech-pin">
        <div className="tech-pin-head" ref={headRef}>
          <span className="section-eyebrow">Languages &amp; Tools</span>
          <h3 className="tech-stack-title" id="tech-stack-title">
            My Tech Stack.
          </h3>
          <div className="tech-rule" aria-hidden="true" />
        </div>

        <div className="tech-stage" ref={stageRef}>
          <canvas ref={canvasRef} className="tech-canvas" aria-hidden="true" />
          <p className="tech-hint" ref={hintRef} aria-hidden="true">
            Scroll to explore
          </p>
          <div className="tech-hud" aria-hidden="true">
            <span className="tech-count">
              <span ref={countRef}>01</span>
              <span className="tech-count-total">/ 09</span>
            </span>
            <div className="tech-dots" ref={dotsRef}>
              {techs.map((tech) => (
                <span className="tech-dot" key={tech.id} />
              ))}
            </div>
          </div>
        </div>

        <ul className="tech-grid" aria-label="Technology stack">
          {techs.map((tech) => (
            <li className="tech-tile" key={tech.id}>
              <span className="tech-logo">
                {tech.logos.map((logo) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={logo.src}
                    src={logo.src}
                    alt={logo.alt}
                    width={64}
                    height={64}
                    loading="lazy"
                  />
                ))}
              </span>
              <span className="tech-name">{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
