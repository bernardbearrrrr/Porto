import type { ReactNode } from "react";
import { Container } from "./Container";

export function Section({
  id,
  title,
  eyebrow,
  children,
  className,
}: {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={[
        "scroll-mt-24 py-16 sm:py-20",
        id === "hero" ? "pt-28 sm:pt-32" : "",
        className ?? "",
      ].join(" ")}
    >
      <Container>
        <div className="mb-10 sm:mb-12">
          {eyebrow ? (
            <div className="mb-3 font-mono text-xs tracking-widest text-accent/90">
              {eyebrow}
            </div>
          ) : null}
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-offwhite sm:text-3xl">
            {title}
          </h2>
        </div>
        {children}
      </Container>
    </section>
  );
}

