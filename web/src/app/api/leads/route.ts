import { NextResponse, type NextRequest } from "next/server";
import { CV_MAX_BYTES, isAllowedCv, leadSchemas, type LeadType } from "@/lib/validation";
import { emailLead } from "@/lib/server/notify";

// Best-effort per-instance throttle; Cloudflare Turnstile is added in Phase 3.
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

  let cv: { filename: string; content: Buffer } | undefined;
  if (type === "career") {
    const file = form.get("cv");
    if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "Please attach your CV." }, { status: 422 });
    if (file.size > CV_MAX_BYTES) return NextResponse.json({ error: "CV must be 5 MB or smaller." }, { status: 422 });
    if (!isAllowedCv(file)) return NextResponse.json({ error: "CV must be a PDF or Word document." }, { status: 422 });
    cv = { filename: file.name.replace(/[^\w.\- ]/g, "_").slice(0, 100), content: Buffer.from(await file.arrayBuffer()) };
  }

  const lead = { type, data: parsed.data as Record<string, unknown>, page: String(form.get("page") ?? ""), cv };

  try {
    const sent = await emailLead(lead);
    // Phase 2: also persist to Supabase so no lead is lost if email fails.
    if (!sent && process.env.NODE_ENV === "production") {
      console.error("[leads] No delivery channel configured in production");
      return NextResponse.json({ error: "We couldn't submit your form right now. Please call or WhatsApp us." }, { status: 503 });
    }
  } catch (err) {
    console.error("[leads] delivery failed", err);
    return NextResponse.json({ error: "We couldn't submit your form right now. Please call or WhatsApp us." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
