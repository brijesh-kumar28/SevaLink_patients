import { createHttpClient } from './http';
import { API_ENDPOINTS } from '@sevalink/config';

const client = createHttpClient(API_ENDPOINTS.PATIENT);

export interface EmergencyBooking {
  patientLocation: {
    lat: number;
    lng: number;
    address?: string;
  };
  emergencyType: string;
  description?: string;
  hospitalId?: string;
  ambulanceId?: string;
}

export interface Emergency {
  id: string;
  patientId: string;
  hospitalId: string;
  ambulanceId?: string;
  status: 'pending' | 'assigned' | 'dispatched' | 'arrived' | 'in_transit' | 'completed' | 'cancelled';
  emergencyType: string;
  description?: string;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  emergencyId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  method?: string;
}

export interface Review {
  id: string;
  emergencyId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export const patientApi = {
  /**
   * Create emergency booking
   */
  createEmergency: async (data: EmergencyBooking): Promise<Emergency> => {
    const response = await client.post<Emergency>('/emergencies', data);
    return response.data;
  },

  /**
   * Get emergency by ID
   */
  getEmergency: async (id: string): Promise<Emergency> => {
    const response = await client.get<Emergency>(`/emergencies/${id}`);
    return response.data;
  },

  /**
   * Get patient emergencies
   */
  getEmergencies: async (): Promise<Emergency[]> => {
    const response = await client.get<Emergency[]>('/emergencies');
    return response.data;
  },

  /**
   * Cancel emergency
   */
  cancelEmergency: async (id: string): Promise<void> => {
    await client.post(`/emergencies/${id}/cancel`);
  },

  /**
   * Get suggested hospitals
   */
  getSuggestedHospitals: async (lat: number, lng: number): Promise<any[]> => {
    const response = await client.get<any[]>('/hospitals/suggested', {
      params: { lat, lng },
    });
    return response.data;
  },

  /**
   * Get available ambulances
   */
  getAvailableAmbulances: async (
    hospitalId: string,
    lat: number,
    lng: number
  ): Promise<any[]> => {
    const response = await client.get<any[]>('/ambulances/available', {
      params: { hospitalId, lat, lng },
    });
    return response.data;
  },

  /**
   * Process payment
   */
  processPayment: async (
    emergencyId: string,
    amount: number,
    method: string
  ): Promise<Payment> => {
    const response = await client.post<Payment>('/payments', {
      emergencyId,
      amount,
      method,
    });
    return response.data;
  },

  /**
   * Submit review
   */
  submitReview: async (
    emergencyId: string,
    rating: number,
    comment?: string
  ): Promise<Review> => {
    const response = await client.post<Review>('/reviews', {
      emergencyId,
      rating,
      comment,
    });
    return response.data;
  },
};



