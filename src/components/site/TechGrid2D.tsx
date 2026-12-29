"use client";

import { useEffect, useMemo, useState } from "react";
import { technologies } from "@/lib/content";

/**
 * 2D replacement for the old WebGL tech orbit: flat SVG rings that rotate
 * in the plane of the page, one node per technology, synced with the list.
 * Pure SVG/CSS — no canvas, no WebGL.
 */
export default function TechGrid2D() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % technologies.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const nodes = useMemo(
    () =>
      technologies.map((name, index) => {
        const ring = index % 3;
        const radius = [58, 96, 134][ring];
        const angle = (index / technologies.length) * Math.PI * 2 + ring * 0.7;
        return {
          name,
          ring,
          x: 160 + Math.cos(angle) * radius,
          y: 160 + Math.sin(angle) * radius,
        };
      }),
    [],
  );

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div
        className="relative h-[320px] w-full overflow-hidden border border-line bg-[radial-gradient(circle_at_50%_50%,rgba(255,214,0,0.08),transparent_65%)] sm:h-[380px]"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-30" aria-hidden />
        <svg
          viewBox="0 0 320 320"
          className="absolute inset-0 m-auto h-full max-h-[380px] w-full"
          role="img"
          aria-label={`Technology map. Active technology: ${technologies[active]}`}
        >
          {[58, 96, 134].map((radius, ring) => (
            <g key={radius} className={ring % 2 === 0 ? "orbit-spin" : "orbit-spin-rev"}>
              <circle
                cx="160"
                cy="160"
                r={radius}
                fill="none"
                stroke="rgba(255,214,0,0.22)"
                strokeWidth="1"
                strokeDasharray={ring === 1 ? "3 7" : undefined}
              />
              {nodes
                .filter((node) => node.ring === ring)
                .map((node) => {
                  const index = technologies.indexOf(node.name);
                  const isActive = index === active;
                  return (
                    <g key={node.name}>
                      <line
                        x1="160"
                        y1="160"
                        x2={node.x}
                        y2={node.y}
                        stroke="rgba(255,214,0,0.14)"
                        strokeWidth="1"
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 17 : 10}
                        fill={isActive ? "rgba(255,214,0,0.18)" : "rgba(255,255,255,0.04)"}
                        className="transition-all duration-500"
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 6 : 3.5}
                        fill={isActive ? "#ffd600" : "#bdbdbd"}
                        className="transition-all duration-500"
                      />
                    </g>
                  );
                })}
            </g>
          ))}
          <circle cx="160" cy="160" r="26" fill="#0a0a0a" stroke="rgba(255,214,0,0.55)" />
          <text
            x="160"
            y="157"
            textAnchor="middle"
            fill="#ffd600"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="1.5"
          >
            IBSAM
          </text>
          <text
            x="160"
            y="171"
            textAnchor="middle"
            fill="#a8a8a8"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
            letterSpacing="2"
          >
            STACK
          </text>
        </svg>
        <p className="absolute bottom-3 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">{technologies[active]}</span> — active node
        </p>
        <span className="absolute right-4 top-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          2D / SVG
        </span>
      </div>

      <div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
          {technologies.map((name, index) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => setActive(index)}
                onPointerEnter={() => setActive(index)}
                aria-pressed={index === active}
                className={`group flex w-full items-center gap-2 border-b py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.1em] transition-all duration-300 hover:translate-x-1 ${
                  index === active
                    ? "border-accent/50 text-accent"
                    : "border-line text-muted hover:text-ink"
                }`}
              >
                <span className="text-[9px] opacity-60">{String(index + 1).padStart(2, "0")}</span>
                {name}
                <span
                  aria-hidden
                  className={`ml-auto h-1.5 w-1.5 rounded-full bg-accent transition-opacity duration-300 ${
                    index === active ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
          Twelve technologies I work with across the stack. Select a name to bring its node
          forward on the map.
        </p>
      </div>
    </div>
  );
}
