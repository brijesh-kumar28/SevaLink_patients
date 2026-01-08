import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SevaLink Admin - Platform Governance',
  description: 'Platform governance and analytics',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}



