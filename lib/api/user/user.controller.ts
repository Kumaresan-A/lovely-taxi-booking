import { z } from 'zod';
import { createUser } from './user.model';
import { db } from '../db/connection';
import { users } from '../db/schema';
import type { IUserRole } from '@/src/types/api/authApi.types';

// Define validation schema for user creation
const roleEnum = ['admin', 'driver', 'customer'] as const;
const statusEnum = ['active', 'inactive', 'suspended'] as const;

export const createUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  role: z.enum(roleEnum).default('customer'),
  status: z.enum(statusEnum).default('active'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

type CreateUserInput = z.infer<typeof createUserSchema>;

export async function createUserController(userData: CreateUserInput) {
  // Validate request data
  const validation = createUserSchema.safeParse(userData);
  if (!validation.success) {
    const errorMessages = validation.error.issues.map(issue => ({
      field: issue.path.join('.'),
      message: issue.message
    }));
    
    throw {
      status: 400,
      message: 'Validation failed',
      errors: errorMessages
    };
  }

  const { email, phone } = validation.data;

  // Check if user with email already exists
  const existingUserByEmail = await db.query.users.findFirst({
    where: (users, { eq }) => eq(users.email, email)
  });
  
  if (existingUserByEmail) {
    throw {
      status: 409,
      message: 'User with this email already exists'
    };
  }

  // Check if user with phone already exists
  const existingUserByPhone = await db.query.users.findFirst({
    where: (users, { eq }) => eq(users.phone, phone)
  });
  
  if (existingUserByPhone) {
    throw {
      status: 409,
      message: 'User with this phone number already exists'
    };
  }

  // Create the user using the model method
  const userDataWithRole = {
    ...validation.data,
    role: validation.data.role as IUserRole
  };
  
  const newUser = await createUser(userDataWithRole);

  // Don't send back the hashed password
  const { password, ...userWithoutPassword } = newUser;
  
  return userWithoutPassword;
}