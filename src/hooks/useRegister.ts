import { useState } from 'react';
import { authService } from '@/services/authService';
import { RegisterRequest } from '@/types/auth';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

export function useRegister() {
  const [loading, setLoading] = useState(false);

  const register = async (data: RegisterRequest) => {
    setLoading(true);
    try {
      await authService.register(data);
      toast.success('Register successfully');
      return true;
    } catch (error: unknown) {
      const errorMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : 'Registser failed';
      toast.error('Register Failed', { description: errorMsg });
      return false;
    } finally {
      setLoading(false);
    }
  };
  return { register, loading };
}
