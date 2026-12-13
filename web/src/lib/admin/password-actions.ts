"use server";

import { adminDb, authClient, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { getAdmin, isAdminEmail } from "@/lib/supabase/admin-auth";
import { sendEmail } from "@/lib/server/notify";
import { site } from "@/lib/site";
import type { FormState } from "./actions";

// Best-effort throttle so the reset form can't be used to flood the inbox.
const recent = new Map<string, number[]>();
function throttled(email: string) {
  const now = Date.now();
  const hits = (recent.get(email) ?? []).filter((t) => now - t < 15 * 60_000);
  hits.push(now);
  recent.set(email, hits);
  return hits.length > 3;
}

/*
 * Sends a password-reset link. The link is generated here (Supabase admin API)
 * and delivered through Resend, because Supabase's built-in mailer only reaches
 * project team members. The link always points at site.url — never at a
 * request header, which an attacker could forge to steal the token.
 */
export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!email) return { error: "Enter the admin email address." };
  // Same answer whether or not the email is an admin, so the form can't be used to discover admin addresses.
  if (!isAdminEmail(email) || throttled(email)) return { ok: true };
  if (!hasSupabaseAdmin) return { error: "Password reset isn't configured on this server." };

  const { data, error } = await adminDb().auth.admin.generateLink({ type: "recovery", email });
  if (error || !data.properties?.hashed_token) {
    console.error("[admin] reset link failed", error?.message);
    return { error: "Couldn't create a reset link right now. Try again in a few minutes." };
  }

  const link = `${site.url}/admin/auth/confirm?type=recovery&token_hash=${encodeURIComponent(data.properties.hashed_token)}`;
  try {
    const sent = await sendEmail({
      to: [email],
      subject: "Reset your Admisphere admin password",
      html: `<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:auto;color:#0b1630">
  <div style="background:#0d1e44;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0">
    <div style="font-size:12px;letter-spacing:2px;color:#fcc94d;text-transform:uppercase">Admisphere · Admin</div>
    <div style="font-size:20px;font-weight:700;margin-top:6px">Reset your password</div>
  </div>
  <div style="border:1px solid #e3e9f3;border-top:0;padding:24px;border-radius:0 0 12px 12px">
    <p>Someone asked to reset the password for <b>${email}</b> on the Admisphere admin panel.</p>
    <p style="margin:24px 0"><a href="${link}" style="background:#f8b525;color:#07122b;padding:12px 22px;border-radius:999px;font-weight:700;text-decoration:none">Choose a new password</a></p>
    <p style="color:#5b6b86;font-size:13px">The link works once, for 1 hour. If you didn't ask for this, ignore this email — your password stays the same.</p>
  </div>
</div>`,
    });
    if (!sent) return { error: "Email isn't configured on this server, so the reset link can't be sent." };
  } catch (err) {
    console.error("[admin] reset email failed", err);
    return { error: "Couldn't send the reset email right now. Try again in a few minutes." };
  }
  return { ok: true };
}

/** Sets a new password for the signed-in admin (after a reset link, or from Account). */
export async function updatePassword(_: FormState, form: FormData): Promise<FormState> {
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  if (password.length < 8) return { error: "Use at least 8 characters." };
  if (password !== confirm) return { error: "The two passwords don't match." };

  const admin = await getAdmin();
  if (!admin) return { error: "Your reset link has expired or was already used. Request a new one from “Forgot password?”." };

  const supabase = await authClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    console.warn("[admin] password update failed", error.code, error.message);
    if (error.code === "same_password") return { error: "That's your current password — choose a different one." };
    if (error.code === "weak_password") return { error: "That password is too weak. Mix letters, numbers and symbols." };
    return { error: "Couldn't update the password. Try again." };
  }
  return { ok: true };
}
