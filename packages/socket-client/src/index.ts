import { io, Socket } from 'socket.io-client';
import { API_ENDPOINTS, SOCKET_ROOMS, SOCKET_EVENTS } from '@sevalink/config';

export type SocketEventHandler = (data: any) => void;

class SocketClient {
  private socket: Socket | null = null;
  private connected = false;
  private eventHandlers: Map<string, Set<SocketEventHandler>> = new Map();

  /**
   * Connect to socket server
   */
  connect(token?: string): void {
    if (this.socket?.connected) {
      return;
    }

    this.socket = io(API_ENDPOINTS.WEBSOCKET, {
      auth: token ? { token } : undefined,
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    this.socket.on('connect', () => {
      this.connected = true;
      console.log('Socket connected');
    });

    this.socket.on('disconnect', () => {
      this.connected = false;
      console.log('Socket disconnected');
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  }

  /**
   * Disconnect from socket server
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected = false;
      this.eventHandlers.clear();
    }
  }

  /**
   * Join a room
   */
  joinRoom(room: string): void {
    if (!this.socket?.connected) {
      console.warn('Socket not connected, cannot join room');
      return;
    }
    this.socket.emit('join', room);
  }

  /**
   * Leave a room
   */
  leaveRoom(room: string): void {
    if (!this.socket?.connected) {
      return;
    }
    this.socket.emit('leave', room);
  }

  /**
   * Subscribe to an event
   */
  on(event: string, handler: SocketEventHandler): void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, new Set());
      
      // Register with socket.io
      if (this.socket) {
        this.socket.on(event, (data: any) => {
          const handlers = this.eventHandlers.get(event);
          handlers?.forEach((h) => h(data));
        });
      }
    }
    
    this.eventHandlers.get(event)?.add(handler);
  }

  /**
   * Unsubscribe from an event
   */
  off(event: string, handler?: SocketEventHandler): void {
    if (!handler) {
      // Remove all handlers for this event
      this.eventHandlers.delete(event);
      if (this.socket) {
        this.socket.off(event);
      }
      return;
    }

    const handlers = this.eventHandlers.get(event);
    if (handlers) {
      handlers.delete(handler);
      if (handlers.size === 0) {
        this.eventHandlers.delete(event);
        if (this.socket) {
          this.socket.off(event);
        }
      }
    }
  }

  /**
   * Emit an event
   */
  emit(event: string, data?: any): void {
    if (!this.socket?.connected) {
      console.warn('Socket not connected, cannot emit event');
      return;
    }
    this.socket.emit(event, data);
  }

  /**
   * Check if connected
   */
  isConnected(): boolean {
    return this.connected && this.socket?.connected === true;
  }

  /**
   * Join emergency room
   */
  joinEmergency(emergencyId: string): void {
    this.joinRoom(SOCKET_ROOMS.EMERGENCY(emergencyId));
  }

  /**
   * Join patient room
   */
  joinPatient(patientId: string): void {
    this.joinRoom(SOCKET_ROOMS.PATIENT(patientId));
  }

  /**
   * Join driver room
   */
  joinDriver(driverId: string): void {
    this.joinRoom(SOCKET_ROOMS.DRIVER(driverId));
  }

  /**
   * Join hospital room
   */
  joinHospital(hospitalId: string): void {
    this.joinRoom(SOCKET_ROOMS.HOSPITAL(hospitalId));
  }

  /**
   * Join admin room
   */
  joinAdmin(): void {
    this.joinRoom(SOCKET_ROOMS.ADMIN);
  }
}

// Singleton instance
let socketInstance: SocketClient | null = null;

export function getSocketClient(): SocketClient {
  if (!socketInstance) {
    socketInstance = new SocketClient();
  }
  return socketInstance;
}

// Export convenience functions
export const socketClient = getSocketClient();

// Re-export socket events and rooms for convenience
export { SOCKET_EVENTS, SOCKET_ROOMS } from '@sevalink/config';

