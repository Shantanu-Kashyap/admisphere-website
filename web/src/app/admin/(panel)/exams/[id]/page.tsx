import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { deleteExam } from "@/lib/admin/actions";
import { NotConfigured, PageTitle } from "@/components/admin/ui";
import { ExamForm, type ExamRow } from "@/components/admin/forms";

export const metadata: Metadata = { title: "Edit exam" };

export default async function EditExamPage({ params }: PageProps<"/admin/exams/[id]">) {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const { id } = await params;
  const { data } = await adminDb().from("exams").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <PageTitle title={data.name} />
      <ExamForm row={data as ExamRow} onDelete={deleteExam.bind(null, data.id)} />
    </>
  );
}
