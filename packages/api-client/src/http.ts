import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';

export interface ApiError {
  message: string;
  status: number;
  data?: unknown;
}

/**
 * Create HTTP client with auth headers
 */
export function createHttpClient(baseURL: string): AxiosInstance {
  const client = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Add auth token to requests
  client.interceptors.request.use((config) => {
    const token = typeof window !== 'undefined' 
      ? localStorage.getItem('auth_token') 
      : null;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  });

  // Handle errors centrally
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const apiError: ApiError = {
        message: error.message || 'An error occurred',
        status: error.response?.status || 500,
        data: error.response?.data,
      };
      
      // Handle 401 - Unauthorized
      if (apiError.status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token');
          window.location.href = '/login';
        }
      }
      
      return Promise.reject(apiError);
    }
  );

  return client;
}



