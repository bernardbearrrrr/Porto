import { TechIcon } from "./TechIcon";

export function TechBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/35 px-3 py-1 font-mono text-xs text-offwhite/70">
      <TechIcon name={name} />
      <span>{name}</span>
    </span>
  );
}

