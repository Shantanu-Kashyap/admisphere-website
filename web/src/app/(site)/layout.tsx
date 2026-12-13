import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { EnquiryProvider } from "@/components/forms/EnquiryProvider";

// Public website chrome. The admin panel lives outside this group with its own layout.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <EnquiryProvider>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingActions />
    </EnquiryProvider>
  );
}
