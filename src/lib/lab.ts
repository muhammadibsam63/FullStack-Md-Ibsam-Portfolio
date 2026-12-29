/**
 * The Lab is a reviewed set of flat 2D motion experiments (SVG / DOM / CSS).
 * The CMS can publish, reorder, hide and describe them — but the
 * implementation behind each `key` lives in application code on purpose.
 * No WebGL, no canvas, no three.js anywhere in the Lab.
 */

export const LAB_CATEGORIES = [
  "Particles",
  "Motion",
  "Geometry",
  "Interaction",
  "Typography",
] as const;

export type LabCategory = (typeof LAB_CATEGORIES)[number];

export type LabExperimentDefinition = {
  key: string;
  title: string;
  description: string;
  category: LabCategory;
  controls: string;
  order: number;
};

export const labCatalog: LabExperimentDefinition[] = [
  {
    key: "particle-universe",
    title: "Crimson Particle Constellation",
    description:
      "A flat field of crimson points linked by fine lines, twinkling in the plane of the page. Density, twinkle speed and spread rebuild the formation live.",
    category: "Particles",
    controls: "Density, twinkle speed, spread",
    order: 0,
  },
  {
    key: "liquid-metal",
    title: "Liquid Gradient",
    description:
      "Soft crimson forms drifting and merging across a dark field, built from layered CSS gradients. Intensity, drift speed and tone are adjustable.",
    category: "Motion",
    controls: "Intensity, drift speed, tone",
    order: 1,
  },
  {
    key: "orbital-geometry",
    title: "Orbital Rings",
    description:
      "Concentric flat rings carrying crimson satellites at independent speeds, drawn as SVG and rotated in two dimensions. Pause the system or change the ring count.",
    category: "Geometry",
    controls: "Orbital speed, rings, pause",
    order: 2,
  },
  {
    key: "shader-playground",
    title: "Gradient Playground",
    description:
      "An animated gradient field with a pointer-tracked glow and an equaliser bar strip. Flow speed and distortion update the composition immediately.",
    category: "Motion",
    controls: "Flow speed, distortion, pointer",
    order: 3,
  },
  {
    key: "object-studio",
    title: "Shape Studio",
    description:
      "A flat geometric form — circle, square, triangle or hexagon — rotating in the plane of the page inside guide rings. Geometry, speed, size and fill are adjustable.",
    category: "Geometry",
    controls: "Geometry, rotation, size, fill",
    order: 4,
  },
  {
    key: "magnetic-type",
    title: "Magnetic Typography",
    description:
      "Display type that reacts to the pointer. Each character is displaced toward or away from the cursor using a distance field, without re-rendering React on every frame.",
    category: "Typography",
    controls: "Field strength, radius, reset",
    order: 5,
  },
  {
    key: "spatial-grid",
    title: "Wave Grid",
    description:
      "A flat lattice of dots rippling in a travelling wave from the centre. Amplitude, wave speed and density are adjustable.",
    category: "Interaction",
    controls: "Amplitude, wave speed, density",
    order: 6,
  },
  {
    key: "crimson-field",
    title: "Crimson Drift",
    description:
      "Crimson particles rising and swaying through the frame in flat 2D. Count, drift speed and particle size are adjustable.",
    category: "Particles",
    controls: "Count, drift speed, size",
    order: 7,
  },
];

export const labKeys = labCatalog.map((experiment) => experiment.key);

export function isLabKey(value: string): boolean {
  return labKeys.includes(value);
}

export function labDefinition(key: string) {
  return labCatalog.find((experiment) => experiment.key === key) ?? null;
}
