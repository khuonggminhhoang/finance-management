import { GoogleLoginRequest } from '@/types/google';
import axiosInstance from '@/services/axiosInstance';

export const googleService = {
  async login(data: GoogleLoginRequest) {
    const response = await axiosInstance.post('/auth/google/login', data);
    return response.data;
  },
};
