"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import type { University } from "@/lib/data/universities";
import { courseBySlug } from "@/lib/data/courses";
import { streamById, streams } from "@/lib/data/streams";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import { UniversityCard } from "./UniversityCard";

const PAGE = 12;
const keys = ["q", "stream", "state", "type", "course"] as const;
type Filters = Record<(typeof keys)[number], string>;

export function UniversityExplorer({ universities }: { universities: University[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const openEnquiry = useEnquiry();

  const [filters, setFilters] = useState<Filters>(() => Object.fromEntries(keys.map((k) => [k, params.get(k) ?? ""])) as Filters);
  const [shown, setShown] = useState(PAGE);
  const [panel, setPanel] = useState(false);
  const q = useDeferredValue(filters.q);

  const update = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    setShown(PAGE);
    const sp = new URLSearchParams();
    keys.forEach((k) => next[k] && sp.set(k, next[k]));
    router.replace(sp.size ? `${pathname}?${sp}` : pathname, { scroll: false });
  };
  const resetAll = () => update({ q: "", stream: "", state: "", type: "", course: "" });

  const course = filters.course ? courseBySlug(filters.course) : undefined;
  const uniStates = useMemo(() => [...new Set(universities.map((u) => u.state))].sort(), [universities]);
  const uniTypes = useMemo(() => [...new Set(universities.map((u) => u.type))].sort(), [universities]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return universities.filter((u) => {
      if (filters.stream && !u.streams.includes(filters.stream as never)) return false;
      if (filters.state && u.state !== filters.state) return false;
      if (filters.type && u.type !== filters.type) return false;
      if (course && !u.programs.some((p) => course.match.includes(p))) return false;
      if (!term) return true;
      return [u.name, u.shortName, u.city, u.state, ...u.programs, ...u.exams].some((v) => v.toLowerCase().includes(term));
    });
  }, [universities, q, filters.stream, filters.state, filters.type, course]);

  const active = keys.filter((k) => k !== "q" && filters[k]);
  const chipLabel = (k: (typeof keys)[number]) =>
    k === "stream" ? streamById(filters.stream)?.name : k === "course" ? course?.name : filters[k];

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <p className="mb-2.5 text-xs font-bold tracking-[0.16em] text-navy-500 uppercase">Stream</p>
        <div className="flex flex-col gap-1">
          {[{ id: "", name: "All Streams" }, ...streams].map((s) => (
            <label
              key={s.id}
              className={cn(
                "flex cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm transition",
                filters.stream === s.id ? "bg-navy-50 font-semibold text-navy-900" : "text-navy-700 hover:bg-canvas",
              )}
            >
              <input
                type="radio"
                name="stream"
                className="size-4 accent-navy-700"
                checked={filters.stream === s.id}
                onChange={() => update({ stream: s.id })}
              />
              {s.name}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2.5 text-xs font-bold tracking-[0.16em] text-navy-500 uppercase">State</p>
        <select className="field" value={filters.state} onChange={(e) => update({ state: e.target.value })}>
          <option value="">All States</option>
          {uniStates.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-2.5 text-xs font-bold tracking-[0.16em] text-navy-500 uppercase">Institution Type</p>
        <select className="field" value={filters.type} onChange={(e) => update({ type: e.target.value })}>
          <option value="">All Types</option>
          {uniTypes.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden min-w-0 lg:block">
        <div className="sticky top-24 rounded-3xl border border-line bg-white p-5 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <p className="flex items-center gap-2 font-bold text-navy-950">
              <SlidersHorizontal className="size-4.5 text-sea-600" /> Filters
            </p>
            {active.length > 0 && (
              <button type="button" onClick={resetAll} className="flex items-center gap-1 text-xs font-semibold text-sea-700 hover:underline">
                <RotateCcw className="size-3.5" /> Reset
              </button>
            )}
          </div>
          {filterPanel}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Search universities</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-navy-400" />
            <input
              type="search"
              value={filters.q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Search by university, city, course or exam…"
              className="field h-13 rounded-2xl pl-12 shadow-card"
            />
          </label>
          <Button variant="outline" className="h-13 rounded-2xl lg:hidden" onClick={() => setPanel(true)}>
            <SlidersHorizontal className="size-4.5" />
            <span className="hidden sm:inline">Filters</span>
            {active.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-navy-800 text-[0.65rem] text-white">{active.length}</span>}
          </Button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <p className="mr-2 text-sm text-muted">
            Showing <strong className="text-navy-950">{results.length}</strong> institution{results.length === 1 ? "" : "s"}
          </p>
          {active.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => update({ [k]: "" })}
              className="flex items-center gap-1.5 rounded-full bg-navy-800 py-1 pr-2 pl-3 text-xs font-semibold text-white hover:bg-navy-700"
            >
              {chipLabel(k)} <X className="size-3.5" />
            </button>
          ))}
        </div>

        {results.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-navy-200 bg-canvas px-6 py-16 text-center">
            <SearchX className="size-10 text-navy-300" />
            <h3 className="mt-4 text-xl font-bold text-navy-950">No institutions match these filters</h3>
            <p className="mt-2 max-w-md text-muted">
              Our counsellors know many more colleges than we list here. Tell us what you&apos;re looking for and we&apos;ll shortlist options for you.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={resetAll}>
                Clear filters
              </Button>
              <Button variant="gold" onClick={() => openEnquiry({ course: course?.name })}>
                Ask a counsellor
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.slice(0, shown).map((u) => (
                <UniversityCard key={u.slug} uni={u} />
              ))}
            </div>
            {shown < results.length && (
              <div className="mt-10 flex justify-center">
                <Button variant="outline" size="lg" onClick={() => setShown((s) => s + PAGE)}>
                  Load more ({results.length - shown} remaining)
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile filter sheet */}
      {panel && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" aria-label="Close filters" className="absolute inset-0 bg-navy-950/50" onClick={() => setPanel(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-8">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-lg font-bold text-navy-950">Filters</p>
              <button type="button" onClick={() => setPanel(false)} className="grid size-9 place-items-center rounded-full hover:bg-canvas" aria-label="Close">
                <X className="size-5" />
              </button>
            </div>
            {filterPanel}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={resetAll}>
                Reset
              </Button>
              <Button variant="navy" onClick={() => setPanel(false)}>
                Show {results.length} results
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
