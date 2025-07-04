import { login } from '@/lib/api/models/auth.model';
import { NextResponse } from 'next/server';

// Type for error response
interface ErrorResponse {
  success: boolean;
  message: string;
  error?: string;
  stack?: string;
}

// Type guard for error objects
const isErrorWithMessage = (error: unknown): error is { message: string; stack?: string } => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as { message: unknown }).message === 'string'
  );
};

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: 'Email and password are required',
        },
        { status: 400 }
      );
    }

    const result = await login({ email, password });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: unknown) {
    const errorMessage = isErrorWithMessage(error) ? error.message : 'An unknown error occurred';

    return NextResponse.json(
      {
        success: false,
        message: errorMessage,
        error: errorMessage,
      },
      { status: 401 }
    );
  }
}
