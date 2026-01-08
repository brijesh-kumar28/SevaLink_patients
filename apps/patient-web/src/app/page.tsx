'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@sevalink/ui';
import { EmergencyStatusChip } from '@sevalink/ui';
import { patientApi, type Emergency } from '@sevalink/api-client';
import { formatDate } from '@sevalink/utils';

export default function PatientHome() {
  const router = useRouter();
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmergencies();
  }, []);

  const loadEmergencies = async () => {
    try {
      const data = await patientApi.getEmergencies();
      setEmergencies(data);
    } catch (error) {
      console.error('Failed to load emergencies:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">SevaLink Patient</h1>
            <p className="text-gray-600 mt-1">Emergency ambulance services</p>
          </div>
          <Button onClick={() => router.push('/booking')}>
            New Emergency
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : emergencies.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 mb-4">No emergencies yet</p>
              <Button onClick={() => router.push('/booking')}>
                Book Emergency
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {emergencies.map((emergency) => (
              <Card
                key={emergency.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => router.push(`/tracking/${emergency.id}`)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{emergency.emergencyType}</CardTitle>
                      <CardDescription>
                        {formatDate(emergency.createdAt)}
                      </CardDescription>
                    </div>
                    <EmergencyStatusChip status={emergency.status as any} />
                  </div>
                </CardHeader>
                <CardContent>
                  {emergency.description && (
                    <p className="text-sm text-gray-600 mb-2">{emergency.description}</p>
                  )}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/tracking/${emergency.id}`);
                      }}
                    >
                      Track
                    </Button>
                    {emergency.status === 'completed' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/review/${emergency.id}`);
                        }}
                      >
                        Review
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}



