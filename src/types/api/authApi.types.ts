export type IUserRole = "admin" | "driver" | "customer";

export interface IUser {
  id: number; // Auto-incrementing integer
  name: string;
  email: string;
  phone: string;
  password: string;
  role: IUserRole;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  user: Omit<IUser, "password">;
  token: string;
}

export interface IRegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: IUserRole;
}

export interface IRegisterResponse {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: IUserRole;
  created_at: string;
  updated_at: string;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface IUserRow extends Omit<IUser, "password"> {}

export interface IUpdatePasswordRequest {
  userId: string;
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface IUpdatePasswordResponse {
  success: boolean;
  message: string;
}
