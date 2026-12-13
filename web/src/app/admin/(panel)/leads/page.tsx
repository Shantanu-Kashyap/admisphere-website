import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ChevronLeft, ChevronRight, Download, FileText, Search } from "lucide-react";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { Card, NotConfigured, PageTitle, fmtDate, leadStatusMeta, leadTypeLabels } from "@/components/admin/ui";
import { StatusSelect } from "@/components/admin/LeadControls";

export const metadata: Metadata = { title: "Leads" };

const PER_PAGE = 30;

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const type = one("type");
  const status = one("status");
  const q = one("q").trim();
  const page = Math.max(1, Number(one("page")) || 1);

  let query = adminDb()
    .from("leads")
    .select("id,type,status,name,phone,email,interest,university,cv_path,created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PER_PAGE, page * PER_PAGE - 1);
  if (type) query = query.eq("type", type);
  if (status) query = query.eq("status", status);
  if (q) {
    const term = q.replace(/[%,()]/g, " ");
    query = query.or(`name.ilike.%${term}%,phone.ilike.%${term}%,email.ilike.%${term}%,interest.ilike.%${term}%,university.ilike.%${term}%`);
  }
  const { data: leads, count, error } = await query;
  const pages = Math.max(1, Math.ceil((count ?? 0) / PER_PAGE));
  const qs = (patch: Record<string, string | number>) => {
    const p = new URLSearchParams({ type, status, q, page: String(page), ...Object.fromEntries(Object.entries(patch).map(([k, v]) => [k, String(v)])) });
    [...p.keys()].forEach((k) => !p.get(k) && p.delete(k));
    return `?${p}`;
  };
  const exportHref = `/admin/leads/export${qs({ page: "" })}`;

  return (
    <>
      <PageTitle
        title="Leads"
        text={`${count ?? 0} submission${count === 1 ? "" : "s"} from website forms`}
        action={
          <a href={exportHref} className="inline-flex h-10 items-center gap-2 rounded-full border border-navy-200 bg-white px-5 text-sm font-semibold text-navy-800 hover:bg-navy-50">
            <Download className="size-4" /> Export CSV
          </a>
        }
      />

      <form className="mb-4 flex flex-wrap gap-2">
        <label className="relative min-w-60 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-navy-400" />
          <input name="q" defaultValue={q} placeholder="Search name, phone, email, course…" className="field h-10 pl-9" />
        </label>
        <select name="type" defaultValue={type} className="field h-10 w-auto py-0">
          <option value="">All forms</option>
          {Object.entries(leadTypeLabels).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <select name="status" defaultValue={status} className="field h-10 w-auto py-0">
          <option value="">All statuses</option>
          {Object.entries(leadStatusMeta).map(([k, v]) => (
            <option key={k} value={k}>
              {v.label}
            </option>
          ))}
        </select>
        <button type="submit" className="h-10 rounded-xl bg-navy-800 px-5 text-sm font-semibold text-white hover:bg-navy-700">
          Filter
        </button>
        {(type || status || q) && (
          <Link href="/admin/leads" className="flex h-10 items-center px-2 text-sm font-semibold text-sea-700 hover:underline">
            Clear
          </Link>
        )}
      </form>

      <Card className="overflow-hidden">
        {error ? (
          <p className="p-6 text-sm text-rose-700">{error.message}</p>
        ) : !leads?.length ? (
          <p className="px-5 py-14 text-center text-sm text-muted">No leads match these filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[56rem] text-left text-sm">
              <thead className="bg-canvas text-xs font-bold tracking-wider text-muted uppercase">
                <tr>
                  <th className="px-4 py-3">Received</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Form</th>
                  <th className="px-4 py-3">Interest</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {leads.map((l) => (
                  <tr key={l.id} className="align-top hover:bg-canvas/60">
                    <td className="px-4 py-3 whitespace-nowrap text-muted">{fmtDate(l.created_at)}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-navy-950">{l.name}</p>
                      <a href={`tel:+91${l.phone}`} className="text-navy-700 hover:underline">
                        {l.phone}
                      </a>
                      {l.email && <p className="text-xs text-muted">{l.email}</p>}
                    </td>
                    <td className="px-4 py-3 text-navy-800">{leadTypeLabels[l.type]}</td>
                    <td className="px-4 py-3 text-navy-800">
                      {l.university && <p className="font-semibold">{l.university}</p>}
                      <p>{l.interest || "—"}</p>
                      {l.cv_path && (
                        <a href={`/admin/cv/${l.id}`} target="_blank" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-sea-700 hover:underline">
                          <FileText className="size-3.5" /> CV
                        </a>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StatusSelect id={l.id} value={l.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/admin/leads/${l.id}`} className="font-semibold text-sea-700 hover:underline">
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {pages > 1 && (
        <div className="mt-4 flex items-center justify-end gap-2 text-sm">
          <span className="mr-2 text-muted">
            Page {page} of {pages}
          </span>
          {page > 1 && (
            <Link href={qs({ page: page - 1 })} className="grid size-9 place-items-center rounded-full border border-line bg-white hover:bg-navy-50" aria-label="Previous page">
              <ChevronLeft className="size-4" />
            </Link>
          )}
          {page < pages && (
            <Link href={qs({ page: page + 1 })} className="grid size-9 place-items-center rounded-full border border-line bg-white hover:bg-navy-50" aria-label="Next page">
              <ChevronRight className="size-4" />
            </Link>
          )}
        </div>
      )}
    </>
  );
}
