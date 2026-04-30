import { achievements, hero, navSite } from "@/app/data";
import { Navbar } from "@/app/components/ui/Navbar";
import { Container } from "@/app/components/ui/Container";
import { Card } from "@/app/components/ui/Card";
import { Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { Trophy } from "lucide-react";

export default function AchievementsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-offwhite">
      <Navbar items={navSite} cvHref={hero.secondaryCta.href} />
      <main className="flex-1 pt-28 sm:pt-32">
        <Container>
          <div className="mb-10">
            <div className="font-mono text-xs tracking-widest text-accent/90">
              ACHIEVEMENTS
            </div>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Achievements & Competitions
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-offwhite/70">
              Highlights that signal execution, impact, and communication.
            </p>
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
        </Container>
      </main>
    </div>
  );
}

