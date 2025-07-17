// Type guard for error objects with message property
export const isErrorWithMessage = (error: unknown): error is { message: string; stack?: string; status?: number } => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as { message: unknown }).message === 'string'
  );
};

// Type for error response
export interface ErrorResponse {
  success: boolean;
  message: string;
  error?: string;
  stack?: string;
}
