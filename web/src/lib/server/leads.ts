import "server-only";
import { randomUUID } from "node:crypto";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import type { LeadType } from "@/lib/validation";

type LeadInput = {
  type: LeadType;
  data: Record<string, unknown>;
  page?: string;
  cv?: { filename: string; content: Buffer; contentType: string };
};

// The one-line summary shown in the admin table for each form type.
function interestOf(type: LeadType, d: Record<string, unknown>) {
  const pick = (k: string) => (typeof d[k] === "string" ? (d[k] as string) : undefined);
  switch (type) {
    case "enquiry":
    case "registration":
      return pick("course");
    case "partner":
      return pick("institution");
    case "contact":
      return pick("subject");
    case "career":
      return pick("role");
  }
}

/** Stores the lead (and CV) in Supabase. Returns the row id, or null when the DB isn't configured. */
export async function saveLead({ type, data, page, cv }: LeadInput): Promise<string | null> {
  if (!hasSupabaseAdmin) return null;
  const db = adminDb();

  let cvPath: string | null = null;
  if (cv) {
    const now = new Date();
    cvPath = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${randomUUID()}-${cv.filename}`;
    const { error } = await db.storage.from("cvs").upload(cvPath, cv.content, { contentType: cv.contentType || "application/octet-stream" });
    if (error) {
      console.error("[leads] CV upload failed", error.message);
      cvPath = null;
    }
  }

  const { data: row, error } = await db
    .from("leads")
    .insert({
      type,
      name: String(data.name ?? ""),
      phone: String(data.phone ?? ""),
      email: (data.email as string) || null,
      interest: interestOf(type, data) ?? null,
      university: (data.university as string) || null,
      data,
      page: page || null,
      cv_path: cvPath,
    })
    .select("id")
    .single();
  if (error) throw new Error(`lead insert: ${error.message}`);
  return row.id as string;
}

export async function markEmailed(id: string) {
  await adminDb().from("leads").update({ emailed: true }).eq("id", id);
}
