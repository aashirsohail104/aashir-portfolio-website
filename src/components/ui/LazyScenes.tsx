"use client";

import dynamic from "next/dynamic";

// Lazy-load below-fold Three.js/canvas scenes so they don't block initial load
const ParticleField = dynamic(
  () =>
    import("@/components/scene/ParticleField").then((mod) => mod.ParticleField),
  { ssr: false, loading: () => null },
);
const SparkCursor = dynamic(
  () => import("@/components/scene/SparkCursor").then((mod) => mod.SparkCursor),
  { ssr: false, loading: () => null },
);

export function LazyScenes() {
  return (
    <>
      <ParticleField />
      <SparkCursor />
    </>
  );
}
