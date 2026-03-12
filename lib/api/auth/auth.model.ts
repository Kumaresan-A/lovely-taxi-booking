import jwt from "jsonwebtoken";

import type {
  ILoginRequest,
  ILoginResponse,
  IRegisterRequest,
  IRegisterResponse,
  IUser,
} from "@/src/types/api/authApi.types";

import { FEATURE_FLAGS } from "../../../config/featureFlag.constant";
import { handleDatabaseError } from "../../utils/databaseErrors";
import { db } from "../db/connection";
import {
  createUser,
  findUserByEmail,
  verifyPassword,
} from "../user/user.model";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is required");
}

export const login = async ({
  email,
  password,
}: ILoginRequest): Promise<ILoginResponse> => {
  try {
    const user = await findUserByEmail(email);

    if (!user) {
      const error = new Error(
        "No account found with this email. Please check your email or register for a new account.",
      );
      (error as any).status = 400;
      throw error;
    }

    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) {
      const error = new Error(
        "The password you entered is incorrect. Please try again.",
      );
      (error as any).status = 400;
      throw error;
    }

    let token = "";
    if (FEATURE_FLAGS.USE_JWT_TOKEN) {
      token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
        expiresIn: "1h",
      });
    }

    // Convert dates to ISO strings and ensure all required fields are present
    const userResponse: Omit<IUser, "password"> = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      created_at:
        typeof user.created_at === "string"
          ? user.created_at
          : user.created_at.toISOString(),
      updated_at:
        typeof user.updated_at === "string"
          ? user.updated_at
          : user.updated_at.toISOString(),
    };

    return {
      user: userResponse,
      token,
    };
  } catch (error: any) {
    throw handleDatabaseError(error, "login");
  }
};

export const register = async (
  userData: IRegisterRequest,
): Promise<IRegisterResponse> => {
  try {
    const newUser = await createUser(userData);

    if (!newUser) {
      throw new Error("Failed to create user: No user was returned");
    }

    // Ensure all required fields are present and properly formatted
    const userResponse: IRegisterResponse = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      created_at:
        typeof newUser.created_at === "string"
          ? newUser.created_at
          : newUser.created_at.toISOString(),
      updated_at:
        typeof newUser.updated_at === "string"
          ? newUser.updated_at
          : newUser.updated_at.toISOString(),
    };

    return userResponse;
  } catch (error: any) {
    throw handleDatabaseError(error, "register");
  }
};

export const getUserById = async (
  id: string | number,
): Promise<IUser | null> => {
  try {
    const userId = typeof id === "string" ? parseInt(id, 10) : id;
    if (isNaN(userId)) {
      return null;
    }

    const user = await db.query.users.findFirst({
      where: (users, { eq }) => eq(users.id, userId),
      columns: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        created_at: true,
        updated_at: true,
        password: true,
      },
    });

    if (!user) return null;

    return {
      ...user,
      password: "",
      created_at:
        typeof user.created_at === "string"
          ? user.created_at
          : user.created_at.toISOString(),
      updated_at:
        typeof user.updated_at === "string"
          ? user.updated_at
          : user.updated_at.toISOString(),
    } as IUser;
  } catch (error: any) {
    throw handleDatabaseError(error, "getUserById");
  }
};
