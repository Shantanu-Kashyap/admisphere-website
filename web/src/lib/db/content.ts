import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { hasSupabase, publicDb } from "@/lib/supabase/clients";
import { universities as seedUniversities, type University, type UniType } from "@/lib/data/universities";
import { jobs as seedJobs, type Job } from "@/lib/data/jobs";
import { exams as seedExams, type Exam } from "@/lib/data/exams";
import type { StreamId } from "@/lib/data/streams";
import { logoFor } from "@/lib/data/logos";

/*
 * Public content, cached and tagged. Admin edits call updateTag(...) so the
 * site reflects changes immediately. Without Supabase configured the bundled
 * seed data is served, so local development works with no setup.
 */

export const tags = { universities: "universities", jobs: "jobs", exams: "exams" } as const;

type UniRow = {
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
  logo_url?: string | null;
};

const uniColumns =
  "slug,name,short_name,city,state,type,established,streams,programs,exams,fee_amount,fee_basis,highlights,about,featured";
const seedWithLogos = () => seedUniversities.map((u) => ({ ...u, logo: logoFor(u.slug) }));

const toUniversity = (r: UniRow): University => ({
  slug: r.slug,
  name: r.name,
  shortName: r.short_name,
  city: r.city,
  state: r.state,
  type: r.type as UniType,
  established: r.established ?? undefined,
  streams: r.streams as StreamId[],
  programs: r.programs,
  exams: r.exams,
  fees: r.fee_amount ? { amount: r.fee_amount, basis: r.fee_basis ?? "" } : undefined,
  highlights: r.highlights,
  about: r.about,
  featured: r.featured,
  logo: logoFor(r.slug, r.logo_url),
});

export async function getUniversities(): Promise<University[]> {
  "use cache";
  cacheTag(tags.universities);
  if (!hasSupabase) return seedWithLogos();
  const load = (columns: string) => publicDb().from("universities").select(columns).order("sort_order").order("name");
  let { data, error } = await load(`${uniColumns},logo_url`);
  // 42703 = column missing: migration 0003 hasn't been run on this database yet.
  if (error?.code === "42703") ({ data, error } = await load(uniColumns));
  if (error) {
    console.error("[db] universities", error.message);
    cacheLife("minutes"); // retry soon instead of pinning the fallback for hours
    return seedWithLogos();
  }
  cacheLife("hours");
  return (data as unknown as UniRow[]).map(toUniversity);
}

export async function getUniversity(slug: string) {
  const list = await getUniversities();
  return list.find((u) => u.slug === slug);
}

export async function getJobs(): Promise<Job[]> {
  "use cache";
  cacheTag(tags.jobs);
  if (!hasSupabase) return seedJobs;
  const { data, error } = await publicDb()
    .from("jobs")
    .select("slug,title,category,kind,employer,location,mode,experience,skills,summary")
    .order("sort_order")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[db] jobs", error.message);
    cacheLife("minutes"); // retry soon instead of pinning the fallback for hours
    return seedJobs;
  }
  cacheLife("hours");
  return data.map((r) => ({
    id: r.slug,
    title: r.title,
    category: r.category,
    kind: r.kind,
    employer: r.employer ?? undefined,
    location: r.location,
    mode: r.mode,
    experience: r.experience,
    skills: r.skills,
    summary: r.summary,
  })) as Job[];
}

export async function getExams(): Promise<Exam[]> {
  "use cache";
  cacheTag(tags.exams);
  if (!hasSupabase) return seedExams;
  const { data, error } = await publicDb()
    .from("exams")
    .select("slug,name,full_name,stream,level,conducted_by,deadline,deadline_note,exam_dates,status,website,notes")
    .order("sort_order")
    .order("name");
  if (error) {
    console.error("[db] exams", error.message);
    cacheLife("minutes"); // retry soon instead of pinning the fallback for hours
    return seedExams;
  }
  cacheLife("hours");
  return data.map((r) => ({
    slug: r.slug,
    name: r.name,
    fullName: r.full_name,
    stream: r.stream,
    level: r.level,
    conductedBy: r.conducted_by ?? undefined,
    deadline: r.deadline ?? undefined,
    deadlineNote: r.deadline_note ?? undefined,
    examDates: r.exam_dates ?? undefined,
    status: r.status,
    website: r.website ?? undefined,
    notes: r.notes ?? undefined,
  })) as Exam[];
}
