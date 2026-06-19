import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Order | AQUALITHIA — Pre-Order Your Fragrance",
  description:
    "Contact AQUALITHIA to pre-order your perfume, ask questions, or learn more about our collection. Available via WhatsApp, Instagram, and email.",
  openGraph: {
    title: "Contact & Order | AQUALITHIA",
    description: "Contact AQUALITHIA to pre-order your perfume.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
