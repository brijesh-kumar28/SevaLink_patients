import { createHttpClient } from './http';
import { API_ENDPOINTS } from '@sevalink/config';

const client = createHttpClient(API_ENDPOINTS.ADMIN);

export interface AdminEmergency {
  id: string;
  patientId: string;
  hospitalId: string;
  ambulanceId?: string;
  status: string;
  emergencyType: string;
  createdAt: string;
  completedAt?: string;
}

export interface DispatchLog {
  id: string;
  emergencyId: string;
  ambulanceId: string;
  driverId: string;
  status: string;
  timestamp: string;
}

export interface SLAMetrics {
  averageResponseTime: number;
  averageArrivalTime: number;
  completionRate: number;
  totalEmergencies: number;
}

export const adminApi = {
  /**
   * Get all emergencies
   */
  getAllEmergencies: async (
    filters?: { status?: string; startDate?: string; endDate?: string }
  ): Promise<AdminEmergency[]> => {
    const response = await client.get<AdminEmergency[]>('/emergencies', {
      params: filters,
    });
    return response.data;
  },

  /**
   * Get dispatch logs
   */
  getDispatchLogs: async (
    filters?: { emergencyId?: string; startDate?: string; endDate?: string }
  ): Promise<DispatchLog[]> => {
    const response = await client.get<DispatchLog[]>('/dispatch-logs', {
      params: filters,
    });
    return response.data;
  },

  /**
   * Get SLA metrics
   */
  getSLAMetrics: async (
    startDate?: string,
    endDate?: string
  ): Promise<SLAMetrics> => {
    const response = await client.get<SLAMetrics>('/sla/metrics', {
      params: { startDate, endDate },
    });
    return response.data;
  },

  /**
   * Get analytics
   */
  getAnalytics: async (
    startDate?: string,
    endDate?: string
  ): Promise<any> => {
    const response = await client.get<any>('/analytics', {
      params: { startDate, endDate },
    });
    return response.data;
  },

  /**
   * Update platform config
   */
  updateConfig: async (config: Record<string, any>): Promise<void> => {
    await client.post('/config', config);
  },
};



