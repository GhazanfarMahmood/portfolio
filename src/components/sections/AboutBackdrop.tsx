"use client";

import { useEffect, useState } from "react";

/**
 * Dark cover that lets About rise cleanly over the hero's portal.
 * Once the hero has finished, it fades away so the ambient background
 * shows through About like every other section.
 */
export function AboutBackdrop() {
  const [covering, setCovering] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("home");
    const check = () => {
      if (hero) setCovering(hero.getBoundingClientRect().bottom > window.innerHeight * 0.9);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 -top-[40vh] -z-10 h-[100vh] bg-[linear-gradient(to_bottom,transparent_0%,rgba(7,17,11,0.7)_20%,#07110B_40%,#07110B_80%,transparent_100%)] transition-opacity duration-1000 ${
        covering ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
