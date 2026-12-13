import { NextResponse, type NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/clients";
import { getAdmin } from "@/lib/supabase/admin-auth";

// Redirects an admin to a 60-second signed URL for a lead's CV (the bucket is private).
export async function GET(req: NextRequest, { params }: RouteContext<"/admin/cv/[id]">) {
  if (!(await getAdmin())) return NextResponse.redirect(new URL("/admin/login", req.url));
  const { id } = await params;
  const db = adminDb();
  const { data } = await db.from("leads").select("cv_path").eq("id", id).maybeSingle();
  if (!data?.cv_path) return new NextResponse("CV not found", { status: 404 });
  const { data: signed, error } = await db.storage.from("cvs").createSignedUrl(data.cv_path, 60, { download: true });
  if (error || !signed) return new NextResponse("Could not open CV", { status: 500 });
  return NextResponse.redirect(signed.signedUrl);
}
