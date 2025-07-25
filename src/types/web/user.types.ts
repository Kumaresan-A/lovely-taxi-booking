export type UserRole = 'admin' | 'driver' | 'customer';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface ICreateUserPayload {
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  password: string;
}

export interface IUpdateUserPayload extends Omit<ICreateUserPayload, 'password'> {
  id: string;
  password?: string;
}

export interface IUserTypes extends Omit<ICreateUserPayload, 'password'> {
  id: string;
  isActive: boolean;
  created_at: string;
  updated_at: string;
}

export interface IUserListResponse {
  success: boolean;
  data: IUserTypes[];
  message?: string;
}

export interface IUserResponse {
  success: boolean;
  data: IUserTypes;
  message?: string;
}
