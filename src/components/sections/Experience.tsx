"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title={
            <>
              Building, shipping
              <br />
              <span className="text-gradient">and leading teams.</span>
            </>
          }
          description="Hands-on full-stack development combined with front-end leadership — owning architecture, code quality and delivery."
        />

        <ol ref={listRef} className="relative">
          {/* Timeline rail */}
          <span className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:left-[calc(25%+7px)]" aria-hidden />
          <motion.span
            style={{ scaleY: line }}
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-accent to-accent-2 md:left-[calc(25%+7px)]"
            aria-hidden
          />

          {experience.map((job, i) => (
            <li key={job.role + job.period} className="relative grid gap-4 pb-16 pl-10 last:pb-0 md:grid-cols-4 md:gap-10 md:pl-0">
              {/* Node */}
              <span
                className="absolute top-1.5 left-0 grid h-[15px] w-[15px] place-items-center rounded-full border border-accent bg-bg md:left-[25%]"
                aria-hidden
              >
                <span className={`h-[5px] w-[5px] rounded-full ${i === 0 ? "bg-accent shadow-[0_0_10px_#C6F36A]" : "bg-accent/50"}`} />
              </span>

              <Reveal className="md:pr-8 md:text-right">
                <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">{job.period}</p>
                <p className="mt-2 text-sm text-muted">{job.location}</p>
              </Reveal>

              <Reveal delay={0.08} className="md:col-span-3 md:pl-10">
                <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{job.role}</h3>
                <p className="mt-1 text-base font-medium text-accent-2">{job.company}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{job.summary}</p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-3 font-mono text-[11px] tracking-[0.25em] text-ink/60 uppercase">Responsibilities</p>
                    <ul className="space-y-2.5">
                      {job.responsibilities.map((r) => (
                        <li key={r} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                          <span className="mt-2.5 h-px w-3 shrink-0 bg-accent/70" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-3 font-mono text-[11px] tracking-[0.25em] text-ink/60 uppercase">Achievements</p>
                    <ul className="space-y-2.5">
                      {job.achievements.map((a) => (
                        <li key={a} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
