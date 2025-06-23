import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

const API_BASE_URL = '/api';

// Create axios instance with default config
const createAxiosInstance = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 seconds
  });

  return instance;
};

// Handle request interceptor
const setupRequestInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    (config) => {
      // You can add auth token here if needed
      // const token = localStorage.getItem('token');
      // if (token) {
      //   config.headers.Authorization = `Bearer ${token}`;
      // }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
};

// Handle error responses
const handleError = (error: AxiosError): string => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const { status, data } = error.response as { status: number; data: any };

    if (status === 401) {
      // Handle unauthorized
      // router.push('/login');
      return 'Unauthorized access';
    }


    if (status === 404) {
      return 'The requested resource was not found';
    }

    if (status >= 500) {
      return 'A server error occurred. Please try again later.';
    }

    return data?.message || 'An error occurred';
  } else if (error.request) {
    // The request was made but no response was received
    return 'No response from server. Please check your connection.';
  } else {
    // Something happened in setting up the request that triggered an Error
    return error.message || 'An error occurred';
  }
};

// Setup response interceptor
const setupResponseInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      return response.data;
    },
    (error: AxiosError) => {
      const errorMessage = handleError(error);
      return Promise.reject(errorMessage);
    }
  );
};

// Create and configure axios instance
const createApiClient = () => {
  const instance = createAxiosInstance();
  setupRequestInterceptor(instance);
  setupResponseInterceptor(instance);

  return {
    get: <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
      return instance.get(url, config);
    },

    post: <T>(
      url: string,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      return instance.post(url, data, config);
    },

    put: <T>(
      url: string,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      return instance.put(url, data, config);
    },

    delete: <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
      return instance.delete(url, config);
    },

    patch: <T>(
      url: string,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      return instance.patch(url, data, config);
    },
  };
};

export const apiClient = createApiClient();
