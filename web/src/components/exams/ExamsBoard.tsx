"use client";

import { CalendarClock, CalendarDays, ExternalLink, Search, SearchX, Send } from "lucide-react";
import { useState } from "react";
import { statusMeta, type Exam } from "@/lib/data/exams";
import { streamById, streams } from "@/lib/data/streams";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { useEnquiry } from "@/components/forms/EnquiryProvider";

const statusOrder = { open: 0, "closing-soon": 1, upcoming: 2, tba: 3, closed: 4 } as const;

export function ExamsBoard({ exams }: { exams: Exam[] }) {
  const openEnquiry = useEnquiry();
  const [stream, setStream] = useState("");
  const [q, setQ] = useState("");

  const usedStreams = streams.filter((s) => exams.some((e) => e.stream === s.id));
  const term = q.trim().toLowerCase();
  const list = exams
      .filter((e) => (!stream || e.stream === stream) && (!term || `${e.name} ${e.fullName} ${e.conductedBy ?? ""}`.toLowerCase().includes(term)))
      .sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);

  return (
    <>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="no-scrollbar -mx-4 flex flex-1 gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
          {[{ id: "", name: "All Exams", icon: "Layers" }, ...usedStreams].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStream(s.id)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
                stream === s.id ? "bg-navy-800 text-white shadow-card" : "bg-white text-navy-700 ring-1 ring-line hover:ring-navy-200",
              )}
            >
              <Icon name={s.icon} className="size-4" />
              {s.id ? s.name.split(" &")[0] : s.name}
            </button>
          ))}
        </div>
        <label className="relative lg:w-72">
          <span className="sr-only">Search exams</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-navy-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search exams…" className="field h-11 rounded-full pl-11" />
        </label>
      </div>

      {list.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-navy-200 bg-white px-6 py-14 text-center">
          <SearchX className="size-10 text-navy-300" />
          <h3 className="mt-4 text-xl font-bold text-navy-950">No exams found</h3>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {list.map((e) => {
            const s = streamById(e.stream);
            const meta = statusMeta[e.status];
            return (
              <article
                key={e.slug}
                className="grid gap-5 rounded-3xl border border-line bg-white p-5 shadow-card transition hover:border-navy-200 hover:shadow-lift sm:p-6 lg:grid-cols-[1.3fr_1.4fr_auto] lg:items-center"
              >
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-50 text-navy-700">
                    <Icon name={s?.icon ?? "FileText"} className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-sans text-xl font-extrabold text-navy-950">{e.name}</h3>
                      <span className="rounded-md bg-canvas px-1.5 py-0.5 text-[0.68rem] font-bold text-navy-600">{e.level}</span>
                    </div>
                    <p className="text-sm text-muted">{e.fullName}</p>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-sea-700 uppercase">
                      {s?.name}
                      {e.conductedBy && <span className="text-muted normal-case"> · {e.conductedBy}</span>}
                    </p>
                  </div>
                </div>

                <dl className="grid gap-3 rounded-2xl bg-canvas p-4 text-sm sm:grid-cols-2">
                  <div className="flex gap-2.5">
                    <CalendarClock className="mt-0.5 size-4.5 shrink-0 text-gold-600" />
                    <div>
                      <dt className="text-[0.68rem] font-bold tracking-wider text-muted uppercase">Registration</dt>
                      <dd className="font-semibold text-navy-900">{e.deadlineNote ?? "To be announced"}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <CalendarDays className="mt-0.5 size-4.5 shrink-0 text-sea-600" />
                    <div>
                      <dt className="text-[0.68rem] font-bold tracking-wider text-muted uppercase">Exam date</dt>
                      <dd className="font-semibold text-navy-900">{e.examDates ?? "To be announced"}</dd>
                    </div>
                  </div>
                  {e.notes && <p className="text-xs text-muted sm:col-span-2">{e.notes}</p>}
                </dl>

                <div className="flex flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
                  <span className={cn("rounded-full px-3 py-1 text-xs font-bold ring-1", meta.className)}>{meta.label}</span>
                  <div className="flex gap-2">
                    {e.website && (
                      <a
                        href={e.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-navy-200 px-4 text-sm font-semibold text-navy-800 hover:bg-navy-50"
                      >
                        Official site <ExternalLink className="size-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => openEnquiry({ course: `${e.name} guidance` })}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-b from-gold-300 to-gold-400 px-4 text-sm font-bold text-navy-950 shadow-gold hover:brightness-105"
                    >
                      <Send className="size-3.5" /> Get help
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
