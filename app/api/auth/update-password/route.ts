import { NextResponse } from 'next/server';

import { updatePassword } from '@/lib/api/auth/auth.controller';
import type { ErrorResponse} from '@/lib/utils/errorHandlers';
import { isErrorWithMessage } from '@/lib/utils/errorHandlers';

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const result = await updatePassword(data);

    return NextResponse.json(result, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = isErrorWithMessage(error) ? error.message : 'An unknown error occurred';
    const statusCode = isErrorWithMessage(error) && error.status ? error.status : 500;

    const errorResponse: ErrorResponse = {
      success: false,
      message: errorMessage,
      error: errorMessage,
    };

    if (process.env.NODE_ENV === 'development' && isErrorWithMessage(error) && error.stack) {
      errorResponse.stack = error.stack;
    }

    return NextResponse.json(errorResponse, { status: statusCode });
  }
}
