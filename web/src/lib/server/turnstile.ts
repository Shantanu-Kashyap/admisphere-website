import "server-only";

/** Verifies a Turnstile token with Cloudflare. Passes automatically when no secret is configured. */
export async function verifyTurnstile(token: string | null, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip && ip !== "unknown") body.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const json = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!json.success) console.warn("[turnstile] rejected", json["error-codes"]);
    return !!json.success;
  } catch (err) {
    // Don't lose real leads if Cloudflare is unreachable; the honeypot and rate limit still apply.
    console.error("[turnstile] verify failed", err);
    return true;
  }
}
