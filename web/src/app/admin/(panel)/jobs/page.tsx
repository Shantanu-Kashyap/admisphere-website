import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Plus } from "lucide-react";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { jobCategories } from "@/lib/data/jobs";
import { AddLink, Card, NotConfigured, PageTitle, Pill } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Jobs" };

export default async function AdminJobsPage() {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const { data } = await adminDb().from("jobs").select("id,title,category,kind,employer,location,published,sort_order").order("sort_order").order("created_at", { ascending: false });

  return (
    <>
      <PageTitle
        title="Jobs & internships"
        text={`${data?.length ?? 0} openings`}
        action={
          <AddLink href="/admin/jobs/new">
            <Plus className="size-4" /> Add opening
          </AddLink>
        }
      />
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-canvas text-xs font-bold tracking-wider text-muted uppercase">
            <tr>
              <th className="px-4 py-3">Opening</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {data?.map((j) => (
              <tr key={j.id} className="hover:bg-canvas/60">
                <td className="px-4 py-3">
                  <Link href={`/admin/jobs/${j.id}`} className="font-semibold text-navy-950 hover:text-sea-700 hover:underline">
                    {j.title}
                  </Link>
                  <p className="text-xs text-muted">
                    {j.employer ? `${j.employer} · ` : ""}
                    {j.location}
                  </p>
                </td>
                <td className="px-4 py-3 text-navy-800">{jobCategories.find((c) => c.id === j.category)?.name ?? j.category}</td>
                <td className="px-4 py-3 text-navy-800">{j.kind}</td>
                <td className="px-4 py-3">
                  {j.published ? <Pill className="bg-emerald-50 text-emerald-700 ring-emerald-200">Live</Pill> : <Pill className="bg-canvas text-muted ring-line">Hidden</Pill>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
