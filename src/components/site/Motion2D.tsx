"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide 2D motion layer.
 *
 * - Sections below the fold are prepared (faded/shifted) only after JS runs,
 *   then revealed by IntersectionObserver. Content is visible without JS.
 * - [data-count] numbers count up when they enter the viewport.
 * - [data-parallax] elements drift a few px against scroll (2D only).
 * - [data-magnetic] elements lean toward the pointer.
 * Everything is disabled under prefers-reduced-motion and fully cleaned up
 * on route change, so client-side navigation never leaves stale styles.
 */
export default function Motion2D() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const main = document.getElementById("main");
    if (!main) return;

    const cleanups: Array<() => void> = [];

    /* ---- Section reveals ------------------------------------------- */
    const sections = Array.from(main.querySelectorAll<HTMLElement>(":scope > section"));
    const prepared = sections.filter(
      (section) => section.getBoundingClientRect().top > window.innerHeight * 0.92,
    );
    prepared.forEach((section) => section.classList.add("motion-prep"));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          sectionObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
    );
    prepared.forEach((section) => sectionObserver.observe(section));
    const safety = window.setTimeout(() => {
      prepared.forEach((section) => section.classList.add("is-in"));
    }, 5000);
    cleanups.push(() => {
      sectionObserver.disconnect();
      window.clearTimeout(safety);
      prepared.forEach((section) => section.classList.remove("motion-prep", "is-in"));
    });

    /* ---- Counters --------------------------------------------------- */
    const counters = Array.from(main.querySelectorAll<HTMLElement>("[data-count]"));
    const runCounter = (element: HTMLElement) => {
      const target = Number(element.dataset.count ?? "0");
      if (!Number.isFinite(target) || target <= 0) return;
      const pad = Number(element.dataset.countPad ?? "0");
      const duration = 1300;
      const start = performance.now();
      let frame = 0;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(target * eased);
        element.textContent = pad > 0 ? String(value).padStart(pad, "0") : String(value);
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
      cleanups.push(() => window.cancelAnimationFrame(frame));
    };
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          runCounter(entry.target as HTMLElement);
          counterObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.4 },
    );
    counters.forEach((counter) => counterObserver.observe(counter));
    cleanups.push(() => counterObserver.disconnect());

    /* ---- 2D parallax ------------------------------------------------ */
    const parallaxItems = Array.from(main.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (parallaxItems.length > 0) {
      let frame = 0;
      let queued = false;
      const update = () => {
        queued = false;
        const viewportCenter = window.innerHeight / 2;
        for (const item of parallaxItems) {
          const rect = item.getBoundingClientRect();
          if (rect.bottom < -80 || rect.top > window.innerHeight + 80) continue;
          const speed = Number(item.dataset.parallax ?? "0.04");
          const offset = (rect.top + rect.height / 2 - viewportCenter) * -speed;
          item.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      };
      const onScroll = () => {
        if (queued) return;
        queued = true;
        frame = window.requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.cancelAnimationFrame(frame);
        parallaxItems.forEach((item) => {
          item.style.transform = "";
        });
      });
    }

    /* ---- Magnetic lean ---------------------------------------------- */
    const magnets = Array.from(main.querySelectorAll<HTMLElement>("[data-magnetic]"));
    for (const magnet of magnets) {
      const onMove = (event: PointerEvent) => {
        const rect = magnet.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.22;
        magnet.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      };
      const onLeave = () => {
        magnet.style.transform = "";
      };
      magnet.addEventListener("pointermove", onMove, { passive: true });
      magnet.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        magnet.removeEventListener("pointermove", onMove);
        magnet.removeEventListener("pointerleave", onLeave);
        magnet.style.transform = "";
      });
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
