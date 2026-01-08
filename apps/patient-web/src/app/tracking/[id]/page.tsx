'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@sevalink/ui';
import { EmergencyStatusChip } from '@sevalink/ui';
import { MapContainer } from '@sevalink/ui';
import { patientApi, type Emergency } from '@sevalink/api-client';
import { socketClient, SOCKET_EVENTS } from '@sevalink/socket-client';
import { SOCKET_ROOMS } from '@sevalink/config';
import { formatDate } from '@sevalink/utils';

export default function TrackingPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [emergency, setEmergency] = useState<Emergency | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmergency();
    
    // Connect socket and listen for updates
    socketClient.connect();
    socketClient.joinEmergency(id);
    
    socketClient.on(SOCKET_EVENTS.EMERGENCY_UPDATED, (data: Emergency) => {
      if (data.id === id) {
        setEmergency(data);
      }
    });

    socketClient.on(SOCKET_EVENTS.AMBULANCE_LOCATION_UPDATE, (data: any) => {
      // Update ambulance location on map
      console.log('Ambulance location update:', data);
    });

    return () => {
      socketClient.leaveRoom(SOCKET_ROOMS.EMERGENCY(id));
    };
  }, [id]);

  const loadEmergency = async () => {
    try {
      const data = await patientApi.getEmergency(id);
      setEmergency(data);
    } catch (error) {
      console.error('Failed to load emergency:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  if (!emergency) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div>Emergency not found</div>
      </div>
    );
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
                  Created {formatDate(emergency.createdAt)}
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
                markers={
                  emergency.ambulanceId
                    ? [
                        {
                          id: 'patient',
                          position: {
                            lat: emergency.location.lat,
                            lng: emergency.location.lng,
                          },
                          label: 'Your Location',
                        },
                      ]
                    : []
                }
              />
            </div>

            {emergency.status === 'completed' && (
              <div className="flex gap-4">
                <Button
                  onClick={() => router.push(`/payment/${emergency.id}`)}
                >
                  Make Payment
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push(`/review/${emergency.id}`)}
                >
                  Submit Review
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


