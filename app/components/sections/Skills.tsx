import { skills } from "@/app/data";
import { Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { Section } from "@/app/components/ui/Section";
import { SkillBar } from "@/app/components/ui/SkillBar";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="SKILLS"
      title="Technical strength, explained visually"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-3xl border border-white/10 bg-card/40 p-6 backdrop-blur">
            <div className="font-mono text-xs tracking-widest text-accent/90">
              FOCUS
            </div>
            <div className="mt-3 text-lg font-semibold tracking-tight text-offwhite">
              Full‑stack delivery with business context
            </div>
            <p className="mt-3 text-sm leading-7 text-offwhite/70">
              I build end‑to‑end products: architecture, database, implementation,
              and user experience — with performance and maintainability in mind.
            </p>
            <div className="mt-5 font-mono text-xs text-offwhite/50">
              Levels are shown on a 1–5 scale.
            </div>
          </div>
        </div>

        <Stagger className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {skills.map((s) => (
            <StaggerItem key={s.name}>
              <SkillBar name={s.name} level={s.level} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}

