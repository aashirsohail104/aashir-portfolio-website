"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed additive particle field behind the page — the reference's signature
 * red ember drift. Three.js Points with a custom shader, capped DPR and count.
 */
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const count = isMobile ? 620 : 1500;

      // Probe support first so browsers without WebGL skip quietly instead of
      // letting three log a context-creation error on every mount.
      const probe = document.createElement("canvas");
      const probeGl =
        probe.getContext("webgl2") ?? probe.getContext("webgl");
      const supported = Boolean(probeGl);
      probeGl?.getExtension("WEBGL_lose_context")?.loseContext();
      if (!supported) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        40,
      );
      camera.position.z = 5;

      const positions = new Float32Array(count * 3);
      const seeds = new Float32Array(count);
      const sizes = new Float32Array(count);
      const depths = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 11;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
        positions[i * 3 + 2] = -Math.random() * 4;
        seeds[i] = Math.random();
        sizes[i] = 0.6 + Math.pow(Math.random(), 3) * 3.4;
        depths[i] = 0.2 + Math.random() * 0.8;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
      geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
      geometry.setAttribute("aDepth", new THREE.BufferAttribute(depths, 1));

      const material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uDpr: { value: dpr },
          uScroll: { value: 0 },
        },
        vertexShader: /* glsl */ `
          attribute float aSeed;
          attribute float aSize;
          attribute float aDepth;
          uniform float uTime;
          uniform vec2 uMouse;
          uniform float uDpr;
          uniform float uScroll;
          varying float vAlpha;
          varying float vSeed;
          void main() {
            vec3 p = position;
            float travel = mod(p.y + uTime * (0.035 + aSeed * 0.055), 7.4) - 3.7;
            p.y = travel;
            p.x += uMouse.x * 0.38 * aDepth;
            p.y += uMouse.y * 0.26 * aDepth - uScroll * 0.4 * aDepth;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            float twinkle = 0.55 + 0.45 * sin(uTime * 1.4 + aSeed * 42.0);
            vAlpha = twinkle * (0.25 + aDepth * 0.75);
            vSeed = aSeed;
            gl_PointSize = aSize * uDpr * (9.0 / -mv.z) * (0.7 + aDepth);
          }
        `,
        fragmentShader: /* glsl */ `
          varying float vAlpha;
          varying float vSeed;
          void main() {
            vec2 d = gl_PointCoord - 0.5;
            float dist = length(d);
            if (dist > 0.5) discard;
            float core = smoothstep(0.5, 0.02, dist);
            float glow = smoothstep(0.5, 0.16, dist);
            vec3 hot = vec3(1.0, 0.22, 0.28);
            vec3 warm = vec3(1.0, 0.62, 0.6);
            vec3 col = mix(hot, warm, smoothstep(0.72, 0.98, vSeed));
            float amount = (core * 0.85 + glow * 0.35) * vAlpha;
            gl_FragColor = vec4(col, amount);
          }
        `,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      let mouseX = 0;
      let mouseY = 0;
      let targetX = 0;
      let targetY = 0;
      let scroll = 0;

      const onPointer = (event: PointerEvent) => {
        targetX = event.clientX / window.innerWidth - 0.5;
        targetY = -(event.clientY / window.innerHeight - 0.5);
      };
      const onScroll = () => {
        scroll = window.scrollY / Math.max(1, window.innerHeight);
      };
      const onResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);

      let raf = 0;
      let last = 0;
      const start = performance.now();

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (now - last < 33) return; // ~30fps is plenty for slow embers
        last = now;
        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;
        material.uniforms.uTime.value = (now - start) / 1000;
        material.uniforms.uMouse.value.set(mouseX, mouseY);
        material.uniforms.uScroll.value += (scroll - material.uniforms.uScroll.value) * 0.08;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
