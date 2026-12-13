import { NextResponse, type NextRequest } from "next/server";
import { authClient } from "@/lib/supabase/clients";

// The password-reset email links here. Verifying the one-time token signs the
// admin in (session cookie), then they choose a new password.
export async function GET(req: NextRequest) {
  const tokenHash = req.nextUrl.searchParams.get("token_hash");
  const type = req.nextUrl.searchParams.get("type");
  const fail = new URL("/admin/forgot-password?expired=1", req.url);
  if (!tokenHash || type !== "recovery") return NextResponse.redirect(fail);

  const supabase = await authClient();
  const { error } = await supabase.auth.verifyOtp({ type: "recovery", token_hash: tokenHash });
  if (error) {
    console.warn("[admin] reset link rejected", error.code, error.message);
    return NextResponse.redirect(fail);
  }
  return NextResponse.redirect(new URL("/admin/reset-password", req.url));
}
