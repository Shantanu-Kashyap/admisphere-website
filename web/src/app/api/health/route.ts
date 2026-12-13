import { NextResponse } from "next/server";
import { connection } from "next/server";
import { hasSupabase, publicDb } from "@/lib/supabase/clients";

// Pinged every few days by .github/workflows/keepalive.yml so the free
// Supabase project never pauses for inactivity. Always hits the database.
export async function GET() {
  await connection();
  if (!hasSupabase) return NextResponse.json({ ok: true, db: "not-configured" });
  const { error } = await publicDb().from("exams").select("slug").limit(1);
  return NextResponse.json({ ok: !error, db: error ? "error" : "ok" }, { status: error ? 503 : 200 });
}
