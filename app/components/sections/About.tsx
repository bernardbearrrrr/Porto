import { about } from "@/app/data";
import { FadeIn, Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { Card } from "@/app/components/ui/Card";
import { Section } from "@/app/components/ui/Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="ABOUT"
      title="A builder who speaks both technology and business"
      className="bg-card/10"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <FadeIn className="lg:col-span-7">
          <div className="space-y-5 text-pretty text-sm leading-7 text-offwhite/75 sm:text-base">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </FadeIn>

        <Stagger className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {about.highlights.map((h) => (
            <StaggerItem key={h.title}>
              <Card className="relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_circle_at_20%_0%,rgba(233,69,96,0.16),transparent_55%)]" />
                <div className="relative">
                  <div className="font-mono text-xs tracking-widest text-accent/90">
                    {h.title.toUpperCase()}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-offwhite/75">
                    {h.description}
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}

