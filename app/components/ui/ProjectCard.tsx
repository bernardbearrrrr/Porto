"use client";

import type { ProjectItem } from "@/app/data";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useRef } from "react";
import { TechBadge } from "./TechBadge";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLAnchorElement | null>(null);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 240, damping: 26, mass: 0.6 });
  const sry = useSpring(ry, { stiffness: 240, damping: 26, mass: 0.6 });

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (reduceMotion) return;
      const el = cardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const max = 10;
      ry.set((px - 0.5) * max);
      rx.set(-(py - 0.5) * max);
    },
    [reduceMotion, rx, ry]
  );

  const onLeave = useCallback(() => {
    rx.set(0);
    ry.set(0);
  }, [rx, ry]);

  return (
    <motion.a
      ref={cardRef}
      href="#contact"
      className="group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-card/40 p-6 backdrop-blur transition focus:outline-none focus:ring-2 focus:ring-accent/40"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={reduceMotion ? { y: -6 } : { y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      aria-label={`View project: ${project.title}`}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_20%_0%,rgba(233,69,96,0.22),transparent_55%)]" />
      </div>

      <motion.div
        className="relative"
        style={
          reduceMotion
            ? undefined
            : {
                rotateX: srx,
                rotateY: sry,
                transformStyle: "preserve-3d",
              }
        }
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-semibold tracking-tight text-offwhite">
              {project.title}
            </div>
            <div className="mt-1 text-sm leading-6 text-offwhite/70">
              {project.subtitle}
            </div>
          </div>
          <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-bg/30 text-offwhite/70 transition group-hover:border-accent/30 group-hover:text-offwhite">
            <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-offwhite/70">
          {project.description}
        </p>

        <div className="mt-4 grid gap-3 rounded-2xl border border-white/10 bg-bg/25 p-4">
          <div>
            <div className="font-mono text-xs tracking-widest text-accent/90">
              PROBLEM
            </div>
            <p className="mt-2 text-sm leading-7 text-offwhite/70">
              {project.problemStatement}
            </p>
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest text-accent/90">
              SOLUTION
            </div>
            <p className="mt-2 text-sm leading-7 text-offwhite/70">
              {project.solutionApproach}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechBadge key={t} name={t} />
          ))}
        </div>

        <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-accent/90">
          VIEW CASE STUDY
          <span className="transition group-hover:translate-x-0.5">→</span>
        </div>
      </motion.div>
    </motion.a>
  );
}

