import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { deleteJob } from "@/lib/admin/actions";
import { NotConfigured, PageTitle } from "@/components/admin/ui";
import { JobForm, type JobRow } from "@/components/admin/forms";

export const metadata: Metadata = { title: "Edit opening" };

export default async function EditJobPage({ params }: PageProps<"/admin/jobs/[id]">) {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const { id } = await params;
  const { data } = await adminDb().from("jobs").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <PageTitle title={data.title} />
      <JobForm row={data as JobRow} onDelete={deleteJob.bind(null, data.id)} />
    </>
  );
}
