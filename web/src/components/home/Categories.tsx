import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { streams, toneClasses } from "@/lib/data/streams";
import type { University } from "@/lib/data/universities";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";

export function Categories({ universities }: { universities: University[] }) {
  return (
    <Section className="pt-20 sm:pt-24">
      <SectionHeading
        eyebrow="Browse by field of interest"
        title="Explore Top"
        accent="Categories"
        action={
          <Link href="/courses" className="flex items-center gap-1.5 text-sm font-bold tracking-wider text-navy-700 uppercase hover:text-sea-700">
            View all programs <ArrowRight className="size-4" />
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {streams.map((s, i) => {
          const count = universities.filter((u) => u.streams.includes(s.id)).length;
          const tone = toneClasses[s.tone];
          return (
            <Reveal key={s.id} delay={(i % 4) * 0.05}>
              <Link
                href={`/universities?stream=${s.id}`}
                className="group relative flex h-full flex-col items-center rounded-3xl border border-line bg-white p-5 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lift sm:p-6"
              >
                <ArrowUpRight className="absolute top-4 right-4 size-4 text-navy-300 opacity-0 transition group-hover:opacity-100" />
                <span className={cn("grid size-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110", tone.icon)}>
                  <Icon name={s.icon} className="size-6.5" />
                </span>
                <h3 className="mt-4 font-sans text-[0.95rem] leading-snug font-bold text-navy-950 group-hover:text-navy-700 sm:text-base">{s.name}</h3>
                <p className="mt-1 text-xs text-muted">{s.short}</p>
                <p className="mt-3 text-[0.68rem] font-bold tracking-[0.16em] text-sea-700 uppercase">{count} institutions</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
