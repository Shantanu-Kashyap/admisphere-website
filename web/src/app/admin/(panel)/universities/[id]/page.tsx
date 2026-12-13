import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { deleteUniversity } from "@/lib/admin/actions";
import { NotConfigured, PageTitle } from "@/components/admin/ui";
import { UniversityForm, type UniversityRow } from "@/components/admin/forms";

export const metadata: Metadata = { title: "Edit university" };

export default async function EditUniversityPage({ params }: PageProps<"/admin/universities/[id]">) {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const { id } = await params;
  const { data } = await adminDb().from("universities").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <PageTitle
        title={data.name}
        text={`/universities/${data.slug}`}
        action={
          <a href={`/universities/${data.slug}`} target="_blank" className="text-sm font-semibold text-sea-700 hover:underline">
            View on website ↗
          </a>
        }
      />
      <UniversityForm row={data as UniversityRow} onDelete={deleteUniversity.bind(null, data.id)} />
    </>
  );
}
