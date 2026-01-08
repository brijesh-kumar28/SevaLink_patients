'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@sevalink/ui';
import { EmergencyStatusChip } from '@sevalink/ui';
import { adminApi, type AdminEmergency, type SLAMetrics } from '@sevalink/api-client';
import { socketClient, SOCKET_EVENTS } from '@sevalink/socket-client';
import { formatDate } from '@sevalink/utils';

export default function AdminHome() {
  const [emergencies, setEmergencies] = useState<AdminEmergency[]>([]);
  const [slaMetrics, setSlaMetrics] = useState<SLAMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    
    socketClient.connect();
    socketClient.joinAdmin();
    
    socketClient.on(SOCKET_EVENTS.EMERGENCY_CREATED, () => {
      loadData();
    });

    socketClient.on(SOCKET_EVENTS.EMERGENCY_UPDATED, () => {
      loadData();
    });
  }, []);

  const loadData = async () => {
    try {
      const [emergenciesData, sla] = await Promise.all([
        adminApi.getAllEmergencies(),
        adminApi.getSLAMetrics(),
      ]);
      setEmergencies(emergenciesData);
      setSlaMetrics(sla);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {slaMetrics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">
                  Average Response Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {Math.round(slaMetrics.averageResponseTime / 60)}m
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">
                  Average Arrival Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {Math.round(slaMetrics.averageArrivalTime / 60)}m
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">
                  Completion Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {(slaMetrics.completionRate * 100).toFixed(1)}%
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">
                  Total Emergencies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{slaMetrics.totalEmergencies}</div>
              </CardContent>
            </Card>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>All Emergencies</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div>Loading...</div>
            ) : emergencies.length === 0 ? (
              <p className="text-gray-500">No emergencies</p>
            ) : (
              <div className="space-y-4">
                {emergencies.map((emergency) => (
                  <div
                    key={emergency.id}
                    className="flex justify-between items-start p-4 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{emergency.emergencyType}</p>
                      <p className="text-sm text-gray-600">
                        {formatDate(emergency.createdAt)}
                      </p>
                      {emergency.completedAt && (
                        <p className="text-sm text-gray-600">
                          Completed: {formatDate(emergency.completedAt)}
                        </p>
                      )}
                    </div>
                    <EmergencyStatusChip status={emergency.status as any} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



