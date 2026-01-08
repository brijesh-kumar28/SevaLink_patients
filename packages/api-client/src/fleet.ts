import { createHttpClient } from './http';
import { API_ENDPOINTS } from '@sevalink/config';

const client = createHttpClient(API_ENDPOINTS.FLEET);

export interface FleetEmergency {
  id: string;
  patientId: string;
  hospitalId: string;
  ambulanceId?: string;
  status: string;
  emergencyType: string;
  location: {
    lat: number;
    lng: number;
  };
  createdAt: string;
}

export interface DispatchOffer {
  id: string;
  emergencyId: string;
  ambulanceId: string;
  driverId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export const fleetApi = {
  /**
   * Get active emergencies
   */
  getActiveEmergencies: async (): Promise<FleetEmergency[]> => {
    const response = await client.get<FleetEmergency[]>('/emergencies/active');
    return response.data;
  },

  /**
   * Get fleet availability
   */
  getFleetAvailability: async (): Promise<any> => {
    const response = await client.get<any>('/availability');
    return response.data;
  },

  /**
   * Get dispatch offers
   */
  getDispatchOffers: async (): Promise<DispatchOffer[]> => {
    const response = await client.get<DispatchOffer[]>('/dispatch/offers');
    return response.data;
  },

  /**
   * Get earnings
   */
  getEarnings: async (startDate?: string, endDate?: string): Promise<any> => {
    const response = await client.get<any>('/earnings', {
      params: { startDate, endDate },
    });
    return response.data;
  },
};



