import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Plus, Star } from "lucide-react";
import { adminDb, hasSupabaseAdmin } from "@/lib/supabase/clients";
import { AddLink, Card, NotConfigured, PageTitle, Pill } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Universities" };

export default async function AdminUniversitiesPage() {
  await connection();
  if (!hasSupabaseAdmin) return <NotConfigured />;
  const { data } = await adminDb()
    .from("universities")
    .select("id,slug,name,short_name,city,state,type,featured,published,sort_order")
    .order("sort_order")
    .order("name");

  return (
    <>
      <PageTitle
        title="Universities"
        text={`${data?.length ?? 0} institutions · changes go live on the website instantly`}
        action={
          <AddLink href="/admin/universities/new">
            <Plus className="size-4" /> Add university
          </AddLink>
        }
      />
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="bg-canvas text-xs font-bold tracking-wider text-muted uppercase">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Institution</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {data?.map((u) => (
              <tr key={u.id} className="hover:bg-canvas/60">
                <td className="px-4 py-3 text-muted">{u.sort_order}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/universities/${u.id}`} className="font-semibold text-navy-950 hover:text-sea-700 hover:underline">
                    {u.name}
                  </Link>
                  <p className="text-xs text-muted">/{u.slug}</p>
                </td>
                <td className="px-4 py-3 text-navy-800">
                  {u.city}, {u.state}
                </td>
                <td className="px-4 py-3 text-navy-800">{u.type}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {u.published ? <Pill className="bg-emerald-50 text-emerald-700 ring-emerald-200">Live</Pill> : <Pill className="bg-canvas text-muted ring-line">Hidden</Pill>}
                    {u.featured && (
                      <Pill className="bg-gold-50 text-gold-700 ring-gold-200">
                        <Star className="mr-1 size-3" /> Featured
                      </Pill>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
