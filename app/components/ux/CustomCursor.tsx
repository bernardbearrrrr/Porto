"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 800, damping: 45, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 800, damping: 45, mass: 0.3 });
  const tx = useSpring(x, { stiffness: 260, damping: 30, mass: 0.55 });
  const ty = useSpring(y, { stiffness: 260, damping: 30, mass: 0.55 });

  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const finePointer =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: fine)").matches;
    if (!finePointer) return;

    const enableRaf = requestAnimationFrame(() => setEnabled(true));

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(enableRaf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [reduceMotion, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-offwhite"
        style={{ x: sx, y: sy, mixBlendMode: "difference" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[69] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-offwhite/10 blur-xl"
        style={{ x: tx, y: ty, mixBlendMode: "difference" }}
      />
    </>
  );
}

