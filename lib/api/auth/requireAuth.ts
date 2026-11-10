import { getServerSession } from "next-auth/next";
import { type NextRequest, NextResponse } from "next/server";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getAuthenticatedUserId } from "@/lib/auth";
import { getUserById } from "./auth.model";

/**
 * Require authentication for API routes.
 * Supports both Bearer token and NextAuth.js session authentication.
 *
 * @param request - The Next.js request object (optional for backward compatibility)
 * @returns User object if authenticated, or error response if unauthorized
 */
export async function requireAuth(request?: NextRequest) {
  let userId: number | null = null;

  // Try Bearer token authentication first if request is provided
  if (request) {
    userId = getAuthenticatedUserId(request);
  }

  // If no Bearer token or no request, try NextAuth.js session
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

  // Return the user object for downstream use
  return { user };
}
