"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { loadStore, useLoadCount } from "@/lib/loadStore";
import { profile } from "@/data/portfolio";

/** Never keep visitors waiting longer than this, even if something stalls. */
const MAX_WAIT = 7000;

export function Loader() {
  const count = useLoadCount();
  const [shown, setShown] = useState(0); // displayed percentage
  const [visible, setVisible] = useState(true);
  const [timedOut, setTimedOut] = useState(false);
  const shownRef = useRef(0);

  // Register the non-3D load tasks
  useEffect(() => {
    document.fonts.ready.then(() => loadStore.complete("fonts"));
    if (document.readyState === "complete") loadStore.complete("window");
    else window.addEventListener("load", () => loadStore.complete("window"), { once: true });
    const t = setTimeout(() => setTimedOut(true), MAX_WAIT);
    return () => clearTimeout(t);
  }, []);

  const ready = count >= loadStore.total || timedOut;

  // Smoothly count the percentage toward the real progress
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      // Creep slowly while waiting so it never looks frozen; jump to 100 when ready
      const target = ready ? 100 : Math.min(92, (count / loadStore.total) * 100 + 20);
      const next = shownRef.current + (target - shownRef.current) * (ready ? 0.12 : 0.04);
      shownRef.current = Math.abs(target - next) < 0.4 ? target : next;
      setShown(shownRef.current);
      if (ready && shownRef.current >= 100) {
        setTimeout(() => {
          setVisible(false);
          loadStore.reveal();
        }, 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [count, ready]);

  // Lock scrolling while the loader is up
  useEffect(() => {
    document.documentElement.style.overflow = visible ? "hidden" : "";
    if (!visible) window.scrollTo(0, 0);
  }, [visible]);

  const pct = Math.round(shown);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
          aria-label={`Loading ${pct}%`}
        >
          {/* Orbit mark — pure CSS so it animates before JavaScript has loaded */}
          <div className="loader-mark relative h-28 w-28" aria-hidden>
            <div className="loader-halo absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(198,243,106,0.35),transparent_65%)] blur-md" />
            <div className="loader-orbit-a absolute inset-0 rounded-full border-2 border-accent/15 border-t-accent border-r-accent/60">
              <span className="absolute -top-[5px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_#C6F36A]" />
            </div>
            <div className="loader-orbit-b absolute inset-3 rounded-full border border-accent-2/15 border-b-accent-2 border-l-accent-2/60">
              <span className="absolute -bottom-[4px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent-2 shadow-[0_0_10px_#65D98A]" />
            </div>
            <div className="loader-core absolute inset-[34%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#3e6b4c,#0d1d13_70%)] shadow-[0_0_30px_rgba(198,243,106,0.45)]" />
          </div>

          <p className="mt-10 font-display text-sm font-semibold tracking-[0.1em] text-ink uppercase">
            {profile.name}
          </p>

          {/* Progress */}
          <div className="relative mt-6 h-px w-48 overflow-hidden bg-ink/10">
            <div className="loader-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
            <div className="relative h-full bg-accent transition-[width] duration-100" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-4 font-mono text-xs tabular-nums tracking-[0.3em] text-muted">
            {String(pct).padStart(3, "0")}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
