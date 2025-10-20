import { useState } from 'react';
import { authService } from '@/services/authService';
import { LoginRequest } from '@/types/auth';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/useAuthStore';
import { AxiosError } from 'axios';

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const { setAccessToken, setRefreshToken, setUser } = useAuthStore();

  const login = async (data: LoginRequest) => {
    setLoading(true);
    try {
      const response = await authService.login(data);
      setAccessToken(response.data.accessToken);
      setRefreshToken(response.data.refreshToken);
      setUser(response.data.user);
      toast.success('login successfully');
      return true;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : 'Login failed';
      toast.error('Login failed', { description: errMsg });
      return false;
    } finally {
      setLoading(false);
    }
  };
  return { login, loading };
}
