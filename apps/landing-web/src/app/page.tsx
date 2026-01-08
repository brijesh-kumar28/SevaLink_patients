'use client';

import { Header } from '../components/header';
import { Footer } from '../components/footer';
import { HeroSection } from '@/components/HeroSection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Page body (intentionally empty for now) */}
      <main className="flex-1">
        <HeroSection />
      </main>

      <Footer />
    </div>
  );
}
