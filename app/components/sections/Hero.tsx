"use client";

import { hero, socials, stats } from "@/app/data";
import { FadeIn, Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { Container } from "@/app/components/ui/Container";
import { AnimatedCounter } from "@/app/components/ui/AnimatedCounter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_85%_15%,rgba(233,69,96,0.14),transparent_55%),radial-gradient(700px_circle_at_15%_10%,rgba(15,52,96,0.18),transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:72px_72px]" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <FadeIn>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-xs tracking-wide text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {hero.pretitle}
              </div>
            </FadeIn>

            <Stagger className="space-y-6">
              <StaggerItem>
                <h1 className="text-balance text-4xl font-semibold tracking-tight text-offwhite sm:text-5xl lg:text-6xl">
                  <span className="block text-offwhite/90">{hero.name}</span>
                </h1>
              </StaggerItem>
              <StaggerItem>
                <p className="max-w-2xl text-pretty text-xl leading-relaxed text-offwhite/90 sm:text-2xl">
                  <span className="text-accent">“</span>
                  {hero.headline}
                  <span className="text-accent">”</span>
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="max-w-2xl text-pretty text-base leading-7 text-offwhite/70">
                  {hero.subheadline}
                  <span className="mx-2 text-offwhite/30">·</span>
                  {hero.micro}
                </p>
              </StaggerItem>
              <StaggerItem>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={hero.primaryCta.href}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-offwhite shadow-[0_18px_60px_-30px_rgba(233,69,96,0.9)] transition hover:bg-accent/90"
                  >
                    {hero.primaryCta.label}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href={hero.secondaryCta.href}
                    className="inline-flex items-center justify-center rounded-full border border-accent/60 bg-accent/10 px-6 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/20"
                    download
                  >
                    {hero.secondaryCta.label}
                  </a>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {socials
                    .filter((s) => ["LinkedIn", "GitHub", "Instagram"].includes(s.label))
                    .map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-card/40 px-4 py-2 text-sm text-offwhite/80 transition hover:border-white/20 hover:bg-card/60 hover:text-offwhite"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                        {s.label}
                      </a>
                    ))}
                </div>
              </StaggerItem>
            </Stagger>
          </div>

          <div className="lg:col-span-5">
            <FadeIn>
              <div className="relative mx-auto aspect-square w-full max-w-sm">
                <div className="absolute inset-0 rounded-[28px] bg-[radial-gradient(220px_circle_at_30%_30%,rgba(233,69,96,0.35),transparent_65%),radial-gradient(240px_circle_at_70%_70%,rgba(245,166,35,0.22),transparent_60%)] blur-2xl" />
                <div className="relative grid h-full place-items-center rounded-[28px] border border-white/10 bg-card/50 p-8 backdrop-blur">
                  <div className="grid h-full w-full place-items-center rounded-2xl border border-white/10 bg-bg/40">
                    <div className="text-center">
                      <div className="font-mono text-xs tracking-widest text-offwhite/50">
                        TECHNOLOGY × BUSINESS
                      </div>
                      <div className="mt-2 text-2xl font-semibold text-offwhite">
                        Bridge Builder
                      </div>
                      <div className="mt-3 text-sm leading-6 text-offwhite/65">
                        Turning business context into scalable technical decisions.
                      </div>
                    </div>
                  </div>

                  {[
                    { label: "Laravel", x: -22, y: -18 },
                    { label: "SwiftUI", x: 26, y: -14 },
                    { label: "MySQL", x: -28, y: 22 },
                    { label: "Figma", x: 28, y: 26 },
                  ].map((b, i) => (
                    <motion.div
                      key={b.label}
                      className="absolute rounded-full border border-white/10 bg-bg/70 px-4 py-2 font-mono text-xs text-offwhite/80 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur"
                      style={{ left: `${50 + b.x}%`, top: `${50 + b.y}%` }}
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 4.2 + i * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <span className="text-accent">◆</span> {b.label}
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.1} className="mt-12 sm:mt-14">
          <div className="grid gap-4 rounded-3xl border border-white/10 bg-card/40 p-6 backdrop-blur sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-bg/40 p-5">
                <div className="font-mono text-xs tracking-widest text-offwhite/50">
                  {s.label.toUpperCase()}
                </div>
                <div className="mt-2 text-3xl font-semibold tracking-tight text-offwhite">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>

      <div className="h-12" />
    </section>
  );
}

