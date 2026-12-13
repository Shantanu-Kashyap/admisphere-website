import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, FileText, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { deleteLead } from "@/lib/admin/actions";
import { Card, NotConfigured, fmtDate, leadTypeLabels } from "@/components/admin/ui";
import { NotesEditor, StatusSelect } from "@/components/admin/LeadControls";

export const metadata: Metadata = { title: "Lead" };

const labels: Record<string, string> = {
  name: "Full name",
  phone: "Mobile",
  email: "Email",
  state: "State",
  city: "City",
  level: "Programme level",
  course: "Course",
  university: "University / college",
  message: "Message",
  qualification: "Highest qualification",
  location: "Preferred study location",
  budget: "Education budget",
  examStatus: "Entrance exam status",
  institution: "Institution",
  designation: "Designation",
  institutionType: "Institution type",
  interests: "Interested in",
  subject: "Topic",
  role: "Role / category",
  kind: "Job or internship",
  experience: "Experience",
  portfolio: "LinkedIn / portfolio",
};

export default async function LeadPage({ params }: PageProps<"/admin/leads/[id]">) {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const { id } = await params;
  const { data: lead } = await adminDb().from("leads").select("*").eq("id", id).maybeSingle();
  if (!lead) notFound();

  const fields = Object.entries(lead.data as Record<string, unknown>).filter(([, v]) => v !== "" && v != null && !(Array.isArray(v) && !v.length));
  const remove = deleteLead.bind(null, lead.id);

  return (
    <>
      <Link href="/admin/leads" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 hover:text-navy-900">
        <ArrowLeft className="size-4" /> All leads
      </Link>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-sea-700 uppercase">{leadTypeLabels[lead.type]}</p>
              <h1 className="mt-1 text-2xl font-extrabold text-navy-950">{lead.name}</h1>
              <p className="text-sm text-muted">
                Received {fmtDate(lead.created_at)}
                {lead.page && <> · from {lead.page}</>}
                {lead.emailed ? " · email sent" : ""}
              </p>
            </div>
            <StatusSelect id={lead.id} value={lead.status} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <a href={`tel:+91${lead.phone}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-navy-800 px-4 text-sm font-semibold text-white">
              <Phone className="size-4" /> Call {lead.phone}
            </a>
            <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white">
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            {lead.email && (
              <a href={`mailto:${lead.email}`} className="inline-flex h-10 items-center gap-2 rounded-full border border-navy-200 px-4 text-sm font-semibold text-navy-800">
                <Mail className="size-4" /> Email
              </a>
            )}
            {lead.cv_path && (
              <a href={`/admin/cv/${lead.id}`} target="_blank" className="inline-flex h-10 items-center gap-2 rounded-full border border-sea-300 bg-sea-50 px-4 text-sm font-semibold text-sea-800">
                <FileText className="size-4" /> Download CV
              </a>
            )}
          </div>

          <dl className="mt-6 divide-y divide-line rounded-2xl border border-line">
            {fields.map(([k, v]) => (
              <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]">
                <dt className="text-sm font-semibold text-navy-600">{labels[k] ?? k}</dt>
                <dd className="text-sm whitespace-pre-wrap text-navy-950">{Array.isArray(v) ? v.join(", ") : String(v)}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="mb-3 font-sans text-lg font-bold text-navy-950">Follow-up notes</h2>
            <NotesEditor id={lead.id} value={lead.notes ?? ""} />
          </Card>
          <Card className="p-6">
            <h2 className="font-sans text-lg font-bold text-navy-950">Delete lead</h2>
            <p className="mt-1 text-sm text-muted">Permanently removes this submission{lead.cv_path ? " and its CV" : ""}.</p>
            <form action={remove} className="mt-4">
              <button type="submit" className="inline-flex h-10 items-center gap-2 rounded-full border border-rose-200 px-4 text-sm font-semibold text-rose-700 hover:bg-rose-50">
                <Trash2 className="size-4" /> Delete
              </button>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
}
