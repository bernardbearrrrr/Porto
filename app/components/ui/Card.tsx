import type { ReactNode } from "react";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-2xl border border-white/10 bg-card/60 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_18px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

