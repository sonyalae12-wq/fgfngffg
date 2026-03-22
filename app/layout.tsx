import type { Metadata } from 'next';
import './globals.css';
import { AppStateProvider } from '@/lib/store';

export const metadata: Metadata = {
  title: 'Strength OS',
  description: 'A mock-driven progressive overload tracker built with Next.js.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
