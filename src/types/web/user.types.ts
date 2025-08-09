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

export interface IPaginationResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IUserListResponse {
  success: boolean;
  data: IUserTypes[];
  message?: string;
  pagination: IPaginationResponse;
}

export interface IUserResponse {
  success: boolean;
  data: IUserTypes;
  message?: string;
}

export interface IGetUsersParams {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
    status?: string;
    isActive?: boolean;
}

export interface IUseUserListReturn {
    users: IUserTypes[];
    isLoading: boolean;
    error: string | null;
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
    filters: {
      search: string;
      role: string;
      status: string;
      isActive: boolean | null;
    };
    setPage: (page: number) => void;
    setLimit: (limit: number) => void;
    setSearch: (search: string) => void;
    setRoleFilter: (role: string) => void;
    setStatusFilter: (status: string) => void;
    setIsActiveFilter: (isActive: boolean | null) => void;
    refreshUsers: () => void;
  }
