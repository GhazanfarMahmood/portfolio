"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/portfolio";
import { ArrowUpRight, Close, Github } from "@/components/ui/icons";
import { Bar, MockUI } from "./ProjectPreview";

/** Pixels per second for the automatic scroll through the page. */
const SCROLL_SPEED = 140;

/**
 * Smoothly scrolls a container from top to bottom, pauses, returns to the
 * top and repeats. Stops for good as soon as the visitor scrolls themselves.
 */
function useAutoScroll(ref: React.RefObject<HTMLDivElement | null>, enabled: boolean, resetKey: unknown) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    el.scrollTop = 0;

    let raf = 0;
    let stopped = false;
    let phase: "wait" | "down" | "hold" | "up" = "wait";
    let phaseStart = performance.now();
    let pos = 0;
    let last = performance.now();

    const stop = () => {
      stopped = true;
      cancelAnimationFrame(raf);
    };

    const tick = (now: number) => {
      if (stopped) return;
      const dt = (now - last) / 1000;
      last = now;
      const max = el.scrollHeight - el.clientHeight;

      if (phase === "wait" && now - phaseStart > 900) phase = "down";
      else if (phase === "down") {
        pos = Math.min(max, pos + SCROLL_SPEED * dt);
        if (pos >= max) {
          phase = "hold";
          phaseStart = now;
        }
      } else if (phase === "hold" && now - phaseStart > 1600) phase = "up";
      else if (phase === "up") {
        pos = Math.max(0, pos - SCROLL_SPEED * 4 * dt);
        if (pos <= 0) {
          phase = "wait";
          phaseStart = now;
        }
      }
      el.scrollTop = pos;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Any manual interaction hands control to the visitor
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    events.forEach((e) => el.addEventListener(e, stop, { passive: true }));
    return () => {
      stop();
      events.forEach((e) => el.removeEventListener(e, stop));
    };
  }, [ref, enabled, resetKey]);
}

/** Generated stand-in for a full-page screenshot, so the modal works before real images are added. */
function MockPage({ project }: { project: Project }) {
  return (
    <div className="space-y-0 bg-bg">
      <div className="h-[420px] border-b border-line bg-gradient-to-br from-accent-2/15 to-transparent">
        <MockUI kind={project.preview} />
      </div>
      {/* Feature grid */}
      <div className="grid grid-cols-3 gap-4 border-b border-line p-8">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-3 rounded-xl border border-line bg-surface/60 p-5">
            <span className="block h-8 w-8 rounded-lg bg-accent/40" />
            <Bar w="70%" className="bg-ink/25" />
            <Bar w="95%" />
            <Bar w="80%" />
          </div>
        ))}
      </div>
      {/* Split content */}
      <div className="grid grid-cols-2 items-center gap-8 border-b border-line p-8">
        <span className="aspect-[4/3] rounded-xl bg-gradient-to-br from-accent/30 via-accent-2/15 to-bg-2" />
        <div className="space-y-3">
          <span className="block h-4 w-2/3 rounded bg-ink/30" />
          <Bar w="95%" />
          <Bar w="88%" />
          <Bar w="70%" />
          <span className="mt-4 block h-7 w-28 rounded-full bg-accent/80" />
        </div>
      </div>
      {/* Rows */}
      <div className="space-y-3 border-b border-line p-8">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-4 rounded-xl border border-line bg-surface/50 p-4">
            <span className="h-10 w-10 rounded-full bg-accent-2/35" />
            <div className="flex-1 space-y-2">
              <Bar w="40%" className="bg-ink/25" />
              <Bar w="75%" />
            </div>
            <span className="h-6 w-16 rounded-full bg-accent/20" />
          </div>
        ))}
      </div>
      {/* Testimonial + CTA */}
      <div className="space-y-4 border-b border-line p-10 text-center">
        <span className="mx-auto block h-3 w-1/2 rounded bg-ink/20" />
        <span className="mx-auto block h-3 w-2/5 rounded bg-ink/15" />
        <span className="mx-auto mt-6 block h-9 w-36 rounded-full bg-accent" />
      </div>
      {/* Footer */}
      <div className="grid grid-cols-4 gap-6 bg-bg-2 p-8">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <Bar w="50%" className="bg-ink/25" />
            <Bar w="70%" />
            <Bar w="60%" />
          </div>
        ))}
      </div>
    </div>
  );
}

type Props = { project: Project | null; onClose: () => void };

export function ProjectModal({ project, onClose }: Props) {
  const reduce = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [imgReady, setImgReady] = useState(false);

  useEffect(() => setMounted(true), []);

  // Reset when a different project opens
  useEffect(() => setImgReady(false), [project]);

  // Esc to close, lock page scroll, move focus into the dialog and back afterwards
  useEffect(() => {
    if (!project) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 50);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      previous?.focus?.({ preventScroll: true });
    };
  }, [project, onClose]);

  const hasShot = !!project?.scrollShot;
  const autoScroll = !!project && !project.video && !reduce && (!hasShot || imgReady);
  useAutoScroll(scrollRef, autoScroll, project);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close preview"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-bg/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative grid max-h-[94svh] w-full max-w-6xl grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-[1.75rem] border border-accent/20 bg-bg-2 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9),0_0_80px_-40px_rgba(198,243,106,0.5)] lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-1"
          >
            {/* Browser frame with the scrolling page */}
            <div className="flex min-h-0 flex-col border-b border-line lg:border-r lg:border-b-0">
              <div className="flex items-center gap-1.5 border-b border-line bg-bg/70 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                <span className="ml-3 flex-1 truncate rounded-full bg-ink/5 px-4 py-1 font-mono text-[11px] text-muted">
                  {project.liveUrl && project.liveUrl !== "#" ? project.liveUrl.replace(/^https?:\/\//, "") : "preview"}
                </span>
              </div>

              <div
                ref={scrollRef}
                tabIndex={0}
                aria-label={`${project.title} — full page preview, scrolls automatically`}
                className="relative h-[52svh] overflow-y-auto overscroll-contain [scrollbar-color:rgba(198,243,106,0.4)_transparent] [scrollbar-width:thin] lg:h-[78svh]"
              >
                {project.video ? (
                  <video
                    src={project.video}
                    className="h-full w-full object-cover object-top"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : project.scrollShot ? (
                  // Plain <img> keeps the full natural height of a tall screenshot
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.scrollShot}
                    alt={`Full page of ${project.title}`}
                    className="block w-full"
                    onLoad={() => setImgReady(true)}
                  />
                ) : (
                  <MockPage project={project} />
                )}
              </div>
            </div>

            {/* Details */}
            <div className="flex min-h-0 flex-col overflow-y-auto p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] tracking-[0.25em] text-accent uppercase">{project.category}</p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="-mt-1 -mr-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:bg-accent hover:text-bg"
                >
                  <Close className="h-4 w-4" />
                </button>
              </div>
              <h3 id="project-modal-title" className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
              <ul className="mt-5 hidden space-y-2 sm:block">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-sm text-ink/85">
                    <span className="h-px w-4 bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-md border border-line bg-bg/50 px-2 py-1 font-mono text-[11px] text-muted">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 lg:mt-auto lg:pt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-shadow hover:shadow-[0_0_30px_-6px_rgba(198,243,106,0.7)]"
                  >
                    Visit live site <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <Github className="h-4 w-4" /> Source
                  </a>
                )}
              </div>
              <p className="mt-5 hidden font-mono text-[10px] tracking-[0.2em] text-muted/70 uppercase lg:block">
                Scroll to take over · Esc to close
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
