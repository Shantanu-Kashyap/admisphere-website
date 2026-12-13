import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, Briefcase, Building2, FileText, Inbox, Sparkles, TrendingUp } from "lucide-react";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { Card, NotConfigured, PageTitle, Pill, fmtDate, leadStatusMeta, leadTypeLabels } from "@/components/admin/ui";

// Request-time helper (the page is dynamic: it awaits connection()).
const daysAgo = (n: number) => new Date(Date.now() - n * 864e5).toISOString();

export default async function DashboardPage() {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const db = adminDb();
  const weekAgo = daysAgo(7);
  const count = (q: PromiseLike<{ count: number | null }>) => q.then((r) => r.count ?? 0);

  const [total, fresh, week, unis, jobs, exams, recent] = await Promise.all([
    count(db.from("leads").select("id", { count: "exact", head: true })),
    count(db.from("leads").select("id", { count: "exact", head: true }).eq("status", "new")),
    count(db.from("leads").select("id", { count: "exact", head: true }).gte("created_at", weekAgo)),
    count(db.from("universities").select("id", { count: "exact", head: true })),
    count(db.from("jobs").select("id", { count: "exact", head: true })),
    count(db.from("exams").select("id", { count: "exact", head: true })),
    db.from("leads").select("id,type,status,name,phone,interest,university,created_at").order("created_at", { ascending: false }).limit(8),
  ]);

  const stats = [
    { label: "New leads", value: fresh, icon: Sparkles, href: "/admin/leads?status=new", tone: "bg-sky-50 text-sky-700" },
    { label: "Leads this week", value: week, icon: TrendingUp, href: "/admin/leads", tone: "bg-emerald-50 text-emerald-700" },
    { label: "All leads", value: total, icon: Inbox, href: "/admin/leads", tone: "bg-navy-50 text-navy-700" },
    { label: "Universities", value: unis, icon: Building2, href: "/admin/universities", tone: "bg-gold-50 text-gold-700" },
    { label: "Job openings", value: jobs, icon: Briefcase, href: "/admin/jobs", tone: "bg-violet-50 text-violet-700" },
    { label: "Exams tracked", value: exams, icon: FileText, href: "/admin/exams", tone: "bg-sea-50 text-sea-700" },
  ];

  return (
    <>
      <PageTitle title="Dashboard" text="Overview of enquiries and website listings." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="h-full p-4 transition hover:shadow-lift">
              <span className={`grid size-9 place-items-center rounded-xl ${s.tone}`}>
                <s.icon className="size-4.5" />
              </span>
              <p className="font-display mt-3 text-3xl font-extrabold text-navy-950">{s.value}</p>
              <p className="text-xs font-semibold text-muted">{s.label}</p>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mt-6">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-sans text-lg font-bold text-navy-950">Latest leads</h2>
          <Link href="/admin/leads" className="flex items-center gap-1 text-sm font-semibold text-sea-700 hover:underline">
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
        {recent.data?.length ? (
          <ul className="divide-y divide-line">
            {recent.data.map((l) => (
              <li key={l.id}>
                <Link href={`/admin/leads/${l.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 hover:bg-canvas">
                  <span className="w-28 shrink-0 text-xs text-muted">{fmtDate(l.created_at)}</span>
                  <span className="min-w-40 flex-1 font-semibold text-navy-950">
                    {l.name} <span className="font-normal text-muted">· {l.phone}</span>
                  </span>
                  <span className="text-sm text-navy-700">{l.university || l.interest || "—"}</span>
                  <span className="text-xs text-muted">{leadTypeLabels[l.type]}</span>
                  <Pill className={leadStatusMeta[l.status]?.className}>{leadStatusMeta[l.status]?.label}</Pill>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-10 text-center text-sm text-muted">No leads yet — they&apos;ll appear here as soon as someone submits a form.</p>
        )}
      </Card>
    </>
  );
}
