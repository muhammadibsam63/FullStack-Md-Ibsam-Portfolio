"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/** Placeholder while an experiment's chunk downloads. */
function SceneLoading() {
  return (
    <div className="flex h-[420px] items-center justify-center border border-line bg-[#17070c] sm:h-[540px]">
      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
        Loading experiment
      </p>
    </div>
  );
}

const ParticleConstellation = dynamic(
  () => import("./experiments2d").then((mod) => mod.ParticleConstellation),
  { ssr: false, loading: SceneLoading },
);
const LiquidGradient = dynamic(
  () => import("./experiments2d").then((mod) => mod.LiquidGradient),
  { ssr: false, loading: SceneLoading },
);
const OrbitalRings = dynamic(
  () => import("./experiments2d").then((mod) => mod.OrbitalRings),
  { ssr: false, loading: SceneLoading },
);
const GradientPlayground = dynamic(
  () => import("./experiments2d").then((mod) => mod.GradientPlayground),
  { ssr: false, loading: SceneLoading },
);
const ShapeStudio = dynamic(
  () => import("./experiments2d").then((mod) => mod.ShapeStudio),
  { ssr: false, loading: SceneLoading },
);
const MagneticType = dynamic(() => import("./experiments/MagneticType"), {
  ssr: false,
  loading: SceneLoading,
});
const WaveGrid = dynamic(
  () => import("./experiments2d").then((mod) => mod.WaveGrid),
  { ssr: false, loading: SceneLoading },
);
const CrimsonDrift = dynamic(
  () => import("./experiments2d").then((mod) => mod.CrimsonDrift),
  { ssr: false, loading: SceneLoading },
);

/**
 * Implementations are keyed by the same `key` stored in the database. The CMS
 * can only choose from these reviewed 2D components; each loads on demand.
 */
export const labRegistry: Record<string, ComponentType> = {
  "particle-universe": ParticleConstellation,
  "liquid-metal": LiquidGradient,
  "orbital-geometry": OrbitalRings,
  "shader-playground": GradientPlayground,
  "object-studio": ShapeStudio,
  "magnetic-type": MagneticType,
  "spatial-grid": WaveGrid,
  "golden-field": CrimsonDrift,
};
