import { and, eq, like, or } from "drizzle-orm";
import { NextResponse } from "next/server";

import { db } from "@/lib/api/db/connection";
import { users } from "@/lib/api/db/tables/users.table";
import { createUserController } from "@/lib/api/user/user.controller";

import { requireAuth } from "../../../../lib/api/auth/requireAuth";
import { CustomCLogs } from "../../../../lib/helpers/logs.helpers";
import {
  driverTripStatuses,
  userRoles,
  userStatuses,
  type DriverTripStatus,
  type UserRole,
  type UserStatus,
} from "../../../../src/types/api/userApi.types";

// Define types for query parameters
interface UserQueryParams {
  page?: string;
  limit?: string;
  search?: string;
  role?: string;
  status?: string;
  trip_status?: string;
  isActive?: string;
}

export async function GET(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    // Test database connection
    try {
      await db.select().from(users).limit(1);
    } catch (dbError) {
      throw new Error(
        `Database connection failed: ${dbError instanceof Error ? dbError.message : "Unknown error"}`,
      );
    }

    // Parse query parameters
    const { searchParams } = new URL(request.url);
    const {
      page = "1",
      limit = "10",
      search = "",
      role = "",
      status = "",
      trip_status = "",
      isActive = "",
    } = Object.fromEntries(
      searchParams.entries(),
    ) as unknown as UserQueryParams;

    // Convert page and limit to numbers
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const offset = (pageNum - 1) * limitNum;

    // Build the query
    let query = db.select().from(users).$dynamic();

    // Build where conditions
    const conditions = [];

    // Apply search filter
    if (search) {
      const searchTerm = `%${search}%`;
      conditions.push(
        or(
          like(users.name, searchTerm),
          like(users.email, searchTerm),
          like(users.phone, searchTerm),
        ),
      );
    }

    // Apply role filter
    if (role && userRoles.includes(role as UserRole)) {
      conditions.push(eq(users.role, role as UserRole));
    }

    // Apply status filter
    if (status && userStatuses.includes(status as UserStatus)) {
      conditions.push(eq(users.status, status as UserStatus));
    }

    // Apply trip_status filter
    if (
      trip_status &&
      driverTripStatuses.includes(trip_status as DriverTripStatus)
    ) {
      conditions.push(eq(users.trip_status, trip_status as DriverTripStatus));
    }

    // Apply isActive filter
    if (isActive === "true" || isActive === "false") {
      conditions.push(eq(users.isActive, isActive === "true"));
    }

    // Apply all conditions
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // Get total count for pagination (clone the query to avoid modifying the original)
    const countResult = await query;
    const totalCount = countResult.length;

    // Apply pagination
    query = query.limit(limitNum).offset(offset);

    // Execute the query
    const result = await query;

    return NextResponse.json({
      success: true,
      data: result,
      pagination: {
        total: totalCount,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(totalCount / limitNum),
      },
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch users",
        error:
          process.env.NODE_ENV === "development" ? errorMessage : undefined,
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const requestData = await request.json();
    const newUser = await createUserController(requestData);

    return NextResponse.json(
      {
        success: true,
        data: newUser,
        message: "User created successfully!",
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Error creating user:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create user",
        ...(process.env.NODE_ENV === "development" && {
          error: error.message,
          stack: error.stack,
        }),
        ...(error.errors && { errors: error.errors }),
      },
      { status: error.status || 500 },
    );
  }
}

export async function PUT(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const { id, ...userData } = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, message: "User ID is required" },
        { status: 400 },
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
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    try {
      // Extract only the fields we want to update
      const { _created_at, _updated_at, ...updateData } = userData;

      // Update the user
      await db
        .update(users)
        .set({
          ...updateData,
          is_active: userData.status === "active",
          // Let the database handle the updated_at timestamp
        })
        .where(eq(users.id, Number(id)));

      // Fetch the updated user
      const [updatedUser] = await db
        .select()
        .from(users)
        .where(eq(users.id, Number(id)));

      // Format dates to ISO strings manually
      const formattedUser = {
        ...updatedUser,
        created_at:
          updatedUser.created_at instanceof Date
            ? updatedUser.created_at.toISOString()
            : updatedUser.created_at,
        updated_at:
          updatedUser.updated_at instanceof Date
            ? updatedUser.updated_at.toISOString()
            : updatedUser.updated_at,
      };

      return NextResponse.json({
        success: true,
        data: formattedUser,
      });
    } catch (updateError) {
      console.error("Detailed update error:", {
        error: updateError,
        userData,
        errorStack:
          updateError instanceof Error ? updateError.stack : undefined,
      });
      throw updateError;
    }
  } catch (error) {
    CustomCLogs("Error updating user:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "User ID is required" },
        { status: 400 },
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
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    // Delete the user
    await db.delete(users).where(eq(users.id, Number(id)));

    return NextResponse.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    CustomCLogs("Error deleting user:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
