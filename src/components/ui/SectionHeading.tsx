"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({ index, eyebrow, title, description }: Props) {
  const reduce = useReducedMotion();
  return (
    <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <motion.p
          initial={{ opacity: 0, x: reduce ? 0 : -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.7, ease }}
          className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-accent uppercase"
        >
          <span className="text-muted">{index}</span>
          <motion.span
            className="h-px w-10 origin-left bg-accent/50"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
          />
          {eyebrow}
        </motion.p>
        {/* Title slides up from behind a mask */}
        <div className="overflow-hidden pb-2">
          <motion.h2
            initial={{ y: reduce ? 0 : "105%", opacity: reduce ? 0 : 1 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px" }}
            transition={{ duration: 1, ease }}
            className="font-display text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h2>
        </div>
      </div>
      {description && (
        <Reveal delay={0.15} className="md:col-span-5">
          <p className="max-w-md text-base leading-relaxed text-muted md:ml-auto">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
