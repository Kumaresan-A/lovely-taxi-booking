import { NextResponse } from 'next/server';

import { register } from '@/lib/api/auth/auth.controller';
import { isErrorWithMessage } from '@/lib/utils/errorHandlers';

export async function POST(request: Request) {
  try {
    const userData = await request.json();
    const result = await register(userData);
    return NextResponse.json(result, { status: 201 });
  } catch (error: unknown) {
    const errorMessage = isErrorWithMessage(error) ? error.message : 'Registration failed';
    const statusCode = isErrorWithMessage(error) && error.status ? error.status : 500;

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
