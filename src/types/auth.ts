import { UserResponse } from '@/types/user';

// response
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserResponse;
}

// request
export interface LoginRequest {
  emailOrUsername: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  newPassword: string;
  token: string;
}
