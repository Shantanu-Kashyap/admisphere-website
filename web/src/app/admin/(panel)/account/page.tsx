import type { Metadata } from "next";
import { Card, PageTitle } from "@/components/admin/ui";
import { NewPasswordForm } from "@/components/admin/PasswordForms";

export const metadata: Metadata = { title: "Change password" };

export default function AccountPage() {
  return (
    <>
      <PageTitle title="Change password" text="Pick a new password for this admin account. You stay signed in on this device." />
      <Card className="max-w-md p-6">
        <NewPasswordForm doneHref="/admin" doneLabel="Back to the dashboard" />
      </Card>
    </>
  );
}
