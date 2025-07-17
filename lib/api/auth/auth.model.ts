import { ILoginRequest, ILoginResponse, IRegisterRequest, IRegisterResponse, IUser, IUserRow } from '@/src/types/api/authApi.types';
import jwt from 'jsonwebtoken';
import { RowDataPacket } from 'mysql2';
import { FEATURE_FLAGS } from '../../../config/featureFlag.constant';
import pool from '../db/connection';
import { createUser, findUserByEmail, verifyPassword } from '../user/user.model';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const login = async ({ email, password }: ILoginRequest): Promise<ILoginResponse> => {
  const user = await findUserByEmail(email);

  if (!user) {
    const error = new Error('No account found with this email. Please check your email or register for a new account.');
    (error as any).status = 404;
    throw error;
  }

  const isPasswordValid = await verifyPassword(password, user.password);
  if (!isPasswordValid) {
    const error = new Error('The password you entered is incorrect. Please try again.');
    (error as any).status = 401;
    throw error;
  }

  let token = '';
  if (FEATURE_FLAGS.USE_JWT_TOKEN) {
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
  const newUser = await createUser(userData);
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
