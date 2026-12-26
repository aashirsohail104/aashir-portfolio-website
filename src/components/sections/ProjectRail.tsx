"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { ProjectMotif } from "./ProjectMotif";
import { ProjectModal } from "./ProjectModal";

type Props = { projects: Project[] };

export function ProjectRail({ projects }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ x: number; y: number; index: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const head = headRef.current;
    const field = fieldRef.current;
    if (!section || !stage || !canvas || !head || !field) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      await document.fonts.ready.catch(() => {});

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const isMobile = window.matchMedia("(max-width: 900px)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.5));
      renderer.setSize(stage.clientWidth, stage.clientHeight, false);
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050507, 0.014);

      const camera = new THREE.PerspectiveCamera(
        48,
        stage.clientWidth / Math.max(1, stage.clientHeight),
        0.1,
        160,
      );
      camera.position.set(0, 0, 0);
      camera.lookAt(0, -0.03, -1);

      // soft red bokeh sprite shared by every particle layer
      const spriteCanvas = document.createElement("canvas");
      spriteCanvas.width = spriteCanvas.height = 128;
      const sctx = spriteCanvas.getContext("2d");
      if (sctx) {
        const g = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, "rgba(255,120,118,1)");
        g.addColorStop(0.25, "rgba(255,42,59,0.85)");
        g.addColorStop(0.6, "rgba(255,30,48,0.28)");
        g.addColorStop(1, "rgba(255,20,40,0)");
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 128, 128);
      }
      const sprite = new THREE.CanvasTexture(spriteCanvas);
      sprite.colorSpace = THREE.SRGBColorSpace;

      const makeField = (
        count: number,
        size: number,
        opacity: number,
        spread: [number, number, number],
        color: number,
      ) => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * spread[0];
          positions[i * 3 + 1] = (Math.random() - 0.5) * spread[1] - 0.6;
          positions[i * 3 + 2] = -Math.random() * spread[2] + 2;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        const mat = new THREE.PointsMaterial({
          size,
          map: sprite,
          transparent: true,
          opacity,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
          color,
        });
        const points = new THREE.Points(geo, mat);
        scene.add(points);
        return { geo, mat, points };
      };

      const dustCount = isMobile ? 800 : 2400;
      const emberCount = isMobile ? 200 : 640;
      const bokehCount = isMobile ? 12 : 30;
      const bigCount = isMobile ? 6 : 12;
      const dustField = makeField(dustCount, 0.045, 0.5, [52, 30, 66], 0xff5566);
      const emberField = makeField(emberCount, 0.22, 0.85, [40, 22, 58], 0xff2a3b);
      const bokehField = makeField(bokehCount, 1.7, 0.13, [40, 18, 50], 0xff2038);
      const bigField = makeField(bigCount, 4.6, 0.1, [36, 16, 46], 0xff1238);

      const bloomSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: sprite,
          color: 0xff1f38,
          transparent: true,
          opacity: 0.38,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      bloomSprite.position.set(-3.3, -1.5, -7.2);
      bloomSprite.scale.set(3.2, 3.2, 1);
      scene.add(bloomSprite);

      let mouseX = 0;
      let mouseY = 0;
      let raf = 0;
      let visible = false;
      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
        },
        { rootMargin: "200px" },
      );
      io.observe(section);

      const onPointer = (event: PointerEvent) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const onResize = () => {
        renderer.setSize(stage.clientWidth, stage.clientHeight, false);
        camera.aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        camera.position.set(mouseX * 0.35, mouseY * 0.22, 0);
        camera.lookAt(mouseX * 0.18, -0.03, -1);
        dustField.points.rotation.y = now * 0.000006;
        emberField.points.rotation.y = now * 0.000011;
        emberField.points.position.y = Math.sin(now * 0.00018) * 0.35;
        bokehField.points.rotation.y = -now * 0.000007;
        bigField.points.rotation.y = -now * 0.000005;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("resize", onResize);
        for (const f of [dustField, emberField, bokehField, bigField]) {
          f.geo.dispose();
          f.mat.dispose();
        }
        bloomSprite.material.dispose();
        sprite.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  // Card choreography: the reference's curved 3D rail. Each card enters far
  // down the rail, sweeps toward the viewer, then flies into its grid cell.
  // Every transform is a pure function of the pinned scroll progress, so
  // reverse scrolling and replay land on exactly the same frames.
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const head = headRef.current;
    const field = fieldRef.current;
    if (!section || !stage || !head || !field) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      head.style.opacity = "1";
      section.dataset.railReady = "1";
      return;
    }

    // Hide the field until the first rail frame is applied, so the grid never
    // flashes before the choreography takes over. The attribute keeps the
    // fallback visible if this effect never runs at all.
    let killed = false;
    let kill: (() => void) | undefined;

    (async () => {
      let gsap: typeof import("gsap").gsap;
      let ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
      let THREE: typeof import("three");
      try {
        const [gsapMod, stMod, threeMod] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("three"),
        ]);
        gsap = gsapMod.gsap;
        ScrollTrigger = stMod.ScrollTrigger;
        THREE = threeMod;
      } catch {
        head.style.opacity = "1";
        section.dataset.railReady = "1";
        return;
      }
      if (killed) return;
      gsap.registerPlugin(ScrollTrigger);
      await document.fonts.ready.catch(() => {});
      if (killed) return;

      // Must match the compact-mode media query in globals.css.
      const compactQuery = window.matchMedia(
        "(max-width: 1024px), (min-width: 1025px) and (max-width: 1199px) and (max-height: 680px)",
      );
      let compact = compactQuery.matches;

      const cards = Array.from(
        field.querySelectorAll<HTMLElement>("[data-rail-card]"),
      );
      if (!cards.length) {
        head.style.opacity = "1";
        section.dataset.railReady = "1";
        return;
      }

      // Reference desktop scene: FOV 42, camera z 9, 3.4-unit-wide cards.
      // Rail/card framing is rebuilt in measure() so compact mode stays
      // responsive to both width and height (including rotation).
      const FOV = 42;
      const CAM_Z = 9;
      const DESKTOP_CARD_W = 3.4;
      let CARD_W = DESKTOP_CARD_W;
      const RAIL_SPAN = 1.7;
      const FLY_SPAN = 0.35;
      const HOLD = 0.12;
      // The reference spaces 9 cards by 0.13, so its rail covers 1.04 of
      // progress. Keeping that coverage preserves the reference's spatial
      // extent and entry/landing timeline; with 6 projects the cards are
      // simply further apart than in the 9-card original.
      const RAIL_COVERAGE = 1.04;
      const RAIL: ReadonlyArray<readonly [number, number, number]> = [
        [0, 3, -60],
        [-10, 2, -34],
        [-12, 0.5, -14],
        [-7, -0.4, -1],
        [0, -0.8, 3.2],
        [7, -0.4, -1],
        [12, 0.6, -12],
        [9, 1.6, -26],
        [2, 2.2, -34],
      ];
      // Compact curve in normalized viewport half-extents: keeps every card
      // large and on-screen instead of sending phone cards far off-axis.
      const COMPACT_RAIL: ReadonlyArray<readonly [number, number, number]> = [
        [-0.15, 0.25, -8],
        [-0.7, 0.1, -5.2],
        [-0.42, -0.02, -1.8],
        [0, -0.06, 0.8],
        [0.36, -0.05, 0.35],
        [0.85, 0.04, -2.4],
        [0.38, 0.16, -6],
      ];

      const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
      const easeInOutCubic = (v: number) =>
        v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;

      const SAMPLES = 400;
      let pts: import("three").Vector3[] = [];
      let tans: import("three").Vector3[] = [];
      let endPoint = new THREE.Vector3();
      let endTangent = new THREE.Vector3();

      const rebuildRail = () => {
        const halfH = CAM_Z * Math.tan(((FOV * Math.PI) / 180) / 2);
        const halfW = halfH * (stageW / Math.max(1, stageH));
        let points: import("three").Vector3[];
        if (!compact) {
          CARD_W = DESKTOP_CARD_W;
          points = RAIL.map(([x, y, z]) => new THREE.Vector3(x, y, z));
        } else {
          const landscape = stageW > stageH;
          // World card width at z=0 derived from viewport pixels: ~86% of a
          // phone width, 72% of a tablet portrait width, or height-capped in
          // landscape so the card never becomes taller than the stage.
          const targetPx = landscape
            ? Math.min(stageW * 0.56, stageH * 1.5 * 0.42)
            : stageW * (stageW >= 768 ? 0.72 : 0.86);
          CARD_W = targetPx / pxPerUnit;
          const yShift = landscape ? -0.12 * halfH : 0;
          points = COMPACT_RAIL.map(
            ([x, y, z]) =>
              new THREE.Vector3(x * halfW, y * halfH + yShift, z),
          );
        }
        const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
        pts = [];
        tans = [];
        for (let i = 0; i <= SAMPLES; i++) {
          pts.push(curve.getPointAt(i / SAMPLES));
          tans.push(curve.getTangentAt(i / SAMPLES).normalize());
        }
        endPoint = pts[SAMPLES].clone();
        endTangent = tans[SAMPLES].clone();
      };

      const samplePoint = new THREE.Vector3();
      const sampleTangent = new THREE.Vector3();
      const sampleRail = (u: number) => {
        const v = clamp01(u) * SAMPLES;
        const i = Math.min(SAMPLES - 1, Math.floor(v));
        const f = v - i;
        samplePoint.lerpVectors(pts[i], pts[i + 1], f);
        sampleTangent.lerpVectors(tans[i], tans[i + 1], f).normalize();
      };

      // Yaw that turns the card's front along the rail, matching the
      // reference's lookAt basis (tangent flattened, normal kept camera-facing).
      const yawAt = (tan: import("three").Vector3) => {
        const len = Math.hypot(tan.x, tan.z) || 1;
        let fx = -tan.z / len;
        let fz = tan.x / len;
        if (fz < 0) {
          fx = -fx;
          fz = -fz;
        }
        return Math.atan2(fx, fz);
      };

      type RailMetric = {
        el: HTMLElement;
        cx: number;
        cy: number;
        w: number;
        h: number;
        gridX: number;
        gridY: number;
        cellW: number;
        cellH: number;
        side: number;
        vert: number;
      };

      let metrics: RailMetric[] = [];
      let stageW = 0;
      let stageH = 0;
      let pxPerUnit = 1;
      let persp = 1400;
      let fieldLeft = 0;
      let fieldTop = 0;
      let span = 1;
      let spacing = RAIL_COVERAGE;

      const measure = () => {
        const sr = stage.getBoundingClientRect();
        const fr = field.getBoundingClientRect();
        stageW = stage.clientWidth;
        stageH = stage.clientHeight;
        pxPerUnit =
          stageH / (2 * CAM_Z * Math.tan(((FOV * Math.PI) / 180) / 2));
        compact = compactQuery.matches;
        rebuildRail();
        fieldLeft = fr.left - sr.left;
        fieldTop = fr.top - sr.top;
        // A CSS perspective of `CAM_Z * pxPerUnit` with its origin on the
        // camera axis is exactly the reference's pinhole projection: a world
        // point (x, y, z) lands at (x*K, -y*K, z*K) in px and divides by
        // (1 - z/CAM_Z). Anything else distorts cards that sit off-centre.
        persp = CAM_Z * pxPerUnit;
        field.style.perspective = `${persp.toFixed(2)}px`;
        field.style.perspectiveOrigin = `${(stageW / 2 - fieldLeft).toFixed(
          2,
        )}px ${(stageH / 2 - fieldTop).toFixed(2)}px`;

        const lefts = [...new Set(cards.map((c) => c.offsetLeft))].sort(
          (a, b) => a - b,
        );
        const tops = [...new Set(cards.map((c) => c.offsetTop))].sort(
          (a, b) => a - b,
        );
        metrics = cards.map((el) => {
          const w = el.offsetWidth;
          const h = el.offsetHeight;
          const cx = el.offsetLeft + w / 2;
          const cy = el.offsetTop + h / 2;
          const col = lefts.indexOf(el.offsetLeft);
          const row = tops.indexOf(el.offsetTop);
          return {
            el,
            cx,
            cy,
            w,
            h,
            gridX: (fieldLeft + cx - stageW / 2) / pxPerUnit,
            gridY: -(fieldTop + cy - stageH / 2) / pxPerUnit,
            cellW: w / pxPerUnit,
            cellH: h / pxPerUnit,
            side:
              lefts.length > 1 && col === 0
                ? -1
                : lefts.length > 1 && col === lefts.length - 1
                  ? 1
                  : 0,
            vert:
              tops.length > 1 && row === 0
                ? 1
                : tops.length > 1 && row === tops.length - 1
                  ? -1
                  : 0,
          };
        });
        spacing = cards.length > 1 ? RAIL_COVERAGE / (cards.length - 1) : 0;
        span = RAIL_SPAN + FLY_SPAN + (cards.length - 1) * spacing + HOLD;
      };

      const apply = (progress: number) => {
        const p = clamp01(progress);
        for (let e = 0; e < metrics.length; e++) {
          const m = metrics[e];
          const cursor = p * span - e * spacing;
          const rail = clamp01(cursor / RAIL_SPAN);
          const fly = clamp01((cursor - RAIL_SPAN) / FLY_SPAN);
          const opacity = cursor <= 0 ? 0 : Math.min(1, cursor / 0.12);

          sampleRail(rail);
          let wx = samplePoint.x;
          let wy = samplePoint.y;
          let wz = samplePoint.z;
          let yaw = yawAt(sampleTangent);
          let roll = 0;
          let width = CARD_W;

          if (fly > 0) {
            const f = easeInOutCubic(fly);
            const a = 1 - f;
            const controlX = m.gridX + m.side * m.cellW * 0.9;
            const controlY = m.gridY + m.vert * m.cellH * 1.6;
            wx = a * a * endPoint.x + 2 * a * f * controlX + f * f * m.gridX;
            wy = a * a * endPoint.y + 2 * a * f * controlY + f * f * m.gridY;
            wz = a * a * endPoint.z + 2 * a * f * 1.2 + f * f * 0;
            yaw = yawAt(endTangent) * a;
            roll = Math.sin(Math.PI * f) * 0.18 * (m.side || m.vert || 1);
            width = CARD_W + (m.cellW - CARD_W) * f;
          }

          const factor = CAM_Z / (CAM_Z - wz);
          // Uniform CSS scale that turns the card's layout width into its
          // projected world width, then the exact camera position in px.
          const scale = (width * pxPerUnit) / m.w;
          const sx = stageW / 2 + wx * pxPerUnit;
          const sy = stageH / 2 - wy * pxPerUnit;
          const tx = sx - fieldLeft - m.cx;
          const ty = sy - fieldTop - m.cy;
          const z = wz * pxPerUnit;

          m.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${z.toFixed(2)}px) scale(${scale.toFixed(5)}) rotateY(${yaw.toFixed(4)}rad) rotateZ(${(-roll).toFixed(4)}rad)`;
          m.el.style.opacity = opacity.toFixed(3);
          m.el.style.zIndex = String(1000 + Math.round(factor * 100));
          m.el.style.pointerEvents = opacity > 0.3 ? "" : "none";
        }
      };

      // Re-measure when the viewport crosses into or out of compact mode
      // (rotation, resize). onRefresh inside the tween runs measure + apply.
      const onCompactChange = () => {
        compact = compactQuery.matches;
        ScrollTrigger.refresh();
      };
      compactQuery.addEventListener("change", onCompactChange);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          head,
          { opacity: 0, y: 20, filter: "blur(12px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            ease: "power2.out",
            duration: 1.1,
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
          },
        );

        const state = { p: 0 };
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => apply(state.p),
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              measure();
              apply(self.progress);
            },
          },
        });

        measure();
        apply(0);
        section.dataset.railReady = "1";
      }, section);

      kill = () => {
        compactQuery.removeEventListener("change", onCompactChange);
        ctx.revert();
        for (const m of metrics) {
          m.el.style.transform = "";
          m.el.style.opacity = "";
          m.el.style.zIndex = "";
          m.el.style.pointerEvents = "";
        }
        delete section.dataset.railReady;
        field.style.perspective = "";
        field.style.perspectiveOrigin = "";
        head.style.opacity = "";
      };
    })();

    return () => {
      killed = true;
      kill?.();
    };
  }, []);

  return (
    <section className="project-rail" id="projects" ref={sectionRef} aria-labelledby="rail-title">
      <div className="rail-stage" ref={stageRef} data-no-ripple>
        <div className="rail-head" ref={headRef} style={{ opacity: 0 }}>
          <span className="section-eyebrow">Featured Works</span>
          <h2 className="section-title" id="rail-title">
            Projects.
          </h2>
          <div className="section-rule" />
        </div>
        <canvas ref={canvasRef} className="rail-canvas" aria-hidden="true" />
        <div className="rail-field" ref={fieldRef}>
          {projects.map((project, index) => {
            const href = project.live ?? project.repo;
            return (
              <a
                key={project.slug}
                className="rail-card"
                data-rail-card
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-haspopup="dialog"
                aria-label={`${project.title} — open project details`}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  setTip({ x: event.clientX, y: event.clientY, index });
                }}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse" || !tip) return;
                  setTip({ x: event.clientX, y: event.clientY, index });
                }}
                onPointerLeave={() => setTip(null)}
                onClick={(event) => {
                  event.preventDefault();
                  setTip(null);
                  setActive(index);
                }}
              >
                <span className="rail-card-index">{String(index + 1).padStart(2, "0")}</span>
                <div className="rail-card-art" aria-hidden="true">
                  <ProjectMotif index={index} />
                </div>
                <div className="rail-card-copy">
                  <h3 className="rail-card-title">{project.title}</h3>
                  <p className="rail-card-sub">{project.tagline}</p>
                  <ul className="rail-card-chips" aria-label="Stack">
                    {project.stack.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </a>
            );
          })}
        </div>
        {tip ? (
          <div
            className="rail-tip"
            style={{
              left: Math.min(tip.x + 14, window.innerWidth - 230),
              top: Math.min(tip.y + 14, window.innerHeight - 96),
            }}
            aria-hidden="true"
          >
            <span className="rail-tip-cat">{projects[tip.index].category}</span>
            <strong className="rail-tip-title">{projects[tip.index].title}</strong>
            <span className="rail-tip-sub">{projects[tip.index].tagline}</span>
          </div>
        ) : null}
      </div>
      {active !== null ? (
        <ProjectModal
          projects={projects}
          index={active}
          onClose={() => setActive(null)}
          onNavigate={(delta) =>
            setActive((current) =>
              current === null
                ? current
                : (current + delta + projects.length) % projects.length,
            )
          }
          onInquire={() => {
            setActive(null);
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      ) : null}
    </section>
  );
}
