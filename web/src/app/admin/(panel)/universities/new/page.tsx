import type { Metadata } from "next";
import { PageTitle } from "@/components/admin/ui";
import { UniversityForm } from "@/components/admin/forms";

export const metadata: Metadata = { title: "Add university" };

export default function NewUniversityPage() {
  return (
    <>
      <PageTitle title="Add university" text="It appears on the website as soon as you save (if Published is ticked)." />
      <UniversityForm />
    </>
  );
}
