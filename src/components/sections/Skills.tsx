"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillGroups, type SkillGroup } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Bento layout spans for the five groups (desktop). */
// Frontend is the large tile; the rest fill a 6-column bento grid
const spans = ["md:col-span-4 md:row-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2"];

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  return (
    <Reveal delay={0.06 * index} className={spans[index] ?? "md:col-span-3"}>
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/50 p-7 transition-colors duration-500 hover:border-accent/35"
        style={{
          backgroundImage: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(198,243,106,0.09), transparent 60%)`,
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-muted uppercase">
              {String(index + 1).padStart(2, "0")} / {group.skills.length} {group.skills.length === 1 ? "skill" : "skills"}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{group.title}</h3>
          </div>
          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border border-accent/60 transition-all duration-500 group-hover:bg-accent group-hover:shadow-[0_0_16px_#C6F36A]" />
        </div>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{group.caption}</p>

        <ul className={`mt-auto flex flex-wrap gap-2 pt-8 ${index === 0 ? "md:gap-3" : ""}`}>
          {group.skills.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.04, duration: 0.4 }}
              whileHover={{ y: -3 }}
              className={`cursor-default rounded-full border border-ink/10 bg-bg/60 font-medium text-ink/90 transition-colors hover:border-accent hover:bg-accent hover:text-bg ${
                index === 0 ? "px-4 py-2 text-sm md:px-5 md:py-2.5 md:text-base" : "px-3.5 py-1.5 text-sm"
              }`}
            >
              {s}
            </motion.li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function Skills() {
  const total = skillGroups.reduce((n, g) => n + g.skills.length, 0);
  return (
    <section id="skills" className="relative px-6 py-16 md:py-24">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title={
            <>
              A focused stack,
              <br />
              <span className="text-gradient">used every day.</span>
            </>
          }
          description={`${total} technologies, from the full MERN stack to WordPress — chosen for reliability, developer experience and products that scale.`}
        />
        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-6">
          {skillGroups.map((g, i) => (
            <SkillCard key={g.id} group={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
