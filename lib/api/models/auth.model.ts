import { ILoginRequest, ILoginResponse, IRegisterRequest, IRegisterResponse, IUser, IUserRow } from '@/src/types/api/authApi.types';
import jwt from 'jsonwebtoken';
import { RowDataPacket } from 'mysql2';
import { FEATURE_FLAGS } from '../../../config/featureFlag.constant';
import pool from '../db/connection';
import { createUser, findUserByEmail, verifyPassword } from './user.model';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const login = async ({ email, password }: ILoginRequest): Promise<ILoginResponse> => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error('No account found with this email. Please check your email or register for a new account.');
  }

  const isPasswordValid = await verifyPassword(password, user.password);
  if (!isPasswordValid) {
    throw new Error('The password you entered is incorrect. Please try again.');
  }

  let token = '';
  if (FEATURE_FLAGS.USE_JWT_TOKEN) {
   // Generate JWT token
  token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
  }

  // Omit password from the response
  const { password: _, ...userWithoutPassword } = user;

  return {
    user: userWithoutPassword,
    token,
  };
};

export const register = async (userData: IRegisterRequest): Promise<IRegisterResponse> => {
  // Check if user already exists
  const existingUser = await findUserByEmail(userData.email);
  if (existingUser) {
    const error = new Error('This email address is already registered. Please try login.');
    (error as any).status = 409; // 409 Conflict
    throw error;
  }

  // Create new user
  const newUser = await createUser(userData);

  // Omit password from the response
  const { password, ...userWithoutPassword } = newUser;

  return userWithoutPassword as IRegisterResponse;
};

export const getUserById = async (id: number): Promise<IUser | null> => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, name, email, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );
    const user = rows[0] as IUserRow | undefined;
    return user ? { ...user, password: '' } : null;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};
