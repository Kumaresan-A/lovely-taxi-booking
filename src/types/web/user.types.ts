export interface IUserTypes {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'user' | 'driver' | 'operator';
  status: 'active' | 'inactive' | 'suspended';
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
