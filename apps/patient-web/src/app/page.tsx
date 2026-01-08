'use client';

import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { AITriageSection } from '@/components/AITriageSection';
import { ServicesDashboard } from '@/components/ServicesDashboard';
import { PatientJourney } from '@/components/PatientJourney';
import { FamilySOSSection } from '@/components/FamilySOSSection';
import { HealthRecords } from '@/components/HealthRecords';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

export default function PatientHome() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AITriageSection />
        <ServicesDashboard />
        <PatientJourney />
        <FamilySOSSection />
        <HealthRecords />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}




