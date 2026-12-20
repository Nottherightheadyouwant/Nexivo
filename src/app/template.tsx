"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE_SNAP = [0.22, 1, 0.36, 1] as const;

export default function Template({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <>
      {/* Bold kinetic double-accent shutter wipe (< 560ms total) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[4px] origin-left bg-gradient-to-r from-accent via-accent-sky to-accent"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.36, ease: EASE_SNAP },
          opacity: { duration: 0.2, delay: 0.3, ease: "easeOut" },
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[65] origin-top bg-accent"
        initial={{ scaleY: 0.08, opacity: 0.28 }}
        animate={{ scaleY: 0, opacity: 0 }}
        transition={{ duration: 0.42, ease: EASE_SNAP }}
      />

      {/* Content lift */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, ease: EASE_SNAP }}
      >
        {children}
      </motion.div>
    </>
  );
}
