import z from "zod";

import { USER_ROLES, USER_STATUS } from "../../constants/rolesAndPermissions";

// Create schema with password required
export const createUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 characters"),
  role: z.enum([
    USER_ROLES.ADMIN,
    USER_ROLES.DRIVER,
    USER_ROLES.CUSTOMER,
    USER_ROLES.OWNER,
  ] as const),
  status: z.enum([
    USER_STATUS.ACTIVE,
    USER_STATUS.IN_ACTIVE,
    USER_STATUS.SUSPENDED,
  ] as const),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Update schema with password optional
export const updateUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 characters"),
  role: z.enum([
    USER_ROLES.ADMIN,
    USER_ROLES.DRIVER,
    USER_ROLES.CUSTOMER,
    USER_ROLES.OWNER,
  ] as const),
  status: z.enum([
    USER_STATUS.ACTIVE,
    USER_STATUS.IN_ACTIVE,
    USER_STATUS.SUSPENDED,
  ] as const),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .or(z.literal("")) // Allow empty string
    .optional() // Allow undefined
    .transform((val) => (val === "" ? undefined : val)), // Convert empty string to undefined
});
