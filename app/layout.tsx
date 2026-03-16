import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alaa Jawhar | 3D Creative Portfolio",
  description:
    "Premium bilingual portfolio for Alaa Jawhar — educational creator, designer, and AI automation specialist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
