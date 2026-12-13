import { NextResponse, type NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/clients";
import { getAdmin } from "@/lib/supabase/admin-auth";

const columns = ["created_at", "type", "status", "name", "phone", "email", "university", "interest", "city", "state", "course", "qualification", "budget", "message", "notes"];

const cell = (v: unknown) => {
  const s = v == null ? "" : Array.isArray(v) ? v.join("; ") : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

// CSV (opens in Excel) of the leads matching the current filters.
export async function GET(req: NextRequest) {
  if (!(await getAdmin())) return NextResponse.redirect(new URL("/admin/login", req.url));
  const sp = req.nextUrl.searchParams;
  let query = adminDb().from("leads").select("*").order("created_at", { ascending: false }).limit(5000);
  if (sp.get("type")) query = query.eq("type", sp.get("type")!);
  if (sp.get("status")) query = query.eq("status", sp.get("status")!);
  const { data, error } = await query;
  if (error) return new NextResponse(error.message, { status: 500 });

  const rows = data.map((l) => {
    const d = l.data as Record<string, unknown>;
    const created = new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    return columns.map((c) => cell(c === "created_at" ? created : (l[c] ?? d[c]))).join(",");
  });
  const csv = "﻿" + [columns.join(","), ...rows].join("\r\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="admisphere-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
