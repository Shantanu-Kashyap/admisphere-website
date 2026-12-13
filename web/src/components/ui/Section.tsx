import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16 sm:py-20 lg:py-24", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-sea-200 bg-sea-50 px-3 py-1 text-[0.7rem] font-bold tracking-[0.18em] text-sea-700 uppercase",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-sea-500" />
      {children}
    </span>
  );
}

/** Title with an accented trailing phrase, e.g. "Explore Top <Categories>". */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  align = "left",
  action,
  dark,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  text?: string;
  align?: "left" | "center";
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-5 sm:mb-12",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <Eyebrow className={dark ? "border-white/15 bg-white/10 text-sea-200" : ""}>{eyebrow}</Eyebrow>}
        <h2
          className={cn(
            "mt-4 text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-[2.75rem]",
            dark ? "text-white" : "text-navy-950",
          )}
        >
          {title} {accent && <span className={dark ? "text-gradient-gold" : "text-gradient-brand"}>{accent}</span>}
        </h2>
        {text && <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-navy-100/80" : "text-muted")}>{text}</p>}
      </div>
      {action}
    </div>
  );
}
