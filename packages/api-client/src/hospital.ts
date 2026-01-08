import { createHttpClient } from './http';
import { API_ENDPOINTS } from '@sevalink/config';

const client = createHttpClient(API_ENDPOINTS.HOSPITAL);

export interface HospitalEmergency {
  id: string;
  patientId: string;
  ambulanceId?: string;
  driverId?: string;
  status: string;
  emergencyType: string;
  description?: string;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  eta?: number;
  createdAt: string;
}

export interface Ambulance {
  id: string;
  hospitalId: string;
  driverId?: string;
  vehicleNumber: string;
  status: 'available' | 'dispatched' | 'on_route' | 'arrived' | 'offline';
  currentLocation?: {
    lat: number;
    lng: number;
  };
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  status: 'available' | 'on_trip' | 'offline';
  currentLocation?: {
    lat: number;
    lng: number;
  };
}

export const hospitalApi = {
  /**
   * Get hospital emergencies
   */
  getEmergencies: async (): Promise<HospitalEmergency[]> => {
    const response = await client.get<HospitalEmergency[]>('/emergencies');
    return response.data;
  },

  /**
   * Get emergency by ID
   */
  getEmergency: async (id: string): Promise<HospitalEmergency> => {
    const response = await client.get<HospitalEmergency>(`/emergencies/${id}`);
    return response.data;
  },

  /**
   * Confirm emergency arrival
   */
  confirmArrival: async (id: string): Promise<void> => {
    await client.post(`/emergencies/${id}/arrived`);
  },

  /**
   * Get hospital ambulances
   */
  getAmbulances: async (): Promise<Ambulance[]> => {
    const response = await client.get<Ambulance[]>('/ambulances');
    return response.data;
  },

  /**
   * Get ambulance by ID
   */
  getAmbulance: async (id: string): Promise<Ambulance> => {
    const response = await client.get<Ambulance>(`/ambulances/${id}`);
    return response.data;
  },

  /**
   * Get hospital drivers
   */
  getDrivers: async (): Promise<Driver[]> => {
    const response = await client.get<Driver[]>('/drivers');
    return response.data;
  },

  /**
   * Get driver by ID
   */
  getDriver: async (id: string): Promise<Driver> => {
    const response = await client.get<Driver>(`/drivers/${id}`);
    return response.data;
  },

  /**
   * Get billing reports
   */
  getBillingReports: async (startDate?: string, endDate?: string): Promise<any[]> => {
    const response = await client.get<any[]>('/billing/reports', {
      params: { startDate, endDate },
    });
    return response.data;
  },
};



