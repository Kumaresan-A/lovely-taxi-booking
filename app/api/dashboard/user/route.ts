import { db } from '@/lib/api/db/connection';
import { users } from '@/lib/api/db/schema';
import { createUserController } from '@/lib/api/user/user.controller';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { CustomCLogs } from '../../../../lib/helpers/logs.helpers';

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

export async function POST(request: Request) {
  try {
    const requestData = await request.json();
    const newUser = await createUserController(requestData);

    return NextResponse.json(
      {
        success: true,
        data: newUser,
        message: 'User created successfully!'
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating user:', error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Failed to create user',
        ...(process.env.NODE_ENV === 'development' && {
          error: error.message,
          stack: error.stack
        }),
        ...(error.errors && { errors: error.errors })
      },
      { status: error.status || 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...userData } = await request.json();

    console.log('request data', { id, ...userData })

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'User ID is required' },
        { status: 400 }
      );
    }

    // First fetch the user to check if they exist
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, Number(id)))
      .limit(1);

    if (!existingUser) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    try {
      // Extract only the fields we want to update
      const { created_at, updated_at, ...updateData } = userData;

      // Update the user
      await db
        .update(users)
        .set({
          ...updateData,
          is_active: userData.status === 'active',
          // Let the database handle the updated_at timestamp
        })
        .where(eq(users.id, Number(id)));

      // Fetch the updated user
      const [updatedUser] = await db
        .select()
        .from(users)
        .where(eq(users.id, Number(id)));

      // Log the raw user data before sending response
      console.log('Raw updated user data:', JSON.stringify(updatedUser, null, 2));

      // Format dates to ISO strings manually
      const formattedUser = {
        ...updatedUser,
        created_at: updatedUser.created_at instanceof Date
          ? updatedUser.created_at.toISOString()
          : updatedUser.created_at,
        updated_at: updatedUser.updated_at instanceof Date
          ? updatedUser.updated_at.toISOString()
          : updatedUser.updated_at
      };

      return NextResponse.json({
        success: true,
        data: formattedUser,
      });
    } catch (updateError) {
      console.error('Detailed update error:', {
        error: updateError,
        userData,
        errorStack: updateError instanceof Error ? updateError.stack : undefined
      });
      throw updateError;
    }
  } catch (error) {
    CustomCLogs('Error updating user:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'User ID is required' },
        { status: 400 }
      );
    }

    // First fetch the user to check if they exist
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, Number(id)))
      .limit(1);

    if (!existingUser) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    // Delete the user
    await db
      .delete(users)
      .where(eq(users.id, Number(id)));

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    CustomCLogs('Error deleting user:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
