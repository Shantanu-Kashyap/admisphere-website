import type { Metadata } from "next";
import { PageTitle } from "@/components/admin/ui";
import { JobForm } from "@/components/admin/forms";

export const metadata: Metadata = { title: "Add opening" };

export default function NewJobPage() {
  return (
    <>
      <PageTitle title="Add job / internship" />
      <JobForm />
    </>
  );
}
