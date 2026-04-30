import { achievements } from "@/app/data";
import { Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { Card } from "@/app/components/ui/Card";
import { Section } from "@/app/components/ui/Section";
import { Trophy } from "lucide-react";

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="ACHIEVEMENTS"
      title="Signals that differentiate"
    >
      <div className="mb-8 max-w-2xl text-sm leading-7 text-offwhite/70">
        National-level recognition that reflects execution, user-centric
        thinking, and the ability to present solutions with real impact.
      </div>

      <Stagger className="grid gap-4 md:grid-cols-2">
        {achievements.map((a) => (
          <StaggerItem key={a.title}>
            <Card className="group relative overflow-hidden">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-0 bg-[radial-gradient(640px_circle_at_20%_0%,rgba(245,166,35,0.22),transparent_55%)]" />
              </div>
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-base font-semibold text-offwhite">
                      {a.title}
                    </div>
                    <div className="mt-1 text-sm text-offwhite/65">
                      {a.event} · {a.year}
                    </div>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-bg/35 text-[#F5A623]">
                    <Trophy className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/35 px-3 py-1 font-mono text-xs text-offwhite/60">
                  Level: {a.level}
                </div>

                <p className="mt-4 text-sm leading-7 text-offwhite/70">
                  {a.description}
                </p>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

