import { db } from '@/lib/api/db/connection';
import { users } from '@/lib/api/db/schema';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    try {
      await db.select().from(users).limit(1);
    } catch (dbError) {
      throw new Error(`Database connection failed: ${dbError instanceof Error ? dbError.message : 'Unknown error'}`);
    }

    const allUsers = await db.select().from(users);

    return NextResponse.json({
      success: true,
      data: allUsers,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch users',
        error: process.env.NODE_ENV === 'development' ? errorMessage : undefined
      },
      { status: 500 }
    );
  }
}
