import type { Metadata } from 'next';
import './globals.css';
import '@sevalink/ui/src/styles/globals.css'
import { Header } from '../components/header';
import { Footer } from '../components/footer';
export const metadata: Metadata = {
  title: 'SevaLink Hospital - Emergency Intake',
  description: 'Manage emergency intake and ambulance coordination',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}



