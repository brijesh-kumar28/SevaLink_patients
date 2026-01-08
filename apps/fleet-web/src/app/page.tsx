'use client';

import HeroSection from '../components/HeroSection';
import TrustStrip from '../components/TrustStrip';
import ProblemSection from '../components/ProblemSection';
import HowItWorks from '../components/HowItWorks';
import BusinessValue from '../components/BusinessValue';
import FeaturesGrid from '../components/FeaturesGrid';
import FinalCTA from '../components/FinalCTA';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@sevalink/ui';
import { EmergencyStatusChip } from '@sevalink/ui';
import { fleetApi, type FleetEmergency, type DispatchOffer } from '@sevalink/api-client';
import { socketClient, SOCKET_EVENTS } from '@sevalink/socket-client';
import { formatDate, formatCurrency } from '@sevalink/utils';

export default function FleetHome() {
  const [activeEmergencies, setActiveEmergencies] = useState<FleetEmergency[]>([]);
  const [dispatchOffers, setDispatchOffers] = useState<DispatchOffer[]>([]);
  const [availability, setAvailability] = useState<any>(null);
  const [earnings, setEarnings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    
    socketClient.connect();
    socketClient.on(SOCKET_EVENTS.EMERGENCY_CREATED, () => {
      loadData();
    });
  }, []);

  const loadData = async () => {
    try {
      const [emergencies, offers, avail, earn] = await Promise.all([
        fleetApi.getActiveEmergencies(),
        fleetApi.getDispatchOffers(),
        fleetApi.getFleetAvailability(),
        fleetApi.getEarnings(),
      ]);
      setActiveEmergencies(emergencies);
      setDispatchOffers(offers);
      setAvailability(avail);
      setEarnings(earn);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ProblemSection />
      <HowItWorks />
      <FeaturesGrid />
      <BusinessValue />
      <FinalCTA />
    </>
  );
}



