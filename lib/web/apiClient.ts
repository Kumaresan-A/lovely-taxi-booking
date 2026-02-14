/* eslint-disable no-duplicate-imports */
import { config } from "@/config";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosResponseHeaders,
  InternalAxiosRequestConfig,
  Method,
} from "axios";
import axios from "axios";

export type IApiClientConfig = {
  apiBaseUrl?: string;
  timeout?: number;
  headers?: Record<string, string>;
  withCredentials?: boolean;
};

export type RequestConfig<T = any> = Omit<
  AxiosRequestConfig<T>,
  "url" | "method" | "data"
>;

export type ApiResponse<T = any> = {
  data: T;
  status: number;
  success: boolean;
  error: string;
  statusText: string;
  headers: AxiosResponseHeaders;
  config: InternalAxiosRequestConfig;
};

class ApiClient {
  private instance: AxiosInstance;

  constructor(clientConfig: IApiClientConfig = {}) {
    this.instance = axios.create({
      baseURL: clientConfig.apiBaseUrl || config.apiBaseUrl || "/api",
      timeout: clientConfig.timeout || 10000,
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
        ...clientConfig.headers,
      },
      withCredentials: clientConfig.withCredentials || false,
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        // You can add auth token here if needed
        // const token = localStorage.getItem('token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
      },
      (error) => {
        return Promise.reject(this.handleError(error));
      },
    );

    // Response interceptor
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => ({
        data: response.data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        config: response.config,
      }),
      (error: unknown) => {
        return Promise.reject(this.handleError(error));
      },
    );
  }

  private handleError(error: unknown): Error {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        // Server responded with a non-2xx status
        const { status, data } = error.response;
        let message = "An error occurred";

        switch (status) {
          case 400:
            message =
              typeof data === "object" && data !== null && "message" in data
                ? String(data.message)
                : "Bad request";
            break;
          case 401:
            message = "Unauthorized access";
            // Handle unauthorized (e.g., redirect to login)
            // router.push('/login');
            break;
          case 403:
            message = "You do not have permission to access this resource";
            break;
          case 404:
            message = "The requested resource was not found";
            break;
          case 500:
            message = "Internal server error";
            break;
          default:
            message =
              typeof data === "object" && data !== null && "message" in data
                ? String(data.message)
                : `Request failed with status code ${status}`;
        }

        return new Error(message);
      } else if (error.request) {
        // Request was made but no response received
        return new Error(
          "No response from server. Please check your connection.",
        );
      }
    }

    // Handle non-Axios errors
    return error instanceof Error
      ? error
      : new Error("An unknown error occurred");
  }

  private async request<T = any>(config: {
    method: Method;
    url: string;
    data?: any;
    config?: RequestConfig;
  }): Promise<ApiResponse<T>> {
    try {
      const response = await this.instance.request<T>({
        ...config.config,
        method: config.method,
        url: config.url,
        data: config.data,
      });
      return response as ApiResponse<T>;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  public get<T = any>(
    url: string,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ method: "GET", url, config });
  }

  public post<T = any, D = any>(
    url: string,
    data?: D,
    config?: RequestConfig<D>,
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ method: "POST", url, data, config });
  }

  public put<T = any, D = any>(
    url: string,
    data?: D,
    config?: RequestConfig<D>,
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ method: "PUT", url, data, config });
  }

  public delete<T = any>(
    url: string,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ method: "DELETE", url, config });
  }

  public patch<T = any, D = any>(
    url: string,
    data?: D,
    config?: RequestConfig<D>,
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ method: "PATCH", url, data, config });
  }
}

// Create a default instance
export const apiClient = new ApiClient();

// Export the class for custom instances if needed
export { ApiClient };
