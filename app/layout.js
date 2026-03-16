import "./globals.css";

export const metadata = {
  title: "Alaa Jawhar | Premium Portfolio",
  description:
    "Premium bilingual portfolio for Alaa Jawhar — educational creator, designer, and AI automation specialist.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
