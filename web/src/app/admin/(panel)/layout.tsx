import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { requireAdmin } from "@/lib/supabase/admin-auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

// Every panel page sits behind the session check, streamed inside Suspense.
export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-dvh place-items-center text-navy-500">
          <Loader2 className="size-8 animate-spin" />
        </div>
      }
    >
      <Gate>{children}</Gate>
    </Suspense>
  );
}

async function Gate({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[16rem_1fr]">
      <AdminSidebar email={admin.email} />
      <div className="min-w-0 p-4 sm:p-6 lg:p-8">{children}</div>
    </div>
  );
}
