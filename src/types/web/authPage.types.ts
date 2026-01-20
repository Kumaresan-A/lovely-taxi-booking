import type z from "zod";

import type {
  loginFormSchema,
  registerFormSchema,
} from "@/lib/web/Validations/authForm.validation";

// Login Types
export type ILoginFormValues = z.infer<typeof loginFormSchema>;

export interface ILoginFormProps {
  onLoginSubmit: (loginData: ILoginFormValues) => void;
  isLoading: boolean;
  isLoggedInSuccess: boolean;
}

export interface ILoginResponse {
  data: {
    token: string;
    user: {
      id: string;
      email: string;
      name: string;
    };
  };
}

// Registration Types
export type IRegisterFormValues = z.infer<typeof registerFormSchema>;

export interface IRegisterFormProps {
  onRegisterSubmitAction: (
    data: Omit<IRegisterFormValues, "confirmPassword">
  ) => Promise<void>;
  isLoading: boolean;
  isRegisteredSuccess: boolean;
}

export interface IRegisterResponse {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}
