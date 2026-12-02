"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section is currently at the reading line (45% down the screen).
 *
 * The answer is recalculated from the real positions on every scroll and
 * resize, so it is always correct — e.g. after the window is resized from a
 * small to a large screen, or the layout reflows.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        // The last section whose top has passed the reading line wins
        if (el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom of the page, the last section is active
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Layout can also change without a scroll/resize (fonts, images, tabs)
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
    };
  }, [ids]);

  return active;
}
