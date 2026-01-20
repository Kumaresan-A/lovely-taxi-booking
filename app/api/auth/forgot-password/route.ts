import { NextResponse } from 'next/server';

import { handleForgotPassword } from '@/lib/api/auth/auth.controller';
import { isErrorWithMessage } from '@/lib/utils/errorHandlers';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    const result = await handleForgotPassword(email);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: unknown) {
    const errorMessage = isErrorWithMessage(error) ? error.message : 'An error occurred while processing your request. Please try again.';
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

export const dynamic = 'force-dynamic';
