import { login } from "@/lib/api/auth/auth.controller";
import { ERROR_MESSAGES, isDatabaseError } from "@/lib/utils/databaseErrors";
import { isErrorWithMessage } from "@/lib/utils/errorHandlers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const result = await login({ email, password });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: unknown) {
    // Log the full error for debugging
    console.error("Login API error:", error);

    let statusCode = 500;
    let userMessage = ERROR_MESSAGES.UNEXPECTED_ERROR;

    // Handle database errors specifically
    if (isDatabaseError(error)) {
      statusCode = error.status;
      userMessage = error.message;
    }
    // Handle validation and authentication errors
    else if (isErrorWithMessage(error)) {
      statusCode = error.status || 400;
      userMessage = error.message;

      // Map specific error messages to user-friendly ones
      if (error.message.includes("No account found")) {
        userMessage = ERROR_MESSAGES.USER_NOT_FOUND;
      } else if (error.message.includes("password you entered is incorrect")) {
        userMessage = ERROR_MESSAGES.INVALID_CREDENTIALS;
      } else if (error.message.includes("Email and password are required")) {
        userMessage = "Both email and password are required to login.";
      } else if (error.message.includes("valid email")) {
        userMessage = ERROR_MESSAGES.INVALID_EMAIL;
      } else if (error.message.includes("Password must be at least")) {
        userMessage = ERROR_MESSAGES.PASSWORD_TOO_SHORT;
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: userMessage,
        error: userMessage,
      },
      { status: statusCode },
    );
  }
}
