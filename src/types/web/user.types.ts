export type IUserRole = "admin" | "driver" | "customer";
export type IUserStatus = "active" | "inactive" | "suspended";
export type ITripStatus = "available" | "on_trip" | "off_duty";

export interface ICreateUserPayload {
  name: string;
  email: string;
  phone?: string;
  role: IUserRole;
  status: IUserStatus;
  trip_status?: ITripStatus;
  password: string;
}

export interface IUpdateUserPayload
  extends Omit<ICreateUserPayload, "password"> {
  id: string;
  password?: string;
}

export interface IUserTypes extends Omit<ICreateUserPayload, "password"> {
  id: string;
  trip_status: ITripStatus;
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
  trip_status?: string;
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
