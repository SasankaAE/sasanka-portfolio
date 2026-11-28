"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionStyle,
} from "framer-motion";
import { useEffect, useState } from "react";

const words = [
  { text: "building", light: "#7c3aed", dark: "#a78bfa" },
  { text: "learning", light: "#0284c7", dark: "#38bdf8" },
  { text: "shipping", light: "#059669", dark: "#34d399" },
  { text: "exploring", light: "#ea580c", dark: "#fb923c" },
];

const WRITE_DURATION = 1.6; // seconds to "write" a word
const HOLD_TIME = 2.4; // seconds the word stays visible
const CYCLE_MS = (WRITE_DURATION + HOLD_TIME) * 1000;

export function TypewriterText() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [wordIndex, setWordIndex] = useState(0);
  const { text: word, light, dark } = words[wordIndex];

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % words.length);
    }, CYCLE_MS);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  return (
    <span className="inline-grid align-baseline">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          aria-hidden="true"
          style={{ "--c-light": light, "--c-dark": dark } as MotionStyle}
          className="col-start-1 row-start-1 inline-block -rotate-[3deg] font-handwriting text-5xl font-medium text-[var(--c-light)] dark:text-[var(--c-dark)] sm:text-6xl"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { clipPath: "inset(0 100% 0 0)" }
          }
          animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: -4, transition: { duration: 0.3 } }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : WRITE_DURATION,
            ease: "easeInOut",
          }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {word}
      </span>
    </span>
  );
}
