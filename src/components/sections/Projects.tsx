"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, type Variants } from "framer-motion";
import { projectGroups, projects, type Project } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight, Github } from "@/components/ui/icons";
import { Tilt } from "@/components/ui/Tilt";
import { ProjectPreview } from "./ProjectPreview";
import { ProjectModal } from "./ProjectModal";

/** How long the pointer must rest on a preview before the modal opens. */
const HOVER_INTENT = 700;

/** Time the modal last closed — used so the preview under the cursor doesn't instantly re-open it. */
let lastClosedAt = 0;

/**
 * Wraps a project preview: resting the mouse on it for a moment opens the
 * full-page preview modal (a chip fills up to show it's about to open).
 * Click / tap / Enter opens it immediately.
 */
function PreviewTrigger({
  project,
  onOpen,
  className = "",
  children,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  className?: string;
  children: React.ReactNode;
}) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [arming, setArming] = useState(false);
  const needsLeave = useRef(false);

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setArming(false);
  };

  useEffect(() => cancel, []);

  return (
    <button
      type="button"
      aria-label={`Open full preview of ${project.title}`}
      onClick={() => {
        cancel();
        onOpen(project);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        // Right after a close the cursor is often still on this preview: wait for it to leave first
        if (performance.now() - lastClosedAt < 600) {
          needsLeave.current = true;
          return;
        }
        if (needsLeave.current) return;
        setArming(true);
        timer.current = setTimeout(() => {
          setArming(false);
          onOpen(project);
        }, HOVER_INTENT);
      }}
      onPointerLeave={() => {
        needsLeave.current = false;
        cancel();
      }}
      className={`relative block w-full cursor-zoom-in text-left ${className}`}
    >
      {children}
      {/* "Preview" chip with a fill that shows the hover timer */}
      <span className="pointer-events-none absolute right-3 bottom-3 z-10 flex items-center gap-2 overflow-hidden rounded-full border border-accent/40 bg-bg/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-accent uppercase opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
        <span
          className="absolute inset-y-0 left-0 bg-accent/20"
          style={{
            width: arming ? "100%" : "0%",
            transition: arming ? `width ${HOVER_INTENT}ms linear` : "none",
          }}
        />
        <span className="relative">Preview</span>
        <span className="relative">▸</span>
      </span>
    </button>
  );
}

/** How long each tab stays open before moving to the next one. */
const TAB_DURATION = 5000;

const panelVariants: Variants = {
  show: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  hide: { opacity: 0, transition: { duration: 0.25 } },
};

