"use client";

import type { ProjectItem } from "@/app/data";
import { hero, navSite } from "@/app/data";
import { FadeIn, Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { Container } from "@/app/components/ui/Container";
import { Navbar } from "@/app/components/ui/Navbar";
import { TechBadge } from "@/app/components/ui/TechBadge";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function ProjectDetailClient({ project }: { project: ProjectItem }) {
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

              <FadeIn delay={0.15}>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-bg/35 p-4">
                    <div className="font-mono text-xs tracking-widest text-offwhite/50">
                      ROLE
                    </div>
                    <div className="mt-2 text-sm text-offwhite/80">
                      Full‑stack Developer
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-bg/35 p-4">
                    <div className="font-mono text-xs tracking-widest text-offwhite/50">
                      TEAM
                    </div>
                    <div className="mt-2 text-sm text-offwhite/80">
                      4–5 people (cross‑functional)
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-bg/35 p-4">
                    <div className="font-mono text-xs tracking-widest text-offwhite/50">
                      FOCUS
                    </div>
                    <div className="mt-2 text-sm text-offwhite/80">
                      Technology × Business Impact
                    </div>
                  </div>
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
                  <ul className="mt-5 grid gap-2 text-sm text-offwhite/70 sm:grid-cols-2">
                    <li className="rounded-xl border border-white/10 bg-bg/25 p-4">
                      Reduced operational friction by simplifying the core flow.
                    </li>
                    <li className="rounded-xl border border-white/10 bg-bg/25 p-4">
                      Improved data visibility for both users and admins.
                    </li>
                  </ul>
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
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {[
                      {
                        k: "Clarity",
                        v: "Define the happy path first, then edge cases.",
                      },
                      {
                        k: "Integrity",
                        v: "Enforce constraints at the model & validation layers.",
                      },
                      {
                        k: "Scalability",
                        v: "Keep modules decoupled so features can grow safely.",
                      },
                    ].map((i) => (
                      <div
                        key={i.k}
                        className="rounded-2xl border border-white/10 bg-bg/25 p-4"
                      >
                        <div className="font-mono text-xs tracking-widest text-offwhite/55">
                          {i.k.toUpperCase()}
                        </div>
                        <div className="mt-2 text-sm text-offwhite/75">{i.v}</div>
                      </div>
                    ))}
                  </div>
                </section>
              </StaggerItem>

              <StaggerItem>
                <section className="rounded-3xl border border-white/10 bg-bg/20 p-7">
                  <div className="font-mono text-xs tracking-widest text-accent/90">
                    THE TECHNICAL EXECUTION
                  </div>
                  <div className="mt-3 grid gap-5 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p className="text-sm leading-7 text-offwhite/70">
                        The implementation prioritized a strong domain model and
                        clean boundaries between modules. Core flows were built
                        to be observable, resilient, and easy to extend.
                      </p>
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-offwhite/70">
                        <li>Data modeling with clear entity relationships.</li>
                        <li>Predictable CRUD with validation and errors.</li>
                        <li>Role-based access patterns for admin vs user.</li>
                        <li>UX designed to reduce cognitive load.</li>
                      </ul>
                    </div>
                    <div className="lg:col-span-5">
                      <div className="rounded-3xl border border-white/10 bg-bg/25 p-5">
                        <div className="font-mono text-xs tracking-widest text-accent/90">
                          FEATURE SET (DUMMY)
                        </div>
                        <ul className="mt-4 space-y-2 text-sm text-offwhite/70">
                          <li>Authentication + roles</li>
                          <li>Admin dashboard + reporting</li>
                          <li>Search & filtering</li>
                          <li>Optimized responsive UI</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              </StaggerItem>

              <StaggerItem>
                <section className="rounded-3xl border border-white/10 bg-bg/20 p-7">
                  <div className="font-mono text-xs tracking-widest text-accent/90">
                    DOCUMENTATION (PLACEHOLDERS)
                  </div>
                  <p className="mt-3 text-sm leading-7 text-offwhite/70">
                    Placeholder screenshots below. Replace them with real UI
                    images later — everything stays optimized with next/image.
                  </p>
                  <div className="mt-6 grid gap-4 lg:grid-cols-3">
                    {[
                      { src: "/projects/placeholder-1.svg", alt: "Screenshot 1" },
                      { src: "/projects/placeholder-2.svg", alt: "Screenshot 2" },
                      { src: "/projects/placeholder-3.svg", alt: "Screenshot 3" },
                    ].map((img) => (
                      <div
                        key={img.src}
                        className="overflow-hidden rounded-3xl border border-white/10 bg-card/30"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={1200}
                          height={720}
                          className="h-auto w-full"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </StaggerItem>
            </Stagger>
          </div>
        </Container>
      </main>
    </div>
  );
}

