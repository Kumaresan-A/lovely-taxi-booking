import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

import type { IRegisterRequest } from "@/src/types/api/authApi.types";

import { handleDatabaseError } from "../../utils/databaseErrors";
import { db } from "../db/connection";
import { users } from "../db/schema";
import type { User } from "../db/tables/users.table";

export const createUser = async (
  userData: Omit<IRegisterRequest, "confirmPassword">,
): Promise<User> => {
  const { name, email, password, phone, role } = userData;

  try {
    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Insert the new user
    await db.insert(users).values({
      name,
      email,
      phone,
      password: hashedPassword,
      role,
      created_at: new Date(),
      updated_at: new Date(),
    });

    // Fetch the newly created user
    const newUser = await findUserByEmail(email);

    if (!newUser) {
      throw new Error(
        "Failed to create user: Could not retrieve user after creation",
      );
    }

    return newUser;
  } catch (error: any) {
    throw error;
  }
};

export const findUserByEmail = async (email: string): Promise<User | null> => {
  try {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    return user || null;
  } catch (error: any) {
    throw handleDatabaseError(error, "findUserByEmail");
  }
};

export const findUserByPhone = async (phone: string): Promise<User | null> => {
  try {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.phone, phone))
      .limit(1);
    return user || null;
  } catch (error: any) {
    throw handleDatabaseError(error, "findUserByPhone");
  }
};

export const verifyPassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};

export const updatePassword = async (
  userId: number,
  newPassword: string,
): Promise<void> => {
  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    await db
      .update(users)
      .set({
        password: hashedPassword,
        updated_at: new Date(),
      })
      .where(eq(users.id, userId));
  } catch (error) {
    throw error;
  }
};

// Note: Password reset functionality needs to be reimplemented
// as the database schema doesn't have resetToken and resetTokenExpiry fields
// You'll need to add these fields to the database or implement an alternative solution
export const setPasswordResetToken = async (
  _userId: number,
): Promise<{ token: string }> => {
  throw new Error("Password reset functionality not implemented");

  // Implementation example (commented out until database schema is updated):
  /*
  try {
    // Generate a random token
    const token = require('crypto').randomBytes(32).toString('hex');

    // This will fail until you add reset_token and reset_token_expiry to your database schema
    await db.update(users)
      .set({
        reset_token: token,
        reset_token_expiry: new Date(Date.now() + 3600000), // 1 hour from now
        updated_at: new Date()
      })
      .where(eq(users.id, userId));

    return { token };
  } catch (error) {
    throw error;
  }
  */
};
