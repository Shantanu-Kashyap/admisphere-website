import "server-only";
import type { LeadType } from "@/lib/validation";
import { site } from "@/lib/site";

type Lead = { type: LeadType; data: Record<string, unknown>; page?: string; cv?: { filename: string; content: Buffer } };

const titles: Record<LeadType, string> = {
  enquiry: "College Enquiry",
  registration: "Student Registration",
  partner: "Partnership Request",
  contact: "Contact Message",
  career: "Job / Internship Application",
};

const labels: Record<string, string> = {
  name: "Full Name",
  phone: "Mobile",
  email: "Email",
  state: "State",
  city: "City",
  level: "Programme Level",
  course: "Course",
  university: "University / College",
  message: "Message",
  qualification: "Highest Qualification",
  location: "Preferred Study Location",
  budget: "Education Budget",
  examStatus: "Entrance Exam Status",
  institution: "Institution",
  designation: "Designation",
  institutionType: "Institution Type",
  interests: "Interested In",
  subject: "Topic",
  role: "Role / Category",
  kind: "Job or Internship",
  experience: "Experience",
  portfolio: "Portfolio / LinkedIn",
};

function subjectFor({ type, data }: Lead) {
  const d = data as Record<string, string>;
  switch (type) {
    case "enquiry":
      return `New Enquiry: ${d.university || d.course} — ${d.name}`;
    case "registration":
      return `New Registration: ${d.name} (${d.course})`;
    case "partner":
      return `Partnership Request: ${d.institution}`;
    case "contact":
      return `Contact: ${d.subject} — ${d.name}`;
    case "career":
      return `Application: ${d.role} — ${d.name}`;
  }
}

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function html(lead: Lead) {
  const rows = Object.entries(lead.data)
    .filter(([, v]) => v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0))
    .map(([k, v]) => {
      const value = esc(Array.isArray(v) ? v.join(", ") : String(v)).replace(/\n/g, "<br>");
      const linked = k === "phone" ? `<a href="tel:+91${value}">${value}</a> · <a href="https://wa.me/91${value}">WhatsApp</a>` : value;
      return `<tr><td style="padding:10px 14px;background:#f6f8fc;font-weight:600;color:#142a5b;width:180px;vertical-align:top;border-bottom:1px solid #e3e9f3">${labels[k] ?? k}</td><td style="padding:10px 14px;color:#0b1630;border-bottom:1px solid #e3e9f3">${linked}</td></tr>`;
    })
    .join("");
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:auto">
  <div style="background:#0d1e44;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0">
    <div style="font-size:12px;letter-spacing:2px;color:#fcc94d;text-transform:uppercase">Admisphere · New lead</div>
    <div style="font-size:20px;font-weight:700;margin-top:6px">${titles[lead.type]}</div>
  </div>
  <table style="width:100%;border-collapse:collapse;border:1px solid #e3e9f3;border-top:0">${rows}</table>
  <p style="color:#5b6b86;font-size:12px;margin-top:14px">Received ${when} IST${lead.page ? ` from ${esc(lead.page)}` : ""}${lead.cv ? " · CV attached" : ""}</p>
</div>`;
}

type Email = {
  to: string[];
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: { filename: string; content: string }[];
};

/** Sends one email through Resend. Returns false when email isn't configured yet. */
export async function sendEmail(email: Email): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM ?? "Admisphere Website <onboarding@resend.dev>",
      to: email.to,
      reply_to: email.replyTo,
      subject: email.subject,
      html: email.html,
      attachments: email.attachments,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return true;
}

/** Emails the lead to the team. Returns false when email isn't configured yet. */
export async function emailLead(lead: Lead): Promise<boolean> {
  const sent = await sendEmail({
    to: (process.env.LEADS_TO_EMAIL ?? site.email).split(",").map((s) => s.trim()),
    replyTo: typeof lead.data.email === "string" && lead.data.email ? lead.data.email : undefined,
    subject: subjectFor(lead),
    html: html(lead),
    attachments: lead.cv ? [{ filename: lead.cv.filename, content: lead.cv.content.toString("base64") }] : undefined,
  });
  if (!sent) console.info(`[leads] RESEND_API_KEY not set — ${lead.type} lead logged only:`, lead.data);
  return sent;
}
