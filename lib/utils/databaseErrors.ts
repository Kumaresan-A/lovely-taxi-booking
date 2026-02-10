// Database error handling utilities
export class DatabaseError extends Error {
  public status: number;
  public originalError?: any;

  constructor(
    message: string = "Database operation failed",
    originalError?: any,
  ) {
    super(message);
    this.name = "DatabaseError";
    this.status = 500;
    this.originalError = originalError;
  }
}

// Standard error messages for different scenarios
export const ERROR_MESSAGES = {
  DATABASE_CONNECTION:
    "We are experiencing technical difficulties. Please try again in a few moments.",
  INVALID_CREDENTIALS:
    "The email or password you entered is incorrect. Please try again.",
  USER_NOT_FOUND:
    "No account found with this email. Please check your email or register for a new account.",
  VALIDATION_ERROR: "Please check your input and try again.",
  EMAIL_REQUIRED: "Email is required.",
  PASSWORD_REQUIRED: "Password is required.",
  INVALID_EMAIL: "Please enter a valid email address.",
  PASSWORD_TOO_SHORT: "Password must be at least 6 characters long.",
  EMAIL_EXISTS: "This email address is already registered. Please try login.",
  PHONE_EXISTS:
    "This phone number is already registered. Please use a different number.",
  UNEXPECTED_ERROR: "An unexpected error occurred. Please try again.",
};

// Function to handle database errors consistently
export const handleDatabaseError = (
  error: any,
  context: string = "database operation",
): DatabaseError => {
  // Log the actual error for debugging
  console.error(`Database error in ${context}:`, error);

  // Check if it's a connection error
  if (
    error.code === "ECONNREFUSED" ||
    error.code === "ENOTFOUND" ||
    error.code === "ETIMEDOUT" ||
    error.message?.includes("connect") ||
    error.message?.includes("connection")
  ) {
    return new DatabaseError(ERROR_MESSAGES.DATABASE_CONNECTION, error);
  }

  // Check for other common database errors
  if (error.code === "ER_NO_SUCH_TABLE") {
    return new DatabaseError(
      "Database configuration error. Please contact support.",
      error,
    );
  }

  if (error.code === "ER_ACCESS_DENIED_ERROR") {
    return new DatabaseError(
      "Database access error. Please contact support.",
      error,
    );
  }

  // Generic database error
  return new DatabaseError(ERROR_MESSAGES.DATABASE_CONNECTION, error);
};

// Function to check if an error is a database error
export const isDatabaseError = (error: unknown): error is DatabaseError => {
  return error instanceof DatabaseError;
};
