import { googleService } from '@/services/googleService';
import { GoogleLoginRequest } from '@/types/google';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

export function useGoogleLogin() {
  const { setAccessToken, setRefreshToken, setUser } = useAuthStore();

  const loginGoogle = async (data: GoogleLoginRequest) => {
    try {
      const response = await googleService.login(data);
      setUser(response.data.user);
      setRefreshToken(response.data.refreshToken);
      setAccessToken(response.data.accessToken);
      toast.success('login successfully');
      return true;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : 'Login failed';
      toast.error('Login failed', { description: errMsg });
      return false;
    }
  };

  return { loginGoogle };
}
