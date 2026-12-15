"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, IndianRupee, MapPin, Send } from "lucide-react";
import type { University } from "@/lib/data/universities";
import { toneClasses } from "@/lib/data/streams";
import { cn } from "@/lib/utils";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import { UniversityLogo } from "./UniversityLogo";

// Brand-palette banners, picked per university so neighbouring cards differ.
const banners = [
  "from-navy-800 via-navy-700 to-navy-500",
  "from-navy-800 via-sea-700 to-sea-500",
  "from-sea-800 via-sea-700 to-sea-500",
  "from-navy-900 via-navy-700 to-sea-600",
  "from-gold-600 via-gold-500 to-gold-300",
  "from-indigo-800 via-navy-700 to-navy-500",
];
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function UniversityCard({ uni }: { uni: University }) {
  const openEnquiry = useEnquiry();
  const tone = toneClasses.navy;
  const banner = banners[hash(uni.slug) % banners.length];
  const enquire = () =>
    openEnquiry({ university: { name: uni.name, shortName: uni.shortName, city: uni.city, state: uni.state, logo: uni.logo } });

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-200 hover:shadow-lift">
      {/* Banner */}
      <div className={cn("relative h-28 overflow-hidden bg-gradient-to-br", banner)}>
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-6 -bottom-10 size-36 rounded-full bg-white/10" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="rounded-full bg-white/20 px-2.5 py-1 text-[0.68rem] font-bold tracking-wide text-white backdrop-blur">{uni.type}</span>
        </div>
        {uni.established && (
          <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-navy-950/25 px-2.5 py-1 text-[0.68rem] font-semibold text-white backdrop-blur">
            <CalendarDays className="size-3" /> Est. {uni.established}
          </span>
        )}

        {/* Hover reveal: quick facts + CTA (desktop). On touch screens the buttons below do the job. */}
        <div className="absolute inset-0 hidden translate-y-full flex-col justify-center bg-navy-950/92 px-5 text-white transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 md:flex">
          <p className="text-[0.7rem] font-bold tracking-[0.16em] text-gold-300 uppercase">Entrance / Admission via</p>
          <p className="mt-1 line-clamp-2 text-sm font-semibold">{uni.exams.join(" · ")}</p>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col px-5 pb-5">
        <UniversityLogo name={uni.shortName} logo={uni.logo} className="-mt-8 size-16 text-lg" logoClassName="-mt-8 h-16 w-36" />
        <h3 className="mt-3 text-lg leading-snug font-bold text-navy-950">
          <Link href={`/universities/${uni.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {uni.name}
          </Link>
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-4 shrink-0 text-sea-600" /> {uni.city}, {uni.state}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {uni.programs.slice(0, 4).map((p) => (
            <span key={p} className={cn("rounded-lg px-2 py-1 text-xs font-semibold", tone.chip)}>
              {p}
            </span>
          ))}
          {uni.programs.length > 4 && (
            <span className="rounded-lg bg-canvas px-2 py-1 text-xs font-semibold text-muted">+{uni.programs.length - 4} more</span>
          )}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-canvas px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="text-[0.68rem] font-bold tracking-wider text-muted uppercase">Approx. fees</p>
              <p className="flex items-center truncate text-sm font-bold text-navy-900">
                {uni.fees ? (
                  <>
                    <IndianRupee className="-ml-0.5 size-3.5" />
                    {uni.fees.amount.replace("₹", "")}
                    <span className="ml-1 truncate font-medium text-muted">{uni.fees.basis.split(" (")[0]}</span>
                  </>
                ) : (
                  "Ask our counsellor"
                )}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href={`/universities/${uni.slug}`}
              className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-navy-200 text-sm font-semibold text-navy-800 transition hover:border-navy-400 hover:bg-navy-50"
            >
              Details <ArrowUpRight className="size-4" />
            </Link>
            <button
              type="button"
              onClick={enquire}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-gold-300 to-gold-400 text-sm font-bold text-navy-950 shadow-gold transition hover:brightness-105"
            >
              <Send className="size-3.5" /> Enquire
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
