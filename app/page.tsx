import { achievements, experience, hero, navHome, projects } from "@/app/data";
import { Navbar } from "@/app/components/ui/Navbar";
import { Hero } from "@/app/components/sections/Hero";
import { About } from "@/app/components/sections/About";
import { Skills } from "@/app/components/sections/Skills";
import { Contact } from "@/app/components/sections/Contact";
import Link from "next/link";
import { Container } from "@/app/components/ui/Container";
import { Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { ProjectCard } from "@/app/components/ui/ProjectCard";
import { Card } from "@/app/components/ui/Card";
import { Trophy } from "lucide-react";

export default function Home() {
  const topProjects = projects.slice(0, 3);
  const topExperience = experience.slice(0, 2);
  const topAchievements = achievements.slice(0, 2);

  return (
    <div className="flex flex-1 flex-col bg-bg text-offwhite">
      <Navbar items={navHome} cvHref={hero.secondaryCta.href} />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />

        <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
          <Container>
            <div className="mb-10 sm:mb-12">
              <div className="mb-3 font-mono text-xs tracking-widest text-accent/90">
                PROJECTS
              </div>
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-offwhite sm:text-3xl">
                Selected Case Studies
              </h2>
            </div>

            <Stagger className="grid gap-4 md:grid-cols-2">
              {topProjects.map((p) => (
                <StaggerItem key={p.slug}>
                  <ProjectCard project={p} />
                </StaggerItem>
              ))}
            </Stagger>

            <div className="mt-8">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-6 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/20"
              >
                Explore All Projects →
              </Link>
            </div>
          </Container>
        </section>

        <section
          id="experience"
          className="scroll-mt-24 bg-card/10 py-16 sm:py-20"
        >
          <Container>
            <div className="mb-10 sm:mb-12">
              <div className="mb-3 font-mono text-xs tracking-widest text-accent/90">
                EXPERIENCE
              </div>
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-offwhite sm:text-3xl">
                Recent Experience
              </h2>
            </div>

            <Stagger className="grid gap-4 lg:grid-cols-2">
              {topExperience.map((item) => (
                <StaggerItem key={item.title}>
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
                      {item.bullets.slice(0, 2).map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>

            <div className="mt-8">
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-6 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/20"
              >
                Explore All Experience →
              </Link>
            </div>
          </Container>
        </section>

        <section id="achievements" className="scroll-mt-24 py-16 sm:py-20">
          <Container>
            <div className="mb-10 sm:mb-12">
              <div className="mb-3 font-mono text-xs tracking-widest text-accent/90">
                ACHIEVEMENTS
              </div>
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-offwhite sm:text-3xl">
                Key Achievements
              </h2>
            </div>

            <Stagger className="grid gap-4 md:grid-cols-2">
              {topAchievements.map((a) => (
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
                      <p className="mt-4 text-sm leading-7 text-offwhite/70">
                        {a.description}
                      </p>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>

            <div className="mt-8">
              <Link
                href="/achievements"
                className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-6 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/20"
              >
                Explore All Achievements →
              </Link>
            </div>
          </Container>
        </section>

        <Contact />
      </main>
    </div>
  );
}
