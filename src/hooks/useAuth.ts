import { authService } from '@/services/authService';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

export function useAuth() {
  const logout = async () => {
    try {
      await authService.logout();
      Cookies.remove('refreshToken');
      localStorage.removeItem('authStore');
      localStorage.removeItem('accessToken');
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : 'Logout failed';
      toast.error('Logout failed', { description: errMsg });
      return false;
    }
  };
  return { logout };
}
