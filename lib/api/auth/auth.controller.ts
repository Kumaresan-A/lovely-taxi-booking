import {
  ILoginRequest,
  ILoginResponse,
  IRegisterRequest,
  IRegisterResponse,
  IUpdatePasswordRequest,
  IUpdatePasswordResponse
} from '@/src/types/api/authApi.types';
import { findUserByEmail, updatePassword as updateUserPassword, verifyPassword } from '../user/user.model';
import { getUserById, login as loginModel, register as registerModel } from './auth.model';

export const login = async (loginData: ILoginRequest): Promise<ILoginResponse> => {
  const { email, password } = loginData;

  if (!email || !password) {
    const error = new Error('Email and password are required');
    (error as any).status = 400;
    throw error;
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    const error = new Error('Please enter a valid email address');
    (error as any).status = 400;
    throw error;
  }

  // Password length validation
  if (password.length < 6) {
    const error = new Error('Password must be at least 6 characters long');
    (error as any).status = 400;
    throw error;
  }

  return await loginModel({ email, password });
};

export const register = async (userData: IRegisterRequest): Promise<IRegisterResponse> => {
  const { name, email, password, phone } = userData;

  // Required field validation
  if (!name || !email || !password || !phone) {
    const error = new Error('All fields are required');
    (error as any).status = 400;
    throw error;
  }

  // Name validation
  if (name.length < 2) {
    const error = new Error('Name must be at least 2 characters long');
    (error as any).status = 400;
    throw error;
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    const error = new Error('Please enter a valid email address');
    (error as any).status = 400;
    throw error;
  }

  // Password validation
  if (password.length < 6) {
    const error = new Error('Password must be at least 6 characters long');
    (error as any).status = 400;
    throw error;
  }

  // Phone number validation (basic)
  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(phone)) {
    const error = new Error('Please enter a valid phone number');
    (error as any).status = 400;
    throw error;
  }

  // Check if user already exists
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    const error = new Error('This email address is already registered. Please try login.');
    (error as any).status = 409;
    throw error;
  }

  return await registerModel(userData);
};

export { getUserById } from './auth.model';

export const updatePassword = async (data: IUpdatePasswordRequest): Promise<IUpdatePasswordResponse> => {
  const { userId, currentPassword, newPassword, confirmNewPassword } = data;

  // Validate input
  if (!currentPassword || !newPassword || !confirmNewPassword) {
    const error = new Error('All fields are required');
    (error as any).status = 400;
    throw error;
  }

  // Check if new passwords match
  if (newPassword !== confirmNewPassword) {
    const error = new Error('New passwords do not match');
    (error as any).status = 400;
    throw error;
  }

  // Check password strength
  if (newPassword.length < 6) {
    const error = new Error('New password must be at least 6 characters long');
    (error as any).status = 400;
    throw error;
  }

  // Get user from database
  const user = await getUserById(userId);
  if (!user) {
    const error = new Error('User not found');
    (error as any).status = 404;
    throw error;
  }

  // Verify current password
  const isPasswordValid = await verifyPassword(currentPassword, user.password);
  if (!isPasswordValid) {
    const error = new Error('Current password is incorrect');
    (error as any).status = 401;
    throw error;
  }

  // Update password
  await updateUserPassword(userId, newPassword);

  return {
    success: true,
    message: 'Password updated successfully',
  };
};
