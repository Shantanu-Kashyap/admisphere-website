import type { Metadata } from "next";
import { PageTitle } from "@/components/admin/ui";
import { ExamForm } from "@/components/admin/forms";

export const metadata: Metadata = { title: "Add exam" };

export default function NewExamPage() {
  return (
    <>
      <PageTitle title="Add exam" />
      <ExamForm />
    </>
  );
}
