import { IRegisterRequest, IUser } from '@/src/types/api/authApi.types';
import bcrypt from 'bcryptjs';
import pool from '../db/connection';

export const createUser = async (userData: IRegisterRequest): Promise<IUser> => {
  const { name, email, phone, password } = userData;

  // Hash the password
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  const [result] = await pool.query(
    'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
    [name, email, phone, hashedPassword]
  );

  const [users]: any[] = await pool.query('SELECT * FROM users WHERE id = ?', [(result as any).insertId]);
  return users[0];
};

export const findUserByEmail = async (email: string): Promise<IUser | null> => {
  const [users]: any[] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return users[0] || null;
};

export const verifyPassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};

export const updatePassword = async (userId: number, newPassword: string): Promise<void> => {
  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    
    await pool.query(
      'UPDATE users SET password = ?, updated_at = NOW() WHERE id = ?',
      [hashedPassword, userId]
    );
  } catch (error) {
    console.error('Error updating password:', error);
    throw new Error('Failed to update password');
  }
};
