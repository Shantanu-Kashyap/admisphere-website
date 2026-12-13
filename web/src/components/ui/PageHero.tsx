import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

// Header band for inner pages (Universities, Courses, Contact …).
export function PageHero({
  eyebrow,
  title,
  accent,
  text,
  crumb,
  children,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  text?: string;
  crumb: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-hero relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-24 -right-24 size-72 rounded-full bg-sea-400/20 blur-3xl" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-navy-200">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="text-gold-300">{crumb}</span>
        </nav>
        {eyebrow && <p className="mb-3 text-xs font-bold tracking-[0.22em] text-sea-300 uppercase">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-6xl">
          {title} {accent && <span className="text-gradient-gold">{accent}</span>}
        </h1>
        {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100/85 sm:text-lg">{text}</p>}
        {children}
      </div>
    </section>
  );
}
