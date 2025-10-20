import axiosInstance from '@/services/axiosInstance';
import { AxiosResponse } from '@/types/common';
import {
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ResetPasswordRequest,
} from '@/types/auth';
import { UserResponse } from '@/types/user';

export const authService = {
  async login(data: LoginRequest): Promise<AxiosResponse<LoginResponse>> {
    const response = await axiosInstance.post('/auth/login', data);
    return response.data;
  },

  async logout() {
    const response = await axiosInstance.post('/auth/logout');
    return response.data;
  },

  async register(data: RegisterRequest): Promise<AxiosResponse<UserResponse>> {
    const response = await axiosInstance.post('auth/register', data);
    return response.data;
  },

  async forgotPassword(data: ForgotPasswordRequest) {
    const response = await axiosInstance.post('auth/forgot-password', data);
    return response.data;
  },

  async resetPassword(data: ResetPasswordRequest) {
    const response = await axiosInstance.post('auth/reset-password', data);
    return response;
  },
};
