import { experience } from "@/app/data";
import { FadeIn, Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { Card } from "@/app/components/ui/Card";
import { Section } from "@/app/components/ui/Section";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="EXPERIENCE"
      title="Leadership and teaching that sharpen delivery"
      className="bg-card/10"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <FadeIn className="lg:col-span-4">
          <div className="rounded-3xl border border-white/10 bg-card/40 p-6 backdrop-blur">
            <div className="font-mono text-xs tracking-widest text-accent/90">
              TIMELINE
            </div>
            <div className="mt-3 text-lg font-semibold tracking-tight text-offwhite">
              Growth with responsibility
            </div>
            <p className="mt-3 text-sm leading-7 text-offwhite/70">
              Teaching, mentoring, and managing an organization translate into
              better communication, clearer execution, and stronger product
              judgment.
            </p>
          </div>
        </FadeIn>

        <div className="lg:col-span-8">
          <div className="relative pl-6">
            <div className="absolute bottom-0 left-2 top-0 w-px bg-white/10" />
            <Stagger className="space-y-4">
              {experience.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="relative">
                    <div className="absolute left-0 top-7 h-4 w-4 -translate-x-[9px] rounded-full border border-accent/40 bg-bg ring-4 ring-bg">
                      <div className="h-full w-full rounded-full bg-accent/70" />
                    </div>
                    <Card>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-base font-semibold text-offwhite">
                            {item.title}
                          </div>
                          <div className="mt-1 text-sm text-offwhite/65">
                            {item.org}
                          </div>
                        </div>
                        <div className="rounded-full border border-white/10 bg-bg/35 px-3 py-1 font-mono text-xs text-offwhite/60">
                          {item.period}
                        </div>
                      </div>
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-offwhite/70">
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </Section>
  );
}

