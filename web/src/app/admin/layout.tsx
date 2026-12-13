import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admisphere Admin" },
  robots: { index: false, follow: false },
};

// Admin screens read the session on every request, so they're allowed to block.
export const instant = false;

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-canvas">{children}</div>;
}
