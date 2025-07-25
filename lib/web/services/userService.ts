import { ICreateUserPayload, IUpdateUserPayload, IUserListResponse, IUserResponse, IUserTypes } from '@/src/types/web/user.types';
import { CustomCLogs } from '../../helpers/logs.helpers';
import { API_ROUTES } from '../../web/constants/apiRoutes.constants';
import { apiClient, ApiResponse } from '../apiClient';

export const getUsers = async (): Promise<ApiResponse<IUserListResponse>> => {
  try {
    return await apiClient.get(API_ROUTES.users.list);
  } catch (error) {
    CustomCLogs('Error fetching users:', error);
    throw error;
  }
};

export const getUserById = async (id: string): Promise<ApiResponse<IUserResponse>> => {
  try {
    return await apiClient.get(`${API_ROUTES.users.byId}/${id}`);
  } catch (error) {
    CustomCLogs(`Error fetching user ${id}:`, error);
    throw error;
  }
};

export const createUser = async (userData: ICreateUserPayload): Promise<ApiResponse<IUserResponse>> => {
  try {
    return await apiClient.post(API_ROUTES.users.create, userData);
  } catch (error) {
    CustomCLogs('Error creating user:', error);
    throw error;
  }
};

export const updateUser = async (id: string, userData: IUpdateUserPayload): Promise<ApiResponse<IUserResponse>> => {
  try {
    return await apiClient.put(`${API_ROUTES.users.update}/${id}`, userData);
  } catch (error) {
    CustomCLogs(`Error updating user ${id}:`, error);
    throw error;
  }
};

export const deleteUser = async (id: string): Promise<ApiResponse<{ success: boolean; message?: string }>> => {
  try {
    return await apiClient.delete(`${API_ROUTES.users.delete}/${id}`);
  } catch (error) {
    CustomCLogs(`Error deleting user ${id}:`, error);
    throw error;
  }
};
