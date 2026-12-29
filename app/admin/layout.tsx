import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal | KINETIX Sports & Fitness",
  description:
    "Secure administrative login and management console for KINETIX Sports & Fitness operations.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

