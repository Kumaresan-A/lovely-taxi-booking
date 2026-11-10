import { getUserById } from "@/lib/api/auth/auth.model";
import { getAuthenticatedUserId } from "@/lib/auth";
import { getServerSession } from "next-auth/next";
import { type NextRequest, NextResponse } from "next/server";
import { authOptions } from "../[...nextauth]/route";

/**
 * GET /api/auth/me
 *
 * Returns the current authenticated user.
 * Supports both NextAuth.js session and Bearer token authentication.
 *
 * Authentication methods (tried in order):
 * 1. Bearer token from Authorization header
 * 2. NextAuth.js session from cookies
 *
 * @returns { user } - Current user data
 * @returns 401 - Unauthorized if no valid authentication
 * @returns 404 - User not found
 * @returns 500 - Internal server error
 */
export async function GET(request: NextRequest) {
  try {
    let userId: number | null = null;

    // Try Bearer token authentication first
    userId = getAuthenticatedUserId(request);

    // If no Bearer token, try NextAuth.js session
    if (!userId) {
      const session = await getServerSession(authOptions);
      if (session?.user?.id) {
        userId =
          typeof session.user.id === "string"
            ? parseInt(session.user.id, 10)
            : (session.user.id as number);
      }
    }

    // If still no user ID, return unauthorized
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    // Fetch user from database
    const user = await getUserById(userId);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
    });
  } catch (error) {
    console.error("Auth verification error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
