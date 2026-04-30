"use client";

import type { ProjectItem } from "@/app/data";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <motion.a
      href="#contact"
      className="group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-card/40 p-6 backdrop-blur transition focus:outline-none focus:ring-2 focus:ring-accent/40"
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      aria-label={`View project: ${project.title}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_20%_0%,rgba(233,69,96,0.22),transparent_55%)]" />
      </div>

      <div className="relative">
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

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-bg/35 px-3 py-1 font-mono text-xs text-offwhite/70"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-accent/90">
          VIEW CASE STUDY
          <span className="transition group-hover:translate-x-0.5">→</span>
        </div>
      </div>
    </motion.a>
  );
}

