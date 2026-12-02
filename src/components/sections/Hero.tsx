"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { profile } from "@/data/portfolio";
import { sceneStore, clamp } from "@/lib/sceneStore";
import { loadStore, useRevealed } from "@/lib/loadStore";
import { SandName } from "@/components/ui/SandName";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { StaticOrb } from "@/components/three/StaticOrb";
import { Button } from "@/components/ui/Button";

// Three.js is loaded on the client only, after the page shell has rendered.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <StaticOrb />,
});

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const webgl = useWebGLSupport();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reduce = useReducedMotion() ?? false;
  const inView = useInView(sectionRef, { margin: "0px 0px 0px 0px" });
  const revealed = useRevealed();

  // Scroll progress through the tall hero section drives the 3D scene
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /**
   * The whole 3D sequence finishes at 85% of the hero's scroll. Meanwhile the
   * About section (pulled up with a negative margin) rises over the portal,
   * so content is always on screen — there is no empty gap in between.
   */
  const END = 0.85;
  const p = useTransform(scrollYProgress, (v) => clamp(v / END));

  useMotionValueEvent(p, "change", (v) => {
    sceneStore.progress = v;
  });

  useEffect(() => {
    sceneStore.reducedMotion = reduce;
  }, [reduce]);

  // Pointer → scene (normalised -1..1)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      sceneStore.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneStore.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // No WebGL → nothing to wait for; the loader can finish
  useEffect(() => {
    if (webgl === false) loadStore.complete("scene");
  }, [webgl]);

  // DOM layers that respond to the same scroll progress
  const textOpacity = useTransform(p, [0, 0.22], [1, 0]);
  const textY = useTransform(p, [0, 0.22], [0, -80]);
  const cueOpacity = useTransform(p, [0, 0.06], [1, 0]);
  const flashOpacity = useTransform(p, [0.7, 0.86, 1], [0, 0.3, 0]);
  const fadeOpacity = useTransform(p, [0.82, 1], [0, 1]);
  const captionOpacity = useTransform(p, [0.3, 0.42, 0.62, 0.72], [0, 1, 1, 0]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative h-[220vh] md:h-[250vh]"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* Ambient background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_45%,#123320_0%,#07110B_60%)]" />

        {/* 3D layer */}
        <div className="absolute inset-0">
          {!webgl ? (
            <StaticOrb />
          ) : (
            <HeroScene active={inView} isMobile={isMobile} />
          )}
        </div>

        {/* Readability gradient behind the copy */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent md:bg-gradient-to-r md:from-bg/85 md:via-bg/30 md:to-transparent" />

        {/* Hero copy */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pt-24 pb-20 md:justify-center md:pt-28 md:pb-10"
        >
          <motion.div
            variants={container}
            initial="hidden"
            animate={revealed ? "show" : "hidden"}
            className="max-w-3xl"
          >
            <motion.p
              variants={item}
              className="mb-6 [@media(max-height:820px)]:mb-4 inline-flex items-center gap-3 rounded-full border border-accent/25 bg-accent/5 px-4 py-1.5 font-mono text-[11px] tracking-[0.3em] text-accent uppercase"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {profile.role}
            </motion.p>

            <SandName
              text={profile.name}
              play={revealed}
              className="font-display text-[clamp(2.5rem,min(9vw,12svh),7.5rem)] leading-[0.95] font-bold tracking-[-0.04em]"
            />

            <motion.p
              variants={item}
              className="mt-6 max-w-xl font-display text-2xl leading-tight font-medium tracking-tight text-ink/90 sm:text-3xl [@media(max-height:820px)]:mt-4 [@media(max-height:820px)]:sm:text-2xl"
            >
              Building <span className="text-gradient">Digital Experiences</span> That Matter.
            </motion.p>

            <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted [@media(max-height:820px)]:mt-3 [@media(max-height:820px)]:text-sm">
              MERN Stack developer with 3+ years of experience building fast, scalable web applications with React,
              Next.js, Node.js and TypeScript, plus <span className="font-semibold text-accent">WordPress</span> sites
              with <span className="font-semibold text-accent">Elementor</span>, from pixel-perfect interfaces to the
              APIs and AI integrations behind them. Currently leading the front-end team at{" "}
              <span className="font-semibold text-ink">Stardomnow</span>.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap gap-3 [@media(max-height:820px)]:mt-6">
              <Button href="#projects">Explore My Work</Button>
              <Button href="#contact" variant="ghost">
                Contact Me
              </Button>
              <Button href={profile.resumeUrl} variant="ghost" external icon="download">
                Download CV
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Mid-transition caption */}
        <motion.p
          style={{ opacity: captionOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-16 z-10 text-center font-mono text-[11px] tracking-[0.4em] text-accent/80 uppercase"
        >
          Entering the work
        </motion.p>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          style={{ opacity: cueOpacity }}
          className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-muted md:flex"
          aria-label="Scroll to content"
        >
          <span className="font-mono text-[10px] tracking-[0.35em] uppercase">Scroll</span>
          <span className="relative h-11 w-6 rounded-full border border-ink/20">
            <motion.span
              className="absolute top-2 left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-accent"
              animate={reduce ? undefined : { y: [0, 14, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.a>

        {/* Portal flash + fade into the content */}
        <motion.div
          style={{ opacity: flashOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_50%_50%,rgba(198,243,106,0.55)_0%,rgba(101,217,138,0.2)_30%,transparent_70%)]"
        />
        <motion.div style={{ opacity: fadeOpacity }} className="pointer-events-none absolute inset-0 z-20 bg-bg" />
      </div>
    </section>
  );
}