const itemVariants: Variants = {
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  hide: { opacity: 0, y: 24, transition: { duration: 0.2 } },
};

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-bg transition-shadow hover:shadow-[0_0_30px_-6px_rgba(198,243,106,0.7)]"
        >
          Live demo <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <Github className="h-3.5 w-3.5" /> Source
        </a>
      )}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="rounded-md border border-line bg-bg/50 px-2 py-1 font-mono text-[11px] text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      variants={itemVariants}
      whileHover={reduce ? undefined : { y: -6 }}
      className="group grid items-center gap-8 rounded-[2rem] border border-line bg-surface/40 p-4 transition-colors duration-500 hover:border-accent/30 sm:p-6 md:grid-cols-12 md:gap-12 md:p-8"
    >
      <PreviewTrigger project={project} onOpen={onOpen} className="md:col-span-7">
        <Tilt>
          <ProjectPreview project={project} />
        </Tilt>
      </PreviewTrigger>
      <div className="px-2 pb-2 md:col-span-5 md:px-0 md:pb-0">
        <p className="font-mono text-[11px] tracking-[0.25em] text-accent uppercase">
          {String(index + 1).padStart(2, "0")} — {project.category}
        </p>
        <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
        <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-5 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-center gap-3 text-sm text-ink/85">
              <span className="h-px w-4 bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Stack items={project.stack} />
        </div>
        <div className="mt-7">
          <Links project={project} />
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      variants={itemVariants}
      whileHover={reduce ? undefined : { y: -6 }}
      className="group flex h-full flex-col gap-6 rounded-[1.75rem] border border-line bg-surface/40 p-4 transition-colors duration-500 hover:border-accent/30 sm:flex-row sm:items-center lg:flex-col lg:items-stretch xl:flex-row xl:items-center"
    >
      <PreviewTrigger project={project} onOpen={onOpen} className="sm:w-1/2 lg:w-full xl:w-1/2">
        <Tilt>
          <ProjectPreview project={project} />
        </Tilt>
      </PreviewTrigger>
      <div className="flex flex-1 flex-col px-2 pb-2">
        <p className="font-mono text-[11px] tracking-[0.25em] text-accent uppercase">
          {String(index + 1).padStart(2, "0")} — {project.category}
        </p>
        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-4">
          <Stack items={project.stack} />
        </div>
        <div className="mt-5">
          <Links project={project} />
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });
  const progress = useMotionValue(0); // 0 → 1 fill of the active tab's underline

  const paused = hovered || focused || !inView || !!openProject;

  // Auto-advance timer. Only runs while the section is on screen and the
  // visitor isn't hovering or keyboard-focused inside it.
  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = progress.get() + (now - last) / TAB_DURATION;
      last = now;
      if (next >= 1) {
        progress.set(0);
        setActive((a) => (a + 1) % projectGroups.length);
      } else {
        progress.set(next);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, progress]);

  // Keep the active tab visible in the (scrollable) tab row on small screens
  useEffect(() => {
    const list = tabListRef.current;
    const tab = tabRefs.current[active];
    if (!list || !tab) return;
    list.scrollTo({ left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  function select(i: number) {
    progress.set(0);
    setActive(i);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const n = projectGroups.length;
    let i = -1;
    if (e.key === "ArrowRight") i = (active + 1) % n;
    if (e.key === "ArrowLeft") i = (active - 1 + n) % n;
    if (e.key === "Home") i = 0;
    if (e.key === "End") i = n - 1;
    if (i < 0) return;
    e.preventDefault();
    select(i);
    tabRefs.current[i]?.focus();
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative px-6 py-16 md:py-24"
      // Only keyboard focus pauses (a mouse click on a tab shouldn't stop the rotation)
      onFocus={(e) => setFocused((e.target as HTMLElement).matches(":focus-visible"))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Real products,
              <br />
              <span className="text-gradient">shipped to real users.</span>
            </>
          }
          description="Full-stack MERN apps, React front ends, WordPress sites and hand-coded websites. Hover a preview to explore the full page."
        />

        {/* Tabs */}
        <Reveal>
          <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-center md:justify-between">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Project categories"
              onKeyDown={onKeyDown}
              className="-mx-6 flex gap-1 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:rounded-full md:border md:border-line md:bg-surface/40 md:p-1.5 md:px-1.5 [&::-webkit-scrollbar]:hidden"
            >
              {projectGroups.map((g, i) => {
                const isActive = i === active;
                const count = projects.filter((p) => p.group === g.id).length;
                return (
                  <button
                    key={g.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`tab-${g.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${g.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => select(i)}
                    className={`relative shrink-0 rounded-full px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-tab-bg"
                        className="absolute inset-0 rounded-full border border-accent/30 bg-accent/10"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      {g.label}
                      <span
                        className={`font-mono text-[10px] transition-colors ${isActive ? "text-accent" : "text-muted/60"}`}
                      >
                        {String(count).padStart(2, "0")}
                      </span>
                    </span>
                    {/* The small underline that fills over 5 seconds */}
                    <span className="absolute inset-x-5 bottom-1.5 h-[2px] overflow-hidden rounded-full">
                      {isActive && (
                        <motion.span
                          className="block h-full origin-left rounded-full bg-accent shadow-[0_0_8px_#C6F36A]"
                          style={{ scaleX: progress }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
              <span className="whitespace-nowrap text-accent">
                {String(active + 1).padStart(2, "0")} / {String(projectGroups.length).padStart(2, "0")}
              </span>
              {inView && (hovered || focused) && <span className="text-accent-2">Paused</span>}
              <span className="h-px w-6 shrink-0 bg-line" />
              <motion.span key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="normal-case tracking-normal">
                {projectGroups[active].blurb}
              </motion.span>
            </p>
          </div>
        </Reveal>

        {/* Panels are stacked in one grid cell so the section keeps a steady height */}
        <div className="grid" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
          {projectGroups.map((g, gi) => {
            const isActive = gi === active;
            const items = projects.filter((p) => p.group === g.id);
            const [first, ...rest] = items;
            return (
              <motion.div
                key={g.id}
                id={`panel-${g.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${g.id}`}
                aria-hidden={!isActive}
                inert={!isActive}
                variants={panelVariants}
                initial={false}
                animate={isActive ? "show" : "hide"}
                className={`[grid-area:1/1] ${isActive ? "z-10" : "pointer-events-none"}`}
              >
                {first && <FeaturedProject project={first} index={0} onOpen={setOpenProject} />}
                {rest.length > 0 && (
                  <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    {rest.map((p, i) => (
                      <ProjectCard key={p.title} project={p} index={i + 1} onOpen={setOpenProject} />
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
      <ProjectModal
        project={openProject}
        onClose={() => {
          lastClosedAt = performance.now();
          setOpenProject(null);
        }}
      />
    </section>
  );
}
