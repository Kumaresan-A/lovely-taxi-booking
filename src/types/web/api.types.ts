export interface ApiResponse<T> {
  data: {
    success: boolean;
    data: T[];
    pagination?: {
      total: number;
      totalPages: number;
    };
    error?: string;
  };
}
