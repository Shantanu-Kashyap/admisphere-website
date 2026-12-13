import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Plus } from "lucide-react";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { statusMeta, type ExamStatus } from "@/lib/data/exams";
import { streamById } from "@/lib/data/streams";
import { AddLink, Card, NotConfigured, PageTitle, Pill } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Exams" };

export default async function AdminExamsPage() {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const { data } = await adminDb().from("exams").select("id,name,stream,level,deadline_note,exam_dates,status,published,sort_order").order("sort_order").order("name");

  return (
    <>
      <PageTitle
        title="Entrance exams"
        text="Keep deadlines and status current — the Exams page updates instantly."
        action={
          <AddLink href="/admin/exams/new">
            <Plus className="size-4" /> Add exam
          </AddLink>
        }
      />
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead className="bg-canvas text-xs font-bold tracking-wider text-muted uppercase">
            <tr>
              <th className="px-4 py-3">Exam</th>
              <th className="px-4 py-3">Registration</th>
              <th className="px-4 py-3">Exam date</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {data?.map((e) => {
              const meta = statusMeta[e.status as ExamStatus];
              return (
                <tr key={e.id} className="align-top hover:bg-canvas/60">
                  <td className="px-4 py-3">
                    <Link href={`/admin/exams/${e.id}`} className="font-semibold text-navy-950 hover:text-sea-700 hover:underline">
                      {e.name}
                    </Link>
                    <p className="text-xs text-muted">
                      {streamById(e.stream)?.name} · {e.level}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-navy-800">{e.deadline_note || "—"}</td>
                  <td className="px-4 py-3 text-navy-800">{e.exam_dates || "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <Pill className={meta?.className}>{meta?.label ?? e.status}</Pill>
                      {!e.published && <Pill className="bg-canvas text-muted ring-line">Hidden</Pill>}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </>
  );
}
