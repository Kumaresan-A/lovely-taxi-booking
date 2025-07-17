import { login } from '@/lib/api/auth/auth.controller';
import { NextResponse } from 'next/server';

import { isErrorWithMessage } from '@/lib/utils/errorHandlers';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const result = await login({ email, password });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: unknown) {
    const errorMessage = isErrorWithMessage(error) ? error.message : 'An unknown error occurred';
    const statusCode = isErrorWithMessage(error) && error.status ? error.status : 401;

    return NextResponse.json(
      {
        success: false,
        message: errorMessage,
        error: errorMessage,
      },
      { status: statusCode }
    );
  }
}
