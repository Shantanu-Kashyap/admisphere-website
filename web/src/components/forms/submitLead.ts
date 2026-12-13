import type { LeadType } from "@/lib/validation";
import { turnstileSiteKey } from "./Turnstile";

type Result = { ok: true } | { ok: false; error: string };

// Posts any form to /api/leads as multipart so the careers form can carry a CV file.
export async function submitLead(
  type: LeadType,
  data: Record<string, unknown>,
  { form, file, token }: { form?: HTMLFormElement | null; file?: File | null; token?: string } = {},
): Promise<Result> {
  if (turnstileSiteKey && !token) {
    return { ok: false, error: "Please wait a moment while we verify you're human, then submit again." };
  }
  const body = new FormData();
  body.set("type", type);
  body.set("payload", JSON.stringify(data));
  body.set("page", typeof window !== "undefined" ? window.location.pathname : "");
  const trap = form?.querySelector<HTMLInputElement>('input[name="company_website"]');
  if (trap?.value) body.set("company_website", trap.value);
  if (token) body.set("turnstile", token);
  if (file) body.set("cv", file);

  try {
    const res = await fetch("/api/leads", { method: "POST", body });
    const json = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) return { ok: false, error: json.error ?? "Something went wrong. Please try again." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Network error — please check your connection and try again." };
  }
}
