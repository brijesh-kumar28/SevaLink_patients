'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@sevalink/ui';
import { Badge } from '@sevalink/ui';
import { hospitalApi, type Ambulance } from '@sevalink/api-client';

export default function AmbulancesPage() {
  const [ambulances, setAmbulances] = useState<Ambulance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAmbulances();
  }, []);

  const loadAmbulances = async () => {
    try {
      const data = await hospitalApi.getAmbulances();
      setAmbulances(data);
    } catch (error) {
      console.error('Failed to load ambulances:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'default';
      case 'dispatched':
      case 'on_route':
        return 'secondary';
      case 'arrived':
        return 'default';
      default:
        return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Ambulances</h1>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ambulances.map((ambulance) => (
              <Card key={ambulance.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>{ambulance.vehicleNumber}</CardTitle>
                    <Badge variant={getStatusColor(ambulance.status) as any}>
                      {ambulance.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {ambulance.currentLocation && (
                    <p className="text-sm text-gray-600">
                      {ambulance.currentLocation.lat.toFixed(4)}, {ambulance.currentLocation.lng.toFixed(4)}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}



