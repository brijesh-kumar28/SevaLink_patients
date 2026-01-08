'use client';

import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { TrustStrip } from '../components/TrustStrip';
import { CommonChallenges } from '../components/CommonChallenges';
import HowItWorks from '../components/HowItWorks';
import { KeyFeatures } from '../components/KeyFeatures';
import { TrustSafety } from '../components/TrustSafety';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

export default function DriverLanding() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <TrustStrip />
        <CommonChallenges />
        <HowItWorks />
        <KeyFeatures />
        <TrustSafety />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
