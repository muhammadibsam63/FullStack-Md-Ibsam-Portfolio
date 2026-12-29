"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import {
  LabControlGroup,
  RangeControl,
  ResetControl,
  SegmentedControl,
  ToggleControl,
} from "./controls";
import useReducedMotion from "./useReducedMotion";

/**
 * 2D Lab experiments — flat SVG / DOM / CSS motion only.
 * No canvas, no WebGL, no three.js anywhere in the Lab.
 */

function Stage({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative h-[420px] overflow-hidden border border-line bg-[#17070c] sm:h-[540px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-25" aria-hidden />
      {children}
      <span className="absolute bottom-3 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
        2D motion · live
      </span>
    </div>
  );
}

/** Deterministic pseudo-random so SSR and client render the same field. */
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

/* 01 — Crimson particle constellation (flat SVG) */
export function ParticleConstellation() {
  const reduced = useReducedMotion();
  const [density, setDensity] = useState(90);
  const [speed, setSpeed] = useState(1);
  const [spread, setSpread] = useState(1);

  const points = useMemo(() => {
    const random = seeded(42);
    return Array.from({ length: 160 }, (_, index) => {
      const angle = random() * Math.PI * 2;
      const radius = Math.sqrt(random()) * 240;
      return {
        id: index,
        x: 400 + Math.cos(angle) * radius * 1.45,
        y: 270 + Math.sin(angle) * radius * 0.92,
        r: 1 + random() * 2.4,
        delay: random() * 4,
      };
    });
  }, []);

  const visible = points.slice(0, density);

  return (
    <div>
      <Stage label="Crimson particle constellation — flat points linked by fine lines">
        <svg viewBox="0 0 800 540" className="absolute inset-0 h-full w-full" aria-hidden>
          <g
            style={{
              transform: `translate(400px, 270px) scale(${spread}) translate(-400px, -270px)`,
              transition: "transform 600ms cubic-bezier(.16,1,.3,1)",
            }}
          >
            {visible.map((point, index) => {
              const next = visible[(index + 7) % visible.length];
              return (
                <line
                  key={`line-${point.id}`}
                  x1={point.x}
                  y1={point.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="rgba(225,29,72,0.13)"
                  strokeWidth="1"
                />
              );
            })}
            {visible.map((point) => (
              <circle
                key={point.id}
                cx={point.x}
                cy={point.y}
                r={point.r}
                fill="#e11d48"
                className={reduced ? undefined : "anim-twinkle"}
                style={{ animationDelay: `${point.delay}s`, animationDuration: `${3.2 / speed}s` }}
              />
            ))}
            <circle cx="400" cy="270" r="7" fill="#e11d48" />
            <circle cx="400" cy="270" r="20" fill="none" stroke="rgba(225,29,72,0.5)" />
          </g>
        </svg>
      </Stage>
      <LabControlGroup>
        <RangeControl label="Density" value={density} min={24} max={160} step={2} onChange={setDensity} />
        <RangeControl label="Twinkle speed" value={speed} min={0.3} max={2.4} step={0.1} suffix="x" onChange={setSpeed} />
        <RangeControl label="Spread" value={spread} min={0.55} max={1.25} step={0.05} suffix="x" onChange={setSpread} />
        <ResetControl
          onReset={() => {
            setDensity(90);
            setSpeed(1);
            setSpread(1);
          }}
        />
      </LabControlGroup>
    </div>
  );
}

/* 02 — Liquid gradient (CSS blobs) */
export function LiquidGradient() {
  const reduced = useReducedMotion();
  const [intensity, setIntensity] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [tone, setTone] = useState<"crimson" | "mono" | "duo">("crimson");

  const blobs = {
    crimson: ["rgba(225,29,72,0.5)", "rgba(251,113,133,0.34)", "rgba(255,228,233,0.16)"],
    mono: ["rgba(255,241,242,0.34)", "rgba(232,167,174,0.26)", "rgba(225,29,72,0.18)"],
    duo: ["rgba(225,29,72,0.46)", "rgba(255,228,233,0.3)", "rgba(160,90,105,0.3)"],
  }[tone];

  return (
    <div>
      <Stage label="Liquid gradient — soft crimson forms drifting across a dark field">
        {blobs.map((color, index) => (
          <div
            key={color}
            aria-hidden
            className={`absolute rounded-full blur-3xl ${reduced ? "" : "anim-blob"}`}
            style={{
              width: `${340 + index * 90}px`,
              height: `${340 + index * 90}px`,
              left: `${12 + index * 26}%`,
              top: `${8 + index * 18}%`,
              background: `radial-gradient(circle, ${color}, transparent 65%)`,
              opacity: intensity,
              animationDuration: `${(13 + index * 4) / speed}s`,
              animationDelay: `${index * -4}s`,
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
          <p className="font-display text-[clamp(2.4rem,7vw,5rem)] font-bold uppercase leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(255,241,242,0.65)]">
            Liquid
          </p>
        </div>
      </Stage>
      <LabControlGroup>
        <RangeControl label="Intensity" value={intensity} min={0.3} max={1.4} step={0.05} suffix="x" onChange={setIntensity} />
        <RangeControl label="Drift speed" value={speed} min={0.3} max={2.4} step={0.1} suffix="x" onChange={setSpeed} />
        <SegmentedControl
          label="Tone"
          value={tone}
          options={[
            { value: "crimson", label: "Crimson" },
            { value: "mono", label: "Mono" },
            { value: "duo", label: "Duo" },
          ]}
          onChange={(value) => setTone(value as typeof tone)}
        />
        <ResetControl
          onReset={() => {
            setIntensity(1);
            setSpeed(1);
            setTone("crimson");
          }}
        />
      </LabControlGroup>
    </div>
  );
}

/* 03 — Orbital rings (flat SVG rotation) */
export function OrbitalRings() {
  const reduced = useReducedMotion();
  const [speed, setSpeed] = useState(1);
  const [rings, setRings] = useState(3);
  const [paused, setPaused] = useState(false);

  const ringData = [70, 118, 166, 208].slice(0, rings);

  return (
    <div>
      <Stage label="Orbital rings — flat concentric rings carrying crimson satellites">
        <svg viewBox="0 0 800 540" className="absolute inset-0 h-full w-full" aria-hidden>
          {ringData.map((radius, ring) => (
            <g
              key={radius}
              className={reduced || paused ? undefined : ring % 2 === 0 ? "orbit-spin" : "orbit-spin-rev"}
              style={{ animationDuration: `${(26 + ring * 14) / speed}s` }}
            >
              <circle
                cx="400"
                cy="270"
                r={radius}
                fill="none"
                stroke={ring % 2 === 0 ? "rgba(225,29,72,0.35)" : "rgba(255,228,233,0.18)"}
                strokeDasharray={ring === 1 ? "4 8" : undefined}
              />
              {Array.from({ length: 3 + ring }, (_, satellite) => {
                const angle = (satellite / (3 + ring)) * Math.PI * 2 + ring;
                return (
                  <circle
                    key={satellite}
                    cx={400 + Math.cos(angle) * radius}
                    cy={270 + Math.sin(angle) * radius}
                    r={satellite === 0 ? 6 : 3.5}
                    fill={satellite === 0 ? "#e11d48" : "#fbe4e8"}
                  />
                );
              })}
            </g>
          ))}
          <circle cx="400" cy="270" r="30" fill="#1e0a11" stroke="rgba(225,29,72,0.6)" />
          <text x="400" y="275" textAnchor="middle" fill="#e11d48" fontSize="12" fontFamily="var(--font-mono)" letterSpacing="2">
            CORE
          </text>
        </svg>
      </Stage>
      <LabControlGroup>
        <RangeControl label="Orbital speed" value={speed} min={0.3} max={2.6} step={0.1} suffix="x" onChange={setSpeed} />
        <RangeControl label="Rings" value={rings} min={1} max={4} step={1} onChange={setRings} />
        <ToggleControl label="Pause system" checked={paused} onChange={setPaused} />
        <ResetControl
          onReset={() => {
            setSpeed(1);
            setRings(3);
            setPaused(false);
          }}
        />
      </LabControlGroup>
    </div>
  );
}

/* 04 — Gradient playground (animated CSS gradients + pointer) */
export function GradientPlayground() {
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [speed, setSpeed] = useState(1);
  const [distortion, setDistortion] = useState(8);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  return (
    <div>
      <Stage label="Gradient playground — animated crimson gradient field that follows the pointer">
        <div
          ref={stage}
          className="absolute inset-0"
          onPointerMove={(event) => {
            const rect = stage.current?.getBoundingClientRect();
            if (!rect) return;
            setPointer({
              x: ((event.clientX - rect.left) / rect.width) * 100,
              y: ((event.clientY - rect.top) / rect.height) * 100,
            });
          }}
        >
          <div
            aria-hidden
            className={`absolute -inset-[20%] ${reduced ? "" : "anim-gradient-pan"}`}
            style={{
              background:
                "linear-gradient(115deg, #100405 0%, rgba(225,29,72,0.34) 28%, #210b13 52%, rgba(255,228,233,0.2) 74%, #100405 100%)",
              backgroundSize: "220% 220%",
              animationDuration: `${11 / speed}s`,
              transform: `skewX(${-distortion / 2}deg)`,
            }}
          />
          <div
            aria-hidden
            className="absolute h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.4),transparent_65%)] blur-2xl transition-[left,top] duration-300 ease-out"
            style={{ left: `${pointer.x}%`, top: `${pointer.y}%` }}
          />
          <div className="absolute inset-x-0 bottom-10 flex items-end justify-center gap-1.5" aria-hidden>
            {Array.from({ length: 36 }, (_, index) => (
              <span
                key={index}
                className={`w-1 bg-accent/70 ${reduced ? "" : "anim-bar"}`}
                style={{
                  height: `${18 + Math.abs(Math.sin(index * 0.7)) * 64}px`,
                  animationDelay: `${index * 70}ms`,
                  animationDuration: `${1.6 / speed}s`,
                }}
              />
            ))}
          </div>
        </div>
      </Stage>
      <LabControlGroup>
        <RangeControl label="Flow speed" value={speed} min={0.3} max={2.6} step={0.1} suffix="x" onChange={setSpeed} />
        <RangeControl label="Distortion" value={distortion} min={0} max={24} step={1} suffix="deg" onChange={setDistortion} />
        <div className="sm:col-span-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">Implementation</p>
          <p className="mt-2 text-[12px] leading-relaxed text-muted">
            Layered CSS gradients and a pointer-tracked glow — flat 2D, no shader, no WebGL.
          </p>
        </div>
        <ResetControl
          onReset={() => {
            setSpeed(1);
            setDistortion(8);
          }}
        />
      </LabControlGroup>
    </div>
  );
}

/* 05 — Shape studio (flat SVG geometry) */
const SHAPES = {
  circle: <circle cx="400" cy="270" r="130" />,
  square: <rect x="285" y="155" width="230" height="230" />,
  triangle: <polygon points="400,130 545,395 255,395" />,
  hexagon: <polygon points="400,125 525,198 525,342 400,415 275,342 275,198" />,
} as const;

export function ShapeStudio() {
  const reduced = useReducedMotion();
  const [shape, setShape] = useState<keyof typeof SHAPES>("hexagon");
  const [speed, setSpeed] = useState(1);
  const [size, setSize] = useState(1);
  const [filled, setFilled] = useState(false);

  return (
    <div>
      <Stage label="Shape studio — a flat geometric form rotating in the plane of the page">
        <svg viewBox="0 0 800 540" className="absolute inset-0 h-full w-full" aria-hidden>
          {[90, 150, 210].map((radius) => (
            <circle
              key={radius}
              cx="400"
              cy="270"
              r={radius}
              fill="none"
              stroke="rgba(255,228,233,0.1)"
              strokeDasharray="3 8"
            />
          ))}
          <g
            className={reduced ? undefined : "orbit-spin"}
            style={{ animationDuration: `${24 / speed}s` }}
          >
            <g
              style={{
                transform: `translate(400px, 270px) scale(${size}) translate(-400px, -270px)`,
                transition: "transform 500ms cubic-bezier(.16,1,.3,1)",
              }}
              fill={filled ? "rgba(225,29,72,0.85)" : "rgba(225,29,72,0.06)"}
              stroke="#e11d48"
              strokeWidth="2"
            >
              {SHAPES[shape]}
            </g>
          </g>
          <circle cx="400" cy="270" r="5" fill="#e11d48" />
        </svg>
      </Stage>
      <LabControlGroup>
        <SegmentedControl
          label="Geometry"
          value={shape}
          options={[
            { value: "circle", label: "Circle" },
            { value: "square", label: "Square" },
            { value: "triangle", label: "Triangle" },
            { value: "hexagon", label: "Hexagon" },
          ]}
          onChange={(value) => setShape(value as typeof shape)}
        />
        <RangeControl label="Rotation speed" value={speed} min={0.2} max={2.6} step={0.1} suffix="x" onChange={setSpeed} />
        <RangeControl label="Size" value={size} min={0.55} max={1.3} step={0.05} suffix="x" onChange={setSize} />
        <ToggleControl label="Filled form" checked={filled} onChange={setFilled} />
      </LabControlGroup>
    </div>
  );
}

/* 06 — Wave grid (DOM dots, travelling wave) */
export function WaveGrid() {
  const reduced = useReducedMotion();
  const [amplitude, setAmplitude] = useState(14);
  const [speed, setSpeed] = useState(1);
  const [columns, setColumns] = useState(18);

  const rows = 9;

  return (
    <div>
      <Stage label="Wave grid — a flat lattice of dots rippling in a travelling wave">
        <div
          className="absolute inset-0 grid place-items-center px-8 py-14"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          aria-hidden
        >
          {Array.from({ length: columns * rows }, (_, index) => {
            const col = index % columns;
            const row = Math.floor(index / columns);
            const distance = Math.hypot(col - columns / 2, row - rows / 2);
            return (
              <span
                key={index}
                className={`block rounded-full ${reduced ? "" : "anim-wave-dot"}`}
                style={
                  {
                    width: `${5 + Math.max(0, 5 - distance * 0.5)}px`,
                    height: `${5 + Math.max(0, 5 - distance * 0.5)}px`,
                    background: distance < 3.4 ? "#e11d48" : "rgba(255,241,242,0.55)",
                    animationDelay: `${distance * 130}ms`,
                    animationDuration: `${2.4 / speed}s`,
                    "--wave-amp": `${amplitude}px`,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </div>
      </Stage>
      <LabControlGroup>
        <RangeControl label="Amplitude" value={amplitude} min={0} max={30} step={1} suffix="px" onChange={setAmplitude} />
        <RangeControl label="Wave speed" value={speed} min={0.3} max={2.6} step={0.1} suffix="x" onChange={setSpeed} />
        <RangeControl label="Density" value={columns} min={10} max={26} step={2} onChange={setColumns} />
        <ResetControl
          onReset={() => {
            setAmplitude(14);
            setSpeed(1);
            setColumns(18);
          }}
        />
      </LabControlGroup>
    </div>
  );
}

/* 07 — Crimson drift (rising flat particles) */
export function CrimsonDrift() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(70);
  const [speed, setSpeed] = useState(1);
  const [size, setSize] = useState(1);

  const particles = useMemo(() => {
    const random = seeded(7);
    return Array.from({ length: 140 }, (_, index) => ({
      id: index,
      left: random() * 100,
      size: 2 + random() * 5,
      delay: -random() * 18,
      duration: 11 + random() * 12,
      sway: (random() - 0.5) * 90,
      opacity: 0.3 + random() * 0.7,
    }));
  }, []);

  return (
    <div>
      <Stage label="Crimson drift — flat crimson particles rising through the frame">
        {particles.slice(0, count).map((particle) => (
          <span
            key={particle.id}
            aria-hidden
            className={`absolute bottom-[-4%] rounded-full bg-accent ${reduced ? "" : "anim-drift"}`}
            style={
              {
                left: `${particle.left}%`,
                width: `${particle.size * size}px`,
                height: `${particle.size * size}px`,
                opacity: particle.opacity,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration / speed}s`,
                "--drift-sway": `${particle.sway}px`,
              } as React.CSSProperties
            }
          />
        ))}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,rgba(225,29,72,0.1),transparent)]"
          aria-hidden
        />
      </Stage>
      <LabControlGroup>
        <RangeControl label="Count" value={count} min={20} max={140} step={5} onChange={setCount} />
        <RangeControl label="Drift speed" value={speed} min={0.3} max={2.6} step={0.1} suffix="x" onChange={setSpeed} />
        <RangeControl label="Particle size" value={size} min={0.5} max={1.8} step={0.1} suffix="x" onChange={setSize} />
        <ResetControl
          onReset={() => {
            setCount(70);
            setSpeed(1);
            setSize(1);
          }}
        />
      </LabControlGroup>
    </div>
  );
}
