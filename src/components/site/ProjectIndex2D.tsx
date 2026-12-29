"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { firstImage } from "@/lib/images";
import type { Project } from "@/lib/queries";

/**
 * 2D replacement for the old WebGL project universe (which crashed the page
 * when WebGL was unavailable): an animated index of all fifteen projects
 * with a live preview panel. Flat DOM/CSS motion only.
 */
export default function ProjectIndex2D({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(projects[0]?.slug ?? "");
  const [paused, setPaused] = useState(false);
  const active = projects.find((project) => project.slug === selected) ?? projects[0];
  const activeIndex = Math.max(
    0,
    projects.findIndex((project) => project.slug === active?.slug),
  );

  useEffect(() => {
    if (paused || projects.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setSelected((current) => {
        const index = projects.findIndex((project) => project.slug === current);
        return projects[(index + 1) % projects.length].slug;
      });
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused, projects]);

  if (!active) return null;

  return (
    <div
      className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* Preview panel */}
      <div className="relative overflow-hidden border border-line bg-[#1a0810]">
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-25" aria-hidden />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.12),transparent_65%)]"
          aria-hidden
        />
        <div key={active.slug} className="anim-panel relative">
          <div className="relative aspect-[16/9] overflow-hidden border-b border-line">
            <SafeImage
              src={firstImage(active.thumbnail)}
              alt={`${active.title} — project preview`}
              fill
              sizes="(min-width: 1024px) 52vw, 92vw"
              className="anim-kenburns object-cover object-top"
              fallbackLabel={active.title}
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(5,5,5,0.75))]" />
            <span className="absolute left-4 top-4 border border-accent/50 bg-black/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
              {active.number} / {String(projects.length).padStart(2, "0")}
            </span>
            <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              {active.liveUrl.replace(/^https?:\/\//, "")}
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <p className="mono-label">
              Selected project — {active.category} · {active.year}
            </p>
            <h3 className="mt-3 font-display text-3xl text-ink">
              {active.number} — {active.title}
            </h3>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted">
              {active.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {active.technologies.slice(0, 5).map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/projects/${active.slug}`}
                className="btn btn-accent h-[44px] px-5 text-[12px]"
                data-magnetic
              >
                Open case study
                <ArrowUpRight size={14} aria-hidden />
              </Link>
              <a
                href={active.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost h-[44px] px-5 text-[12px]"
              >
                Live demo
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </div>
        </div>
        {/* Auto-advance progress */}
        <div className="relative h-[3px] bg-white/[0.06]" aria-hidden>
          <div
            key={`${active.slug}-${paused ? "paused" : "running"}`}
            className={`h-full bg-accent ${paused ? "" : "anim-progress"}`}
            style={{ width: paused ? `${((activeIndex + 1) / projects.length) * 100}%` : undefined }}
          />
        </div>
      </div>

      {/* Index list */}
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <p className="mono-label">Project index</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Hover to preview · click to open
          </p>
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-x-5 min-[420px]:grid-cols-2">
          {projects.map((project, index) => {
            const isActive = project.slug === selected;
            return (
              <li key={project.slug} className="anim-row" style={{ animationDelay: `${index * 45}ms` }}>
                <Link
                  href={`/projects/${project.slug}`}
                  onPointerEnter={() => setSelected(project.slug)}
                  onFocus={() => setSelected(project.slug)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative flex items-baseline gap-2 overflow-hidden border-b py-2.5 pl-2 text-left transition-all duration-300 hover:pl-3 ${
                    isActive ? "border-accent/40 text-accent" : "border-line text-muted hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-[3px] origin-bottom bg-accent transition-transform duration-300 ${
                      isActive ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                    }`}
                  />
                  <span className="font-mono text-[9px] opacity-70">{project.number}</span>
                  <span className="truncate text-[13px]">{project.title}</span>
                  <ArrowUpRight
                    size={12}
                    aria-hidden
                    className={`ml-auto shrink-0 transition-all duration-300 ${
                      isActive ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
          Fifteen live builds in one index — every row opens its full case study with the real
          interface, stack and live link.
        </p>
      </div>
    </div>
  );
}
