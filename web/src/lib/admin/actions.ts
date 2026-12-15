"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { z } from "zod";
import { adminDb, authClient } from "@/lib/supabase/clients";
import { isAdminEmail, requireAdmin } from "@/lib/supabase/admin-auth";
import { tags } from "@/lib/db/content";

export type FormState = { error?: string; ok?: boolean } | undefined;

// ───────────────────────── auth ─────────────────────────

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };
  // Show the address that was actually submitted: browser autofill on another device is the usual culprit.
  if (!isAdminEmail(email)) return { error: `"${email}" is not on the admin list. Check the email for typos or a different saved (autofilled) address.` };

  const supabase = await authClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    console.warn("[admin] sign-in failed", error.code ?? error.status, error.message);
    if (error.code === "invalid_credentials") return { error: "Wrong password for this email. Passwords are case-sensitive — or use “Forgot password?”." };
    if (error.status === 429 || error.code === "over_request_rate_limit") return { error: "Too many sign-in attempts. Wait 5 minutes and try again." };
    if (error.code === "email_not_confirmed") return { error: "This admin email isn't confirmed in Supabase yet." };
    return { error: "Couldn't sign in right now. Check your internet connection and try again." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await authClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ───────────────────────── leads ─────────────────────────

const leadStatuses = ["new", "contacted", "in-progress", "converted", "closed"] as const;

export async function updateLead(id: string, patch: { status?: string; notes?: string }) {
  await requireAdmin();
  const values = z
    .object({ status: z.enum(leadStatuses).optional(), notes: z.string().max(4000).optional() })
    .parse(patch);
  const { error } = await adminDb().from("leads").update(values).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteLead(id: string) {
  await requireAdmin();
  const db = adminDb();
  const { data } = await db.from("leads").select("cv_path").eq("id", id).single();
  if (data?.cv_path) await db.storage.from("cvs").remove([data.cv_path]);
  await db.from("leads").delete().eq("id", id);
  redirect("/admin/leads");
}

// ───────────────────────── content helpers ─────────────────────────

const list = (v: FormDataEntryValue | null, sep: RegExp = /[,\n]/) =>
  String(v ?? "")
    .split(sep)
    .map((s) => s.trim())
    .filter(Boolean);
const text = (v: FormDataEntryValue | null) => {
  const s = String(v ?? "").trim();
  return s ? s : null;
};
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

async function save(table: "universities" | "jobs" | "exams", id: string | null, row: Record<string, unknown>) {
  const db = adminDb();
  const { error } = id ? await db.from(table).update(row).eq("id", id) : await db.from(table).insert(row);
  if (error) return error.code === "23505" ? "That URL slug is already used — choose another." : error.message;
  updateTag(tags[table]);
  return null;
}

async function remove(table: "universities" | "jobs" | "exams", id: string) {
  await requireAdmin();
  await adminDb().from(table).delete().eq("id", id);
  updateTag(tags[table]);
  redirect(`/admin/${table}`);
}

// Logo uploads. SVG is refused because it can carry scripts; the type is read from the file's bytes.
const LOGO_MAX_BYTES = 2 * 1024 * 1024;

function imageType(b: Buffer) {
  if (b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return { ext: "png", mime: "image/png" };
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return { ext: "jpg", mime: "image/jpeg" };
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  return null;
}

async function uploadLogo(file: File, slug: string): Promise<{ url: string; path: string } | { error: string }> {
  if (file.size > LOGO_MAX_BYTES) return { error: "Logo must be 2 MB or smaller." };
  const bytes = Buffer.from(await file.arrayBuffer());
  const type = imageType(bytes);
  if (!type) return { error: "Logo must be a PNG, JPG or WebP image." };
  const bucket = adminDb().storage.from("logos");
  const path = `${slug}-${Date.now()}.${type.ext}`;
  const { error } = await bucket.upload(path, bytes, { contentType: type.mime, cacheControl: "31536000" });
  if (error) {
    console.error("[admin] logo upload failed", error.message);
    return { error: "Couldn't upload the logo. Make sure migration 0003_logos.sql has been run in Supabase." };
  }
  return { url: bucket.getPublicUrl(path).data.publicUrl, path };
}

async function removeStoredLogo(url?: string | null) {
  const path = url?.split("/storage/v1/object/public/logos/")[1];
  if (path) await adminDb().storage.from("logos").remove([decodeURIComponent(path)]);
}

// ───────────────────────── universities ─────────────────────────

export async function saveUniversity(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const id = text(form.get("id"));
  const name = text(form.get("name"));
  const shortName = text(form.get("short_name"));
  const city = text(form.get("city"));
  const state = text(form.get("state"));
  if (!name || !shortName || !city || !state) return { error: "Name, short name, city and state are required." };
  const streams = form.getAll("streams").map(String);
  if (!streams.length) return { error: "Pick at least one stream." };

  const slug = slugify(text(form.get("slug")) ?? shortName);
  const file = form.get("logo");
  const hasUpload = file instanceof File && file.size > 0;
  // Only touch logo_url when the admin changed it, so saving other fields never depends on it.
  let logo: { logo_url?: string } = form.get("remove_logo") === "on" ? { logo_url: "" } : {};
  let uploadedPath: string | undefined;
  if (hasUpload) {
    const result = await uploadLogo(file, slug);
    if ("error" in result) return result;
    logo = { logo_url: result.url };
    uploadedPath = result.path;
  }
  let previous: string | null | undefined;
  if (id && "logo_url" in logo) previous = (await adminDb().from("universities").select("logo_url").eq("id", id).maybeSingle()).data?.logo_url;

  const err = await save("universities", id, {
    ...logo,
    slug,
    name,
    short_name: shortName,
    city,
    state,
    type: text(form.get("type")) ?? "Private",
    established: Number(form.get("established")) || null,
    streams,
    programs: list(form.get("programs")),
    exams: list(form.get("exams")),
    fee_amount: text(form.get("fee_amount")),
    fee_basis: text(form.get("fee_basis")),
    highlights: list(form.get("highlights"), /\n/),
    about: text(form.get("about")) ?? "",
    featured: form.get("featured") === "on",
    published: form.get("published") === "on",
    sort_order: Number(form.get("sort_order")) || 100,
  });
  if (err) {
    if (uploadedPath) await adminDb().storage.from("logos").remove([uploadedPath]);
    return { error: err };
  }
  if ("logo_url" in logo) await removeStoredLogo(previous);
  redirect("/admin/universities");
}

export async function deleteUniversity(id: string) {
  await remove("universities", id);
}

// ───────────────────────── jobs ─────────────────────────

export async function saveJob(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const id = text(form.get("id"));
  const title = text(form.get("title"));
  if (!title) return { error: "Job title is required." };

  const err = await save("jobs", id, {
    slug: slugify(text(form.get("slug")) ?? title),
    title,
    category: text(form.get("category")) ?? "operations",
    kind: form.get("kind") === "Internship" ? "Internship" : "Job",
    employer: text(form.get("employer")),
    location: text(form.get("location")) ?? "Patna",
    mode: text(form.get("mode")) ?? "On-site",
    experience: text(form.get("experience")) ?? "Freshers",
    skills: list(form.get("skills")),
    summary: text(form.get("summary")) ?? "",
    published: form.get("published") === "on",
    sort_order: Number(form.get("sort_order")) || 100,
  });
  if (err) return { error: err };
  redirect("/admin/jobs");
}

export async function deleteJob(id: string) {
  await remove("jobs", id);
}

// ───────────────────────── exams ─────────────────────────

export async function saveExam(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const id = text(form.get("id"));
  const name = text(form.get("name"));
  if (!name) return { error: "Exam name is required." };

  const err = await save("exams", id, {
    slug: slugify(text(form.get("slug")) ?? name),
    name,
    full_name: text(form.get("full_name")) ?? "",
    stream: text(form.get("stream")) ?? "engineering",
    level: text(form.get("level")) ?? "UG",
    conducted_by: text(form.get("conducted_by")),
    deadline: text(form.get("deadline")),
    deadline_note: text(form.get("deadline_note")),
    exam_dates: text(form.get("exam_dates")),
    status: text(form.get("status")) ?? "upcoming",
    website: text(form.get("website")),
    notes: text(form.get("notes")),
    published: form.get("published") === "on",
    sort_order: Number(form.get("sort_order")) || 100,
  });
  if (err) return { error: err };
  redirect("/admin/exams");
}

export async function deleteExam(id: string) {
  await remove("exams", id);
}
