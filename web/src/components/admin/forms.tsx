"use client";

import { Loader2, Save, Trash2 } from "lucide-react";
import { useActionState, type ReactNode } from "react";
import { saveExam, saveJob, saveUniversity, type FormState } from "@/lib/admin/actions";
import { streams } from "@/lib/data/streams";
import { jobCategories } from "@/lib/data/jobs";
import { statusMeta } from "@/lib/data/exams";
import { indianStates } from "@/lib/data/content";
import { logoFor } from "@/lib/data/logos";
import { cn } from "@/lib/utils";
import { LogoField } from "./LogoField";

// ───────────────────────── shared bits ─────────────────────────

function F({ label, hint, children, wide }: { label: string; hint?: string; children: ReactNode; wide?: boolean }) {
  return (
    <label className={cn("block", wide && "sm:col-span-2")}>
      <span className="mb-1.5 block text-sm font-semibold text-navy-900">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

function Toggle({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line px-3.5 py-2.5 text-sm font-semibold text-navy-800 has-checked:border-sea-400 has-checked:bg-sea-50">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-4 accent-sea-600" /> {label}
    </label>
  );
}

function Shell({
  action,
  state,
  pending,
  id,
  children,
  onDelete,
}: {
  action: (f: FormData) => void;
  state: FormState;
  pending: boolean;
  id?: string;
  children: ReactNode;
  onDelete?: () => void;
}) {
  return (
    <form action={action} className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-7">
      {id && <input type="hidden" name="id" value={id} />}
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
      {state?.error && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{state.error}</p>}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        {onDelete ? (
          <button
            type="button"
            onClick={() => confirm("Delete this permanently?") && onDelete()}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-rose-200 px-4 text-sm font-semibold text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="size-4" /> Delete
          </button>
        ) : (
          <span />
        )}
        <button type="submit" disabled={pending} className="inline-flex h-11 items-center gap-2 rounded-full bg-navy-800 px-6 font-semibold text-white hover:bg-navy-700 disabled:opacity-60">
          {pending ? <Loader2 className="size-4.5 animate-spin" /> : <Save className="size-4.5" />} Save
        </button>
      </div>
    </form>
  );
}

// ───────────────────────── universities ─────────────────────────

export type UniversityRow = {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  city: string;
  state: string;
  type: string;
  established: number | null;
  streams: string[];
  programs: string[];
  exams: string[];
  fee_amount: string | null;
  fee_basis: string | null;
  highlights: string[];
  about: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
  logo_url?: string | null;
};

const uniTypes = ["Private", "Deemed", "Central", "State", "Government Institute", "Autonomous Institute"];

export function UniversityForm({ row, onDelete }: { row?: UniversityRow; onDelete?: () => void }) {
  const [state, action, pending] = useActionState(saveUniversity, undefined);
  return (
    <Shell action={action} state={state} pending={pending} id={row?.id} onDelete={onDelete}>
      <F label="Full name *" wide>
        <input name="name" required defaultValue={row?.name} className="field" placeholder="e.g. Amity University, Noida" />
      </F>
      <F label="Short name *" hint="Shown on cards and the crest, e.g. 'Amity Noida'">
        <input name="short_name" required defaultValue={row?.short_name} className="field" />
      </F>
      <LogoField current={row && logoFor(row.slug, row.logo_url)} />
      <F label="URL slug" hint="Leave empty to generate from the short name">
        <input name="slug" defaultValue={row?.slug} className="field" placeholder="amity-university-noida" />
      </F>
      <F label="City *">
        <input name="city" required defaultValue={row?.city} className="field" />
      </F>
      <F label="State *">
        <select name="state" required defaultValue={row?.state ?? ""} className="field">
          <option value="">Select state</option>
          {indianStates.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </F>
      <F label="Institution type">
        <select name="type" defaultValue={row?.type ?? "Private"} className="field">
          {uniTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </F>
      <F label="Established (year)">
        <input name="established" type="number" min={1800} max={2100} defaultValue={row?.established ?? ""} className="field" />
      </F>
      <fieldset className="sm:col-span-2">
        <legend className="mb-1.5 text-sm font-semibold text-navy-900">Streams *</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {streams.map((s) => (
            <label key={s.id} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm has-checked:border-sea-400 has-checked:bg-sea-50">
              <input type="checkbox" name="streams" value={s.id} defaultChecked={row?.streams.includes(s.id)} className="accent-sea-600" />
              {s.name}
            </label>
          ))}
        </div>
      </fieldset>
      <F label="Programmes" hint="Comma-separated, e.g. B.Tech, MBA, BBA" wide>
        <input name="programs" defaultValue={row?.programs.join(", ")} className="field" />
      </F>
      <F label="Entrance exams accepted" hint="Comma-separated, e.g. JEE Main, CUET UG" wide>
        <input name="exams" defaultValue={row?.exams.join(", ")} className="field" />
      </F>
      <F label="Fee range" hint="e.g. ₹2.5 – 4 L">
        <input name="fee_amount" defaultValue={row?.fee_amount ?? ""} className="field" />
      </F>
      <F label="Fee basis" hint="e.g. per year (B.Tech)">
        <input name="fee_basis" defaultValue={row?.fee_basis ?? ""} className="field" />
      </F>
      <F label="About" wide>
        <textarea name="about" defaultValue={row?.about} className="field min-h-24" />
      </F>
      <F label="Highlights" hint="One per line" wide>
        <textarea name="highlights" defaultValue={row?.highlights.join("\n")} className="field min-h-24" />
      </F>
      <F label="Sort order" hint="Lower numbers show first">
        <input name="sort_order" type="number" defaultValue={row?.sort_order ?? 100} className="field" />
      </F>
      <div className="flex flex-wrap items-end gap-2">
        <Toggle name="published" label="Published" defaultChecked={row?.published ?? true} />
        <Toggle name="featured" label="Featured on home" defaultChecked={row?.featured} />
      </div>
    </Shell>
  );
}

// ───────────────────────── jobs ─────────────────────────

export type JobRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  kind: string;
  employer: string | null;
  location: string;
  mode: string;
  experience: string;
  skills: string[];
  summary: string;
  published: boolean;
  sort_order: number;
};

export function JobForm({ row, onDelete }: { row?: JobRow; onDelete?: () => void }) {
  const [state, action, pending] = useActionState(saveJob, undefined);
  return (
    <Shell action={action} state={state} pending={pending} id={row?.id} onDelete={onDelete}>
      <F label="Job title *" wide>
        <input name="title" required defaultValue={row?.title} className="field" />
      </F>
      <F label="Category">
        <select name="category" defaultValue={row?.category ?? "hr"} className="field">
          {jobCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </F>
      <F label="Type">
        <select name="kind" defaultValue={row?.kind ?? "Job"} className="field">
          <option>Job</option>
          <option>Internship</option>
        </select>
      </F>
      <F label="Employer" hint="Optional — shown on the listing">
        <input name="employer" defaultValue={row?.employer ?? ""} className="field" />
      </F>
      <F label="Location">
        <input name="location" defaultValue={row?.location ?? "Patna"} className="field" />
      </F>
      <F label="Work mode">
        <select name="mode" defaultValue={row?.mode ?? "On-site"} className="field">
          <option>On-site</option>
          <option>Hybrid</option>
          <option>Remote</option>
        </select>
      </F>
      <F label="Experience">
        <input name="experience" defaultValue={row?.experience ?? "Freshers"} className="field" />
      </F>
      <F label="Skills" hint="Comma-separated" wide>
        <input name="skills" defaultValue={row?.skills.join(", ")} className="field" />
      </F>
      <F label="Summary" wide>
        <textarea name="summary" defaultValue={row?.summary} className="field min-h-24" />
      </F>
      <F label="URL slug" hint="Leave empty to generate from the title">
        <input name="slug" defaultValue={row?.slug} className="field" />
      </F>
      <F label="Sort order">
        <input name="sort_order" type="number" defaultValue={row?.sort_order ?? 100} className="field" />
      </F>
      <Toggle name="published" label="Published" defaultChecked={row?.published ?? true} />
    </Shell>
  );
}

// ───────────────────────── exams ─────────────────────────

export type ExamRow = {
  id: string;
  slug: string;
  name: string;
  full_name: string;
  stream: string;
  level: string;
  conducted_by: string | null;
  deadline: string | null;
  deadline_note: string | null;
  exam_dates: string | null;
  status: string;
  website: string | null;
  notes: string | null;
  published: boolean;
  sort_order: number;
};

export function ExamForm({ row, onDelete }: { row?: ExamRow; onDelete?: () => void }) {
  const [state, action, pending] = useActionState(saveExam, undefined);
  return (
    <Shell action={action} state={state} pending={pending} id={row?.id} onDelete={onDelete}>
      <F label="Exam name *">
        <input name="name" required defaultValue={row?.name} className="field" placeholder="e.g. CUET UG" />
      </F>
      <F label="Full name">
        <input name="full_name" defaultValue={row?.full_name} className="field" />
      </F>
      <F label="Stream">
        <select name="stream" defaultValue={row?.stream ?? "engineering"} className="field">
          {streams.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </F>
      <F label="Level">
        <select name="level" defaultValue={row?.level ?? "UG"} className="field">
          <option>UG</option>
          <option>PG</option>
          <option>PhD</option>
        </select>
      </F>
      <F label="Conducted by">
        <input name="conducted_by" defaultValue={row?.conducted_by ?? ""} className="field" />
      </F>
      <F label="Status">
        <select name="status" defaultValue={row?.status ?? "upcoming"} className="field">
          {Object.entries(statusMeta).map(([k, m]) => (
            <option key={k} value={k}>
              {m.label}
            </option>
          ))}
        </select>
      </F>
      <F label="Registration deadline" hint="Exact date, if announced">
        <input name="deadline" type="date" defaultValue={row?.deadline ?? ""} className="field" />
      </F>
      <F label="Registration text" hint="Shown on the site, e.g. 'Register by 21 Dec 2026'">
        <input name="deadline_note" defaultValue={row?.deadline_note ?? ""} className="field" />
      </F>
      <F label="Exam date(s)" hint="e.g. 11 Feb 2027" wide>
        <input name="exam_dates" defaultValue={row?.exam_dates ?? ""} className="field" />
      </F>
      <F label="Official website" wide>
        <input name="website" type="url" defaultValue={row?.website ?? ""} className="field" placeholder="https://" />
      </F>
      <F label="Notes" wide>
        <textarea name="notes" defaultValue={row?.notes ?? ""} className="field min-h-20" />
      </F>
      <F label="URL slug" hint="Leave empty to generate from the name">
        <input name="slug" defaultValue={row?.slug} className="field" />
      </F>
      <F label="Sort order">
        <input name="sort_order" type="number" defaultValue={row?.sort_order ?? 100} className="field" />
      </F>
      <Toggle name="published" label="Published" defaultChecked={row?.published ?? true} />
    </Shell>
  );
}
