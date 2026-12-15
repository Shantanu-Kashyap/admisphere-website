import { NextResponse, type NextRequest } from "next/server";
import { CV_MAX_BYTES, isAllowedCv, leadSchemas, type LeadType } from "@/lib/validation";
import { emailConfirmation, emailLead } from "@/lib/server/notify";
import { markEmailed, saveLead } from "@/lib/server/leads";
import { verifyTurnstile } from "@/lib/server/turnstile";

// Best-effort per-instance throttle on top of Cloudflare Turnstile.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  // Honeypot filled → silently accept and drop.
  if (form.get("company_website")) return NextResponse.json({ ok: true });

  if (!(await verifyTurnstile(form.get("turnstile") as string | null, ip))) {
    return NextResponse.json({ error: "Verification failed — please refresh the page and try again." }, { status: 403 });
  }

  const type = String(form.get("type")) as LeadType;
  const schema = leadSchemas[type];
  if (!schema) return NextResponse.json({ error: "Unknown form." }, { status: 400 });

  let raw: unknown;
  try {
    raw = JSON.parse(String(form.get("payload") ?? "{}"));
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the form and try again." }, { status: 422 });
  }

  let cv: { filename: string; content: Buffer; contentType: string } | undefined;
  if (type === "career") {
    const file = form.get("cv");
    if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "Please attach your CV." }, { status: 422 });
    if (file.size > CV_MAX_BYTES) return NextResponse.json({ error: "CV must be 5 MB or smaller." }, { status: 422 });
    if (!isAllowedCv(file)) return NextResponse.json({ error: "CV must be a PDF or Word document." }, { status: 422 });
    cv = {
      filename: file.name.replace(/[^\w.\-]/g, "_").slice(0, 100),
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type,
    };
  }

  const lead = { type, data: parsed.data as Record<string, unknown>, page: String(form.get("page") ?? ""), cv };

  // Two independent channels: the DB (source of truth for /admin) and an email alert.
  // The submission succeeds if at least one of them worked.
  const [saved, emailed] = await Promise.allSettled([saveLead(lead), emailLead(lead)]);
  if (saved.status === "rejected") console.error("[leads] save failed", saved.reason);
  if (emailed.status === "rejected") console.error("[leads] email failed", emailed.reason);

  const id = saved.status === "fulfilled" ? saved.value : null;
  const sent = emailed.status === "fulfilled" && emailed.value;
  if (id && sent) await markEmailed(id).catch(() => {});

  if (!id && !sent && (process.env.NODE_ENV === "production" || saved.status === "rejected" || emailed.status === "rejected")) {
    return NextResponse.json({ error: "We couldn't submit your form right now. Please call or WhatsApp us." }, { status: 503 });
  }

  // The lead is safe by now, so a failed thank-you email must not fail the submission.
  await emailConfirmation(lead).catch((err) => console.error("[leads] confirmation failed", err));

  return NextResponse.json({ ok: true });
}
