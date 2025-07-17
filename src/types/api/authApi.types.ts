export interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
  created_at: string;
  updated_at: string;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  user: Omit<IUser, 'password'>;
  token: string;
}

export interface IRegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface IRegisterResponse {
  id: number;
  name: string;
  email: string;
  phone: string;
  created_at: string;
  updated_at: string;
}

export interface IUserRow extends Omit<IUser, 'password'> {};

export interface IUpdatePasswordRequest {
  userId: number;
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface IUpdatePasswordResponse {
  success: boolean;
  message: string;
}
