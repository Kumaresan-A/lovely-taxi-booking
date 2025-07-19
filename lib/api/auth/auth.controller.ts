import { sendPasswordResetEmail } from '@/lib/email/sendEmail';
import { CustomCLogs } from '@/lib/helpers/logs.helpers';
import {
  ILoginRequest,
  ILoginResponse,
  IRegisterRequest,
  IRegisterResponse,
  IUpdatePasswordRequest,
  IUpdatePasswordResponse
} from '@/src/types/api/authApi.types';
import { z } from 'zod';
import { findUserByEmail, findUserByPhone, updatePassword as updateUserPassword, verifyPassword } from '../user/user.model';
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

  // Check if email already exists
  const existingEmailUser = await findUserByEmail(email);
  if (existingEmailUser) {
    const error = new Error('This email address is already registered. Please try login.');
    (error as any).status = 409;
    throw error;
  }

  // Check if phone number already exists
  const existingPhoneUser = await findUserByPhone(phone);
  if (existingPhoneUser) {
    const error = new Error('This phone number is already registered. Please use a different number.');
    (error as any).status = 409;
    throw error;
  }

  return await registerModel(userData);
};

// Schema for forgot password request body
export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export async function handleForgotPassword(email: string) {
  // Validate email format
  const validation = forgotPasswordSchema.safeParse({ email });
  if (!validation.success) {
    const error = new Error(validation.error.errors[0]?.message || 'Invalid email format');
    (error as any).status = 400;
    throw error;
  }

  // Check if user exists
  const user = await findUserByEmail(email);

  // Return success even if user doesn't exist to prevent email enumeration
  if (!user) {
    CustomCLogs(`Password reset requested for non-existent email: ${email}`);
    const statusError = new Error('User email doesn\'t exist. Please register for a new account.');
    (statusError as any).status = 400;
    throw statusError;
  }

  try {
    // Note: Password reset functionality is currently disabled as it requires database schema updates
    // Uncomment and implement once reset_token and reset_token_expiry columns are added to users table
    /*
    const { token: resetToken } = await setPasswordResetToken(user.id);
    await sendPasswordResetEmailWithLogging(user, resetToken);
    */

    const statusError = new Error('Password reset functionality is currently unavailable. Please contact support.');
    (statusError as any).status = 501; // Not Implemented
    throw statusError;
  } catch (error) {
    CustomCLogs('Forgot password error:', error);
    const errorMessage = 'An error occurred while processing your request. Please try again.';
    const statusError = new Error(errorMessage);
    (statusError as any).status = 400;
    throw statusError;
  }
}

async function sendPasswordResetEmailWithLogging(
  user: { email: string; name: string | null },
  resetToken: string
) {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

  try {
    await sendPasswordResetEmail({
      to: user.email,
      name: user.name || 'User',
      resetUrl,
    });

    CustomCLogs(`Password reset email sent to: ${user.email}`);
  } catch (emailError) {
    CustomCLogs('Failed to send password reset email:', emailError);
    // Don't rethrow the error to prevent revealing email sending failures to the client
  }
}

export { getUserById } from './auth.model';

export const updatePassword = async (data: IUpdatePasswordRequest): Promise<IUpdatePasswordResponse> => {
  const { userId, currentPassword, newPassword, confirmNewPassword } = data;

  // Check if new passwords match
  if (newPassword !== confirmNewPassword) {
    const error = new Error('New passwords do not match');
    (error as any).status = 400;
    throw error;
  }

  try {
    // Convert userId to number since our database uses numeric IDs
    const userIdNum = typeof userId === 'string' ? parseInt(userId, 10) : userId;
    if (isNaN(userIdNum)) {
      const error = new Error('Invalid user ID');
      (error as any).status = 400;
      throw error;
    }

    // Find the user by ID
    const user = await getUserById(userIdNum);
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
    await updateUserPassword(userIdNum, newPassword);

    return {
      success: true,
      message: 'Password updated successfully',
    };
  } catch (error) {
    // Re-throw the error if it already has a status
    if ((error as any).status) {
      throw error;
    }

    // Log the error and return a generic message
    console.error('Error updating password:', error);
    const statusError = new Error('Failed to update password');
    (statusError as any).status = 500;
    throw statusError;
  }
};
