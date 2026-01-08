import { createHttpClient } from './http';
import { API_ENDPOINTS } from '@sevalink/config';

const client = createHttpClient(API_ENDPOINTS.DRIVER);

export interface DriverOffer {
  id: string;
  emergencyId: string;
  ambulanceId: string;
  patientLocation: {
    lat: number;
    lng: number;
    address?: string;
  };
  hospitalLocation: {
    lat: number;
    lng: number;
    address?: string;
  };
  emergencyType: string;
  estimatedDistance: number;
  estimatedEarnings: number;
  expiresAt: string;
}

export interface ActiveTrip {
  id: string;
  emergencyId: string;
  status: 'en_route_patient' | 'arrived_patient' | 'en_route_hospital' | 'arrived_hospital' | 'completed';
  patientLocation: {
    lat: number;
    lng: number;
  };
  hospitalLocation: {
    lat: number;
    lng: number;
  };
  currentLocation?: {
    lat: number;
    lng: number;
  };
}

export const driverApi = {
  /**
   * Get pending offers
   */
  getOffers: async (): Promise<DriverOffer[]> => {
    const response = await client.get<DriverOffer[]>('/offers');
    return response.data;
  },

  /**
   * Accept offer
   */
  acceptOffer: async (offerId: string): Promise<void> => {
    await client.post(`/offers/${offerId}/accept`);
  },

  /**
   * Reject offer
   */
  rejectOffer: async (offerId: string): Promise<void> => {
    await client.post(`/offers/${offerId}/reject`);
  },

  /**
   * Get active trip
   */
  getActiveTrip: async (): Promise<ActiveTrip | null> => {
    const response = await client.get<ActiveTrip | null>('/trips/active');
    return response.data;
  },

  /**
   * Update trip status
   */
  updateTripStatus: async (
    tripId: string,
    status: ActiveTrip['status'],
    location?: { lat: number; lng: number }
  ): Promise<void> => {
    await client.post(`/trips/${tripId}/status`, { status, location });
  },

  /**
   * Update location
   */
  updateLocation: async (lat: number, lng: number): Promise<void> => {
    await client.post('/location', { lat, lng });
  },

  /**
   * Get trip history
   */
  getTripHistory: async (): Promise<ActiveTrip[]> => {
    const response = await client.get<ActiveTrip[]>('/trips/history');
    return response.data;
  },
};



