import { hero, navSite, projects } from "@/app/data";
import { Navbar } from "@/app/components/ui/Navbar";
import { Container } from "@/app/components/ui/Container";
import { notFound } from "next/navigation";
import { TechBadge } from "@/app/components/ui/TechBadge";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn, Stagger, StaggerItem } from "@/app/components/motion/Motion";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <div className="flex min-h-screen flex-col bg-bg text-offwhite">
      <Navbar items={navSite} cvHref={hero.secondaryCta.href} />

      <main className="flex-1 pt-28 sm:pt-32">
        <Container>
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-card/30 px-4 py-2 text-sm text-offwhite/80 transition hover:border-white/20 hover:bg-card/50 hover:text-offwhite"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Link>
          </div>

          <motion.div
            layoutId={`project-card-${project.slug}`}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/40 p-8 backdrop-blur sm:p-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_25%_0%,rgba(233,69,96,0.22),transparent_55%)]" />
            <div className="relative">
              <FadeIn>
                <div className="font-mono text-xs tracking-widest text-accent/90">
                  CASE STUDY
                </div>
                <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                  {project.title}
                </h1>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-offwhite/70">
                  {project.subtitle}
                </p>
              </FadeIn>

              <FadeIn delay={0.05}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <TechBadge key={t} name={t} />
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {project.sourceUrl ? (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/90"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                      View Source Code on GitHub
                    </a>
                  ) : (
                    <a
                      href="https://github.com/BearBranddddd"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-6 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/20"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                      GitHub Profile
                    </a>
                  )}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-6 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/20"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </FadeIn>
            </div>
          </motion.div>

          <div className="mt-10 grid gap-6">
            <Stagger className="grid gap-6">
              <StaggerItem>
                <section className="rounded-3xl border border-white/10 bg-bg/20 p-7">
                  <div className="font-mono text-xs tracking-widest text-accent/90">
                    THE PROBLEM
                  </div>
                  <p className="mt-3 text-sm leading-7 text-offwhite/70">
                    {project.problemStatement}
                  </p>
                </section>
              </StaggerItem>

              <StaggerItem>
                <section className="rounded-3xl border border-white/10 bg-bg/20 p-7">
                  <div className="font-mono text-xs tracking-widest text-accent/90">
                    THE STRATEGY
                  </div>
                  <p className="mt-3 text-sm leading-7 text-offwhite/70">
                    {project.solutionApproach}
                  </p>
                </section>
              </StaggerItem>

              <StaggerItem>
                <section className="rounded-3xl border border-white/10 bg-bg/20 p-7">
                  <div className="font-mono text-xs tracking-widest text-accent/90">
                    THE TECHNICAL EXECUTION
                  </div>
                  <p className="mt-3 text-sm leading-7 text-offwhite/70">
                    Database design, data integrity, and clean module boundaries
                    were treated as first-class concerns. The implementation
                    emphasized maintainable CRUD flows, predictable state/data
                    transitions, and UI that keeps the user focused on the
                    outcome.
                  </p>
                </section>
              </StaggerItem>
            </Stagger>
          </div>
        </Container>
      </main>
    </div>
  );
}

