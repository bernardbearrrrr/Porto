import { experience, hero, navSite } from "@/app/data";
import { Navbar } from "@/app/components/ui/Navbar";
import { Container } from "@/app/components/ui/Container";
import { Card } from "@/app/components/ui/Card";
import { Stagger, StaggerItem } from "@/app/components/motion/Motion";

export default function ExperiencePage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-offwhite">
      <Navbar items={navSite} cvHref={hero.secondaryCta.href} />
      <main className="flex-1 pt-28 sm:pt-32">
        <Container>
          <div className="mb-10">
            <div className="font-mono text-xs tracking-widest text-accent/90">
              EXPERIENCE
            </div>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Experience & Leadership
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-offwhite/70">
              A complete timeline of teaching, mentoring, and organizational
              leadership.
            </p>
          </div>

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
        </Container>
      </main>
    </div>
  );
}

