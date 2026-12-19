"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { GithubIcon } from "./icons";
import { projects } from "@/data/site";

const GAP = 20;
/** Continuous marquee, like the template's slider: a touch faster than
 *  its ~80px/s, and it slows right down while the mouse hovers over it. */
const SPEED = 100;
const HOVER_SPEED = 30;

export default function Projects() {
  // Two copies of the set so the loop wraps without a visible jump.
  const slides = [...projects, ...projects];
  const [viewportW, setViewportW] = useState(1024);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef(SPEED);
  const targetRef = useRef(SPEED);
  const posRef = useRef(0);

  // Template-like sizing: ~430px cards on desktop so several projects
  // show across the full viewport, 62% on tablets, 84% on phones.
  const cardW =
    viewportW >= 1024
      ? 430
      : Math.round(viewportW * (viewportW >= 640 ? 0.62 : 0.84));

  const measure = () => {
    const vp = viewportRef.current;
    if (vp) setViewportW(vp.clientWidth);
  };

  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // requestAnimationFrame marquee: the speed eases toward its target, so
  // hovering slows the slide down smoothly instead of jumping.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const setWidth = projects.length * (cardW + GAP);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      speedRef.current +=
        (targetRef.current - speedRef.current) * Math.min(dt * 6, 1);
      posRef.current -= speedRef.current * dt;
      if (posRef.current <= -setWidth) posRef.current += setWidth;
      if (trackRef.current)
        trackRef.current.style.transform = `translateX(${posRef.current}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cardW]);

  return (
    // Full-bleed like the original slider: the section breaks out of the
    // narrow column to span the whole viewport (no background band — the
    // page background shows through behind the projects).
    <section
      id="projects"
      aria-label="Featured projects"
      className="group relative left-1/2 w-screen -translate-x-1/2 overflow-hidden pb-16"
      onMouseEnter={() => {
        targetRef.current = HOVER_SPEED;
      }}
      onMouseLeave={() => {
        targetRef.current = SPEED;
      }}
    >
      <div ref={viewportRef} className="touch-pan-y select-none overflow-hidden">
        <div ref={trackRef} className="flex w-max gap-5 will-change-transform">
          {slides.map((project, i) => (
            <a
              key={`${project.id}-${i}`}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={i >= projects.length || undefined}
              tabIndex={i >= projects.length ? -1 : undefined}
              aria-label={`Open ${project.name} on GitHub`}
              draggable={false}
              className="block shrink-0"
              style={{ width: cardW }}
            >
              {/* Template frame: #fafafa, 24px padding, 20px radius, inset
                  white top highlight; image wrapper 10px radius with a soft
                  drop shadow. No hover effect on the template's cards. */}
              <span className="block rounded-[20px] bg-card p-6 shadow-[inset_0_3px_0_0_#fff]">
                {/* Code-drawn project card: no screenshots were supplied,
                    so each real GitHub repo gets a clean browser-style
                    panel with its own name, description and stack. */}
                <span className="relative flex aspect-[4/3] flex-col overflow-hidden rounded-[10px] bg-white text-left shadow-[0_10px_16px_-3px_rgba(0,0,0,0.25)]">
                  <span className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e5e5e5]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e5e5e5]" />
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: project.accent }} />
                    <span className="ml-2 truncate text-[0.72rem] font-semibold text-muted">
                      github.com/devxubs/{project.id}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col px-5 py-4">
                    <span className="flex items-center gap-3">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-[0.95rem] font-bold text-white"
                        style={{ backgroundColor: project.accent }}
                        aria-hidden="true"
                      >
                        {project.mark}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[1rem] font-bold leading-tight tracking-tight text-ink">
                          {project.name}
                        </span>
                        <span className="block text-[0.76rem] font-semibold leading-tight text-muted">
                          {project.category}
                        </span>
                      </span>
                    </span>
                    <span className="mt-3.5 line-clamp-3 text-[0.85rem] leading-relaxed text-muted">
                      {project.description}
                    </span>
                    <span className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-card px-2.5 py-1 text-[0.72rem] font-semibold text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                      <GithubIcon className="ml-auto h-4 w-4 text-ink" />
                    </span>
                  </span>
                </span>
              </span>
              <span className="mt-3 block text-center text-[1.15rem] font-bold leading-tight text-ink">
                {project.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
