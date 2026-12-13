"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Clock, FileCheck2, GraduationCap, Search, SearchX, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { courses, levelLabels, type CourseLevel } from "@/lib/data/courses";
import { streamById, streams, toneClasses } from "@/lib/data/streams";
import type { University } from "@/lib/data/universities";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { useEnquiry } from "@/components/forms/EnquiryProvider";

const levels: ("" | CourseLevel)[] = ["", "UG", "PG", "Professional"];

export function CourseExplorer({ universities }: { universities: University[] }) {
  const params = useSearchParams();
  const openEnquiry = useEnquiry();
  const [level, setLevel] = useState<"" | CourseLevel>(() => (levels.includes(params.get("level") as CourseLevel) ? (params.get("level") as CourseLevel) : ""));
  const [stream, setStream] = useState(params.get("stream") ?? "");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return courses.filter(
      (c) =>
        (!level || c.level === level) &&
        (!stream || c.stream === stream) &&
        (!term || [c.name, c.full, c.about, ...c.careers].some((v) => v.toLowerCase().includes(term))),
    );
  }, [level, stream, q]);

  const usedStreams = streams.filter((s) => courses.some((c) => c.stream === s.id));

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl border border-line bg-white p-5 shadow-card">
          <p className="mb-3 text-xs font-bold tracking-[0.16em] text-navy-500 uppercase">Categories</p>
          <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 lg:flex-col">
            {[{ id: "", name: "All Categories", icon: "Layers" }, ...usedStreams].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStream(s.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition",
                  stream === s.id ? "bg-navy-800 font-semibold text-white" : "text-navy-700 hover:bg-canvas",
                )}
              >
                <Icon name={s.icon} className="size-4 shrink-0" />
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Search courses</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-navy-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search for courses or careers…" className="field h-12 rounded-2xl pl-12 shadow-card" />
          </label>
          <div className="no-scrollbar flex overflow-x-auto rounded-2xl border border-line bg-white p-1 shadow-card">
            {levels.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLevel(l)}
                className={cn("shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition", level === l ? "bg-navy-800 text-white" : "text-navy-700 hover:bg-canvas")}
              >
                {l === "" ? "All" : l === "Professional" ? "Professional" : l}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-5 text-sm text-muted">
          Showing <strong className="text-navy-950">{list.length}</strong> course{list.length === 1 ? "" : "s"}
          {level && <> in {levelLabels[level]}</>}
        </p>

        {list.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-navy-200 bg-white px-6 py-14 text-center">
            <SearchX className="size-10 text-navy-300" />
            <h3 className="mt-4 text-xl font-bold text-navy-950">No courses found</h3>
            <p className="mt-2 text-muted">Try a different search, or ask our counsellor.</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {list.map((c) => {
              const s = streamById(c.stream)!;
              const tone = toneClasses[s.tone];
              const colleges = universities.filter((u) => u.programs.some((p) => c.match.includes(p))).length;
              return (
                <article id={c.slug} key={c.slug} className="flex scroll-mt-28 flex-col rounded-3xl border border-line bg-white p-6 shadow-card transition hover:border-navy-200 hover:shadow-lift">
                  <div className="flex items-center justify-between gap-3">
                    <span className={cn("rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase", tone.chip)}>{c.level === "Professional" ? "Professional" : c.level}</span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                      <Clock className="size-3.5" /> {c.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold text-navy-950">{c.name}</h3>
                  <p className="text-sm font-semibold text-navy-500">{c.full}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.about}</p>

                  <dl className="mt-4 space-y-2.5 rounded-2xl bg-canvas p-4 text-sm">
                    <div className="flex gap-2.5">
                      <dt className="shrink-0">
                        <GraduationCap className="size-4.5 text-sea-600" />
                        <span className="sr-only">Eligibility</span>
                      </dt>
                      <dd className="text-navy-800">{c.eligibility}</dd>
                    </div>
                    <div className="flex gap-2.5">
                      <dt className="shrink-0">
                        <FileCheck2 className="size-4.5 text-sea-600" />
                        <span className="sr-only">Entrance exams</span>
                      </dt>
                      <dd className="text-navy-800">{c.exams.join(" · ")}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.careers.map((k) => (
                      <span key={k} className="rounded-lg border border-line px-2 py-1 text-xs font-medium text-navy-700">
                        {k}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
                    {colleges > 0 ? (
                      <Link
                        href={`/universities?course=${c.slug}`}
                        className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-navy-200 text-sm font-semibold text-navy-800 hover:border-navy-400 hover:bg-navy-50"
                      >
                        {colleges} colleges <ArrowUpRight className="size-4" />
                      </Link>
                    ) : (
                      <Link
                        href="/universities"
                        className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-navy-200 text-sm font-semibold text-navy-800 hover:border-navy-400 hover:bg-navy-50"
                      >
                        Browse colleges
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => openEnquiry({ course: c.name })}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-gold-300 to-gold-400 text-sm font-bold text-navy-950 shadow-gold hover:brightness-105"
                    >
                      <Send className="size-3.5" /> Enquire
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
