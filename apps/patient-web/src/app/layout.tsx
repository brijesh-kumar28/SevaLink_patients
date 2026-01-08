import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SevaLink Patient - Emergency Booking',
  description: 'Book emergency ambulance services and track in real-time',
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



