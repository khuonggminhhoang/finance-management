import { useState } from 'react';
import { ResetPasswordRequest } from '@/types/auth';
import { authService } from '@/services/authService';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

export function useResetPassword() {
  const [loading, setLoading] = useState(false);

  const resetPassword = async (data: ResetPasswordRequest) => {
    setLoading(true);
    try {
      await authService.resetPassword(data);
      toast.success('Reset password successfully');
      return true;
    } catch (error: unknown) {
      const errorMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : 'Error reset password';
      toast.error('Reset password failed', { description: errorMsg });
      return false;
    } finally {
      setLoading(false);
    }
  };
  return { resetPassword, loading };
}
