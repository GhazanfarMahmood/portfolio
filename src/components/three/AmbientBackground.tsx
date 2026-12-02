"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useRevealed } from "@/lib/loadStore";

const AmbientScene = dynamic(() => import("./AmbientScene"), { ssr: false });

const ids = navLinks.map((l) => l.id);

/**
 * Fixed full-screen layer behind every section after the hero.
 * It fades in as the hero scrolls away, and stops rendering while the
 * hero's own 3D scene is on screen, so only one scene draws at a time.
 */
export function AmbientBackground() {
  const webgl = useWebGLSupport();
  const revealed = useRevealed();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const section = useActiveSection(ids);
  const [pastHero, setPastHero] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("home");
    const check = () => {
      if (!hero) return;
      // Start once the hero is mostly scrolled through (About is rising over it)
      setPastHero(hero.getBoundingClientRect().bottom < window.innerHeight * 0.75);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  if (!webgl || !revealed) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-1000 ${pastHero ? "opacity-100" : "opacity-0"}`}
    >
      <AmbientScene active={pastHero && tabVisible} section={section} isMobile={isMobile} />
      {/* Soft vignette keeps text readable over the particles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,transparent_40%,rgba(7,17,11,0.65)_100%)]" />
    </div>
  );
}
