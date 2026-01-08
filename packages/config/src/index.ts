/**
 * Domain and route configuration
 */

export const DOMAINS = {
  LANDING: 'www.sevalink.com',
  PATIENT: 'patient.sevalink.com',
  HOSPITAL: 'hospital.sevalink.com',
  FLEET: 'fleet.sevalink.com',
  DRIVER: 'driver.sevalink.com',
  ADMIN: 'admin.sevalink.com',
} as const;

export const API_ENDPOINTS = {
  PATIENT: process.env.NEXT_PUBLIC_PATIENT_API_URL || 'http://localhost:3001',
  HOSPITAL: process.env.NEXT_PUBLIC_HOSPITAL_API_URL || 'http://localhost:3002',
  FLEET: process.env.NEXT_PUBLIC_FLEET_API_URL || 'http://localhost:3003',
  DRIVER: process.env.NEXT_PUBLIC_DRIVER_API_URL || 'http://localhost:3004',
  ADMIN: process.env.NEXT_PUBLIC_ADMIN_API_URL || 'http://localhost:3005',
  WEBSOCKET: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3006',
} as const;

export const ROUTES = {
  LANDING: {
    HOME: '/',
  },
  PATIENT: {
    HOME: '/',
    BOOKING: '/booking',
    TRACKING: '/tracking/:id',
    PAYMENT: '/payment/:id',
    REVIEW: '/review/:id',
    HISTORY: '/history',
  },
  HOSPITAL: {
    HOME: '/',
    DASHBOARD: '/dashboard',
    EMERGENCIES: '/emergencies',
    AMBULANCES: '/ambulances',
    DRIVERS: '/drivers',
    BILLING: '/billing',
  },
  FLEET: {
    HOME: '/',
    EMERGENCIES: '/emergencies',
    AVAILABILITY: '/availability',
    DISPATCH: '/dispatch',
    EARNINGS: '/earnings',
  },
  DRIVER: {
    HOME: '/',
    OFFERS: '/offers',
    ACTIVE: '/active',
    HISTORY: '/history',
  },
  ADMIN: {
    HOME: '/',
    EMERGENCIES: '/emergencies',
    DISPATCH_LOGS: '/dispatch-logs',
    SLA: '/sla',
    ANALYTICS: '/analytics',
    CONFIG: '/config',
  },
} as const;

export const SOCKET_ROOMS = {
  EMERGENCY: (id: string) => `emergency:${id}`,
  PATIENT: (id: string) => `patient:${id}`,
  DRIVER: (id: string) => `driver:${id}`,
  HOSPITAL: (id: string) => `hospital:${id}`,
  ADMIN: 'admin',
} as const;

export const SOCKET_EVENTS = {
  // Emergency events
  EMERGENCY_CREATED: 'emergency:created',
  EMERGENCY_UPDATED: 'emergency:updated',
  EMERGENCY_ASSIGNED: 'emergency:assigned',
  EMERGENCY_COMPLETED: 'emergency:completed',
  
  // Ambulance events
  AMBULANCE_DISPATCHED: 'ambulance:dispatched',
  AMBULANCE_ACCEPTED: 'ambulance:accepted',
  AMBULANCE_REJECTED: 'ambulance:rejected',
  AMBULANCE_ARRIVED: 'ambulance:arrived',
  AMBULANCE_LOCATION_UPDATE: 'ambulance:location:update',
  
  // Driver events
  DRIVER_OFFER: 'driver:offer',
  DRIVER_STATUS_UPDATE: 'driver:status:update',
  
  // Hospital events
  HOSPITAL_ALERT: 'hospital:alert',
  HOSPITAL_ETA_UPDATE: 'hospital:eta:update',
} as const;



