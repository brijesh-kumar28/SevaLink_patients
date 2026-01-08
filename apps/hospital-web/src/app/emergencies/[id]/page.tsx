'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@sevalink/ui';
import { EmergencyStatusChip } from '@sevalink/ui';
import { MapContainer } from '@sevalink/ui';
import { hospitalApi, type HospitalEmergency } from '@sevalink/api-client';
import { socketClient, SOCKET_EVENTS } from '@sevalink/socket-client';
import { formatDate } from '@sevalink/utils';

export default function EmergencyDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [emergency, setEmergency] = useState<HospitalEmergency | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmergency();
    
    socketClient.connect();
    socketClient.joinEmergency(id);
    
    socketClient.on(SOCKET_EVENTS.EMERGENCY_UPDATED, (data: HospitalEmergency) => {
      if (data.id === id) {
        setEmergency(data);
      }
    });

    socketClient.on(SOCKET_EVENTS.HOSPITAL_ETA_UPDATE, (data: any) => {
      if (data.emergencyId === id) {
        setEmergency((prev) => prev ? { ...prev, eta: data.eta } : null);
      }
    });
  }, [id]);

  const loadEmergency = async () => {
    try {
      const data = await hospitalApi.getEmergency(id);
      setEmergency(data);
    } catch (error) {
      console.error('Failed to load emergency:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmArrival = async () => {
    try {
      await hospitalApi.confirmArrival(id);
    } catch (error) {
      console.error('Failed to confirm arrival:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!emergency) {
    return <div>Emergency not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">{emergency.emergencyType}</CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  {formatDate(emergency.createdAt)}
                </p>
              </div>
              <EmergencyStatusChip status={emergency.status as any} />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {emergency.description && (
              <div>
                <h3 className="font-medium mb-2">Description</h3>
                <p className="text-gray-600">{emergency.description}</p>
              </div>
            )}

            <div>
              <h3 className="font-medium mb-2">Location</h3>
              <MapContainer
                center={{
                  lat: emergency.location.lat,
                  lng: emergency.location.lng,
                }}
              />
            </div>

            {emergency.eta && (
              <div>
                <h3 className="font-medium mb-2">Estimated Arrival</h3>
                <p className="text-lg">{Math.ceil(emergency.eta / 60)} minutes</p>
              </div>
            )}

            {emergency.status === 'in_transit' && (
              <Button onClick={handleConfirmArrival}>
                Confirm Arrival
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



