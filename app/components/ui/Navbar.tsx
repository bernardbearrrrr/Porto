"use client";

import type { NavItem } from "@/app/data";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? "hero");

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      { root: null, threshold: [0.2, 0.35, 0.5], rootMargin: "-20% 0px -65% 0px" }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export function Navbar({
  items,
  cvHref,
}: {
  items: NavItem[];
  cvHref: string;
}) {
  const pathname = usePathname();
  const anchorIds = useMemo(
    () =>
      items
        .map((i) => i.href)
        .filter((h) => h.startsWith("#"))
        .map((h) => h.replace(/^#/, "")),
    [items]
  );
  const active = useActiveSection(anchorIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={[
            "border-b border-white/10 transition-colors",
            scrolled ? "bg-bg/70 backdrop-blur" : "bg-bg/0",
          ].join(" ")}
        >
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="group flex items-center gap-2 font-semibold tracking-tight text-offwhite"
              onClick={() => setOpen(false)}
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-card/70 ring-1 ring-white/10 transition group-hover:ring-white/20">
                <span className="font-mono text-sm text-accent">BFK</span>
              </span>
              <span className="hidden sm:block">Bernardo</span>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              {items.map((item) => {
                const isAnchor = item.href.startsWith("#");
                const id = isAnchor ? item.href.replace(/^#/, "") : item.href;
                const isActive = isAnchor
                  ? pathname === "/" && active === id
                  : pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={
                      isAnchor && pathname !== "/"
                        ? `/${item.href}`
                        : item.href
                    }
                    className={[
                      "relative text-sm font-medium text-offwhite/80 transition hover:text-offwhite",
                      isActive ? "text-offwhite" : "",
                    ].join(" ")}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-2 left-0 right-0 h-px bg-accent"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={cvHref}
                className="hidden items-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-4 py-2 text-sm font-semibold text-offwhite transition hover:bg-accent/20 md:inline-flex"
                download
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-card/50 text-offwhite/90 backdrop-blur transition hover:bg-card/70 md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 h-full w-[84%] max-w-xs border-l border-white/10 bg-bg/90 p-6 backdrop-blur"
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 24, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="font-semibold text-offwhite">Menu</div>
                <button
                  type="button"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-card/60 text-offwhite/90"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {items.map((item) => {
                  const isAnchor = item.href.startsWith("#");
                  const id = isAnchor ? item.href.replace(/^#/, "") : item.href;
                  const isActive = isAnchor
                    ? pathname === "/" && active === id
                    : pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={
                        isAnchor && pathname !== "/"
                          ? `/${item.href}`
                          : item.href
                      }
                      onClick={() => setOpen(false)}
                      className={[
                        "rounded-xl px-3 py-3 text-sm font-medium transition",
                        isActive
                          ? "bg-accent/15 text-offwhite ring-1 ring-accent/30"
                          : "text-offwhite/80 hover:bg-card/50 hover:text-offwhite",
                      ].join(" ")}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <a
                href={cvHref}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-offwhite transition hover:bg-accent/90"
                download
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

