import jwt, { type SignOptions } from "jsonwebtoken";
import type { NextRequest } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET;

if (!JWT_SECRET) {
  throw new Error(
    "JWT_SECRET or NEXTAUTH_SECRET environment variable is required",
  );
}

const SECRET = JWT_SECRET as string;

export interface JwtPayload {
  id: number | string;
  email: string;
}

/**
 * Verify a JWT token and return its payload
 * @param token - The JWT token to verify
 * @returns The decoded payload or null if invalid
 */
export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, SECRET);
    return decoded as JwtPayload;
  } catch {
    return null;
  }
}

/**
 * Extract and verify the user ID from the Authorization header
 * @param request - The Next.js request object
 * @returns The user ID from the token or null if invalid
 */
export function getAuthenticatedUserId(request: NextRequest): number | null {
  const authHeader = request.headers.get("authorization");

  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.substring(7);
  const decoded = verifyToken(token);

  if (!decoded) {
    return null;
  }

  // Convert string ID to number if needed
  return typeof decoded.id === "string"
    ? parseInt(decoded.id, 10)
    : (decoded.id as number);
}

/**
 * Generate a JWT token for a user
 * @param payload - The payload to include in the token
 * @param expiresIn - Token expiry time (default: 7 days)
 * @returns The signed JWT token
 */
export function generateToken(
  payload: JwtPayload,
  expiresIn: string | number = "7d",
): string {
  return jwt.sign(payload, SECRET, { expiresIn } as SignOptions);
}
