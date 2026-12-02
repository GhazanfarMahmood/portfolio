"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useRevealed } from "@/lib/loadStore";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsApp } from "./icons";

/**
 * Floating WhatsApp button, bottom-right on every page section.
 * Opens a chat with a ready-made message (WhatsApp app on phones, WhatsApp Web on desktop).
 */
export function WhatsAppButton() {
  const revealed = useRevealed();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);

  return (
    <AnimatePresence>
      {revealed && (
        <motion.a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Chat with me on WhatsApp"
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 22, delay: 1.2 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.92 }}
          className="group fixed right-5 bottom-5 z-50 flex h-14 items-center rounded-full bg-accent text-bg shadow-[0_10px_40px_-8px_rgba(198,243,106,0.55)] sm:right-8 sm:bottom-8"
        >
          {/* Soft pulse ring to draw the eye */}
          {!reduce && (
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-accent/40 [animation-duration:2.4s]" />
          )}
          <span className="relative grid h-14 w-14 shrink-0 place-items-center">
            <WhatsApp className="h-7 w-7" />
          </span>
          {/* Label slides out on hover (desktop) */}
          <AnimatePresence>
            {hover && (
              <motion.span
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "auto", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="relative overflow-hidden pr-5 text-sm font-semibold whitespace-nowrap"
              >
                Chat on WhatsApp
              </motion.span>
            )}
          </AnimatePresence>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
