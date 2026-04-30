"use client";

import { motion, useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import { TechIcon } from "./TechIcon";

export function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0.5 });
  const pct = useMemo(() => Math.max(0, Math.min(1, level / 5)) * 100, [level]);

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-bg/30 p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-offwhite/85">
          <TechIcon name={name} />
          {name}
        </div>
        <div className="font-mono text-xs text-offwhite/55">{level}/5</div>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-[linear-gradient(90deg,rgba(233,69,96,0.95),rgba(0,201,167,0.85))]"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${pct}%` : 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

