import { useState } from 'react';
import { ForgotPasswordRequest } from '@/types/auth';
import { authService } from '@/services/authService';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

export function useForgotPassword() {
  const [loading, setLoading] = useState(false);

  const forgotPassword = async (data: ForgotPasswordRequest) => {
    setLoading(true);
    try {
      await authService.forgotPassword(data);
      toast.success('Send mail successfully');
      return true;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : 'Error forgot password';
      toast.error('Error', { description: errMsg });
      return false;
    } finally {
      setLoading(false);
    }
  };
  return { forgotPassword, loading };
}
