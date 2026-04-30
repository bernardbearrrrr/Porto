"use client";

import { footer, socials } from "@/app/data";
import { FadeIn } from "@/app/components/motion/Motion";
import { Card } from "@/app/components/ui/Card";
import { Container } from "@/app/components/ui/Container";
import { Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <FadeIn>
          <Card className="relative overflow-hidden p-8 sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_0%,rgba(233,69,96,0.20),transparent_55%)]" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <div className="font-mono text-xs tracking-widest text-accent/90">
                  CONTACT
                </div>
                <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-offwhite sm:text-3xl">
                  Have a project in mind? Let&apos;s build something great
                  together.
                </h2>
                <p className="mt-4 text-sm leading-7 text-offwhite/70">
                  I&apos;m open to freelance work, internship opportunities, or
                  just a good conversation about technology and business.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-bg/35 px-4 py-2 text-sm text-offwhite/80 transition hover:border-white/20 hover:bg-bg/50 hover:text-offwhite"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  className="grid gap-4"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setLoading(true);
                    setSent(false);
                    await new Promise((r) => setTimeout(r, 900));
                    setLoading(false);
                    setSent(true);
                  }}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2">
                      <span className="text-sm font-medium text-offwhite/80">
                        Nama
                      </span>
                      <input
                        required
                        name="name"
                        placeholder="Your name"
                        className="h-11 rounded-xl border border-white/10 bg-bg/35 px-4 text-sm text-offwhite placeholder:text-offwhite/35 outline-none transition focus:border-accent/40 focus:ring-2 focus:ring-accent/15"
                      />
                    </label>
                    <label className="grid gap-2">
                      <span className="text-sm font-medium text-offwhite/80">
                        Email
                      </span>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        className="h-11 rounded-xl border border-white/10 bg-bg/35 px-4 text-sm text-offwhite placeholder:text-offwhite/35 outline-none transition focus:border-accent/40 focus:ring-2 focus:ring-accent/15"
                      />
                    </label>
                  </div>
                  <label className="grid gap-2">
                    <span className="text-sm font-medium text-offwhite/80">
                      Pesan
                    </span>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="resize-none rounded-xl border border-white/10 bg-bg/35 px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/35 outline-none transition focus:border-accent/40 focus:ring-2 focus:ring-accent/15"
                    />
                  </label>
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {loading ? "Sending..." : "Send Message"}
                      <Send className="h-4 w-4" />
                    </button>
                    {sent ? (
                      <div className="text-sm text-offwhite/75">
                        Message sent! I&apos;ll get back to you within 24 hours.
                      </div>
                    ) : null}
                  </div>
                </form>
              </div>
            </div>
          </Card>
        </FadeIn>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-center text-sm text-offwhite/55 sm:flex-row sm:text-left">
          <div>© {new Date().getFullYear()} Bernardo Frederick Kowe</div>
          <div className="font-mono text-xs">{footer.builtWith}</div>
        </div>
      </Container>
    </section>
  );
}

