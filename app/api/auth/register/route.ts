import { register } from '@/lib/api/models/auth.model';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const userData = await request.json();
    const result = await register(userData);

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message || 'Registration failed',
      },
      { status: error.status || 500 }
    );
  }
}
