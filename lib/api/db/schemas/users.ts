import { z } from 'zod';
import { users } from '../tables/users';

// Base schema for user validation
export const userSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Must be a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  resetToken: z.string().nullable().optional(),
  resetTokenExpiry: z.date().nullable().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Schema for inserting a user
export const insertUserSchema = userSchema.pick({
  name: true,
  email: true,
  password: true,
});

export type NewUser = z.infer<typeof userSchema>;

// Schema for selecting a user (excludes sensitive data)
export const selectUserSchema = userSchema.pick({
  id: true,
  name: true,
  email: true,
  createdAt: true,
  updatedAt: true,
});

// Schema for updating a user
export const updateUserSchema = userSchema.partial().pick({
  name: true,
  email: true,
  password: true,
});
