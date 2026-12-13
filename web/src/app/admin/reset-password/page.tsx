import type { Metadata } from "next";
import { AuthCard } from "@/components/admin/AuthCard";
import { NewPasswordForm } from "@/components/admin/PasswordForms";

export const metadata: Metadata = { title: "Choose a new password" };

// Reached from the reset email (after /admin/auth/confirm signs the admin in).
export default function ResetPasswordPage() {
  return (
    <AuthCard title="Choose a new password" text="You'll use it the next time you sign in.">
      <NewPasswordForm />
    </AuthCard>
  );
}
