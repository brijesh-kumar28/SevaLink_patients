'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@sevalink/ui';
import { MapContainer } from '@sevalink/ui';
import { patientApi } from '@sevalink/api-client';
import { getCurrentLocation } from '@sevalink/map';
import { Coordinates } from '@sevalink/map';

export default function BookingPage() {
  const router = useRouter();
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [emergencyType, setEmergencyType] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const emergencyTypes = [
    'Cardiac Emergency',
    'Accident',
    'Respiratory Distress',
    'Stroke',
    'Other',
  ];

  const handleGetLocation = async () => {
    setLoadingLocation(true);
    try {
      const coords = await getCurrentLocation();
      setLocation(coords);
    } catch (error) {
      console.error('Failed to get location:', error);
      alert('Failed to get location. Please enable location services.');
    } finally {
      setLoadingLocation(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location || !emergencyType) {
      alert('Please provide location and emergency type');
      return;
    }

    setLoading(true);
    try {
      const emergency = await patientApi.createEmergency({
        patientLocation: {
          lat: location.lat,
          lng: location.lng,
        },
        emergencyType,
        description: description || undefined,
      });
      router.push(`/tracking/${emergency.id}`);
    } catch (error) {
      console.error('Failed to create emergency:', error);
      alert('Failed to create emergency. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Book Emergency</CardTitle>
            <CardDescription>
              Provide your location and emergency details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Location
                </label>
                {location ? (
                  <div className="space-y-2">
                    <MapContainer center={location} />
                    <p className="text-sm text-gray-600">
                      {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleGetLocation}
                      disabled={loadingLocation}
                    >
                      Update Location
                    </Button>
                  </div>
                ) : (
                  <Button
                    type="button"
                    onClick={handleGetLocation}
                    disabled={loadingLocation}
                  >
                    {loadingLocation ? 'Getting Location...' : 'Get My Location'}
                  </Button>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Emergency Type *
                </label>
                <select
                  value={emergencyType}
                  onChange={(e) => setEmergencyType(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                  required
                >
                  <option value="">Select emergency type</option>
                  {emergencyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                  rows={4}
                  placeholder="Describe the emergency situation..."
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading || !location || !emergencyType}>
                  {loading ? 'Booking...' : 'Book Emergency'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



