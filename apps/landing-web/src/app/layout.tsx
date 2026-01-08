import type { Metadata } from 'next';
import './globals.css';
import '@sevalink/ui/src/styles/globals.css'

export const metadata: Metadata = {
  title: 'SevaLink - Emergency Healthcare Platform',
  description: 'Connecting patients, hospitals, and ambulances in real-time',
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



