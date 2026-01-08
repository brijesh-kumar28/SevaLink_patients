'use client';

import { HeroSection } from '../components/HeroSection';
import { TrustStrip } from '../components/TrustStrip';
import { ProblemSection } from '../components/ProblemSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { WhyTrustUsSection } from '../components/WhyTrustUsSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { CTASection } from '../components/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ProblemSection />
      <HowItWorksSection />
      <FeaturesSection />
      <WhyTrustUsSection />
      <CTASection />
    </>
  );
}
