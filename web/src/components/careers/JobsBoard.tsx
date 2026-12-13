"use client";

import { Briefcase, Clock, GraduationCap, MapPin, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import { jobCategories, type Job } from "@/lib/data/jobs";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { CareerForm } from "@/components/forms/CareerForm";

export function JobsBoard({ jobs }: { jobs: Job[] }) {
  const [category, setCategory] = useState("");
  const [kind, setKind] = useState<"" | Job["kind"]>("");
  const [q, setQ] = useState("");
  const [applying, setApplying] = useState<Job | null>(null);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return jobs.filter(
      (j) =>
        (!category || j.category === category) &&
        (!kind || j.kind === kind) &&
        (!term || [j.title, j.summary, ...j.skills].some((v) => v.toLowerCase().includes(term))),
    );
  }, [jobs, category, kind, q]);

  return (
    <>
      {/* Category tiles — mirrors the poster */}
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-9">
        {jobCategories.map((c) => {
          const active = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(active ? "" : c.id)}
              aria-pressed={active}
              className={cn(
                "flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition sm:p-4",
                active ? "border-navy-800 bg-navy-800 text-white shadow-lift" : "border-line bg-white text-navy-900 shadow-card hover:-translate-y-0.5 hover:border-navy-200",
              )}
            >
              <span className={cn("grid size-10 place-items-center rounded-xl", active ? "bg-white/10 text-gold-300" : "bg-gold-50 text-gold-600")}>
                <Icon name={c.icon} className="size-5" />
              </span>
              <span className="text-[0.72rem] leading-tight font-bold sm:text-xs">{c.name}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search openings</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-navy-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search by role or skill…" className="field h-12 rounded-2xl pl-12" />
        </label>
        <div className="flex rounded-2xl border border-line bg-white p-1">
          {(["", "Job", "Internship"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={cn("flex-1 rounded-xl px-4 py-2 text-sm font-semibold transition sm:flex-none", kind === k ? "bg-navy-800 text-white" : "text-navy-700 hover:bg-canvas")}
            >
              {k ? `${k}s` : "All"}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-muted">
        <strong className="text-navy-950">{list.length}</strong> opening{list.length === 1 ? "" : "s"} found
      </p>

      {list.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-navy-200 bg-white px-6 py-14 text-center">
          <SearchX className="size-10 text-navy-300" />
          <h3 className="mt-4 text-xl font-bold text-navy-950">No openings match right now</h3>
          <p className="mt-2 max-w-md text-muted">Share your CV anyway — we&apos;ll reach out when a matching opportunity comes up.</p>
          <a href="#apply" className="mt-5 font-bold text-sea-700 hover:underline">
            Share your CV ↓
          </a>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {list.map((j) => {
            const cat = jobCategories.find((c) => c.id === j.category)!;
            return (
              <article key={j.id} className="group flex flex-col rounded-3xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-navy-200 hover:shadow-lift">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-50 text-navy-700">
                    <Icon name={cat.icon} className="size-6" />
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-bold",
                      j.kind === "Internship" ? "bg-sea-50 text-sea-700" : "bg-gold-50 text-gold-700",
                    )}
                  >
                    {j.kind}
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-lg font-bold text-navy-950">{j.title}</h3>
                <p className="mt-0.5 text-xs font-semibold tracking-wide text-sea-700 uppercase">{cat.name}</p>
                {j.employer && <p className="mt-1 text-sm font-semibold text-navy-700">{j.employer}</p>}
                <p className="mt-3 text-sm leading-relaxed text-muted">{j.summary}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-navy-700">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="size-4 text-navy-400" /> {j.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="size-4 text-navy-400" /> {j.mode}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="size-4 text-navy-400" /> {j.experience}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {j.skills.map((s) => (
                    <span key={s} className="rounded-lg bg-canvas px-2 py-1 text-xs font-semibold text-navy-700">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <Clock className="size-3.5" /> Freshers & students welcome
                  </span>
                  <Button variant="navy" size="sm" onClick={() => setApplying(j)}>
                    Apply now
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        open={!!applying}
        onClose={() => setApplying(null)}
        label={applying ? `Apply for ${applying.title}` : "Apply"}
        header={
          applying && (
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-gold-300 uppercase">
                {applying.kind} · {applying.location}
              </p>
              <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">Apply for {applying.title}</h2>
              <p className="mt-1 text-sm text-navy-100/80">Share your details and CV — we&apos;ll get back to you.</p>
            </div>
          )
        }
      >
        {applying && <CareerForm key={applying.id} jobTitles={jobs.map((j) => j.title)} role={applying.title} kind={applying.kind} onDone={() => setApplying(null)} />}
      </Modal>
    </>
  );
}
