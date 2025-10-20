import { AxiosError } from 'axios';
import { toast } from 'sonner';
import { profileUserService } from '@/services/profileUserService';
import { IUpdateProfile, User } from '@/types/user';

export function useProfileUser() {
  const retrieveProfile = async () => {
    try {
      const response = await profileUserService.retrieve();
      return response.data as User;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get profile`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const updateProfile = async (data: IUpdateProfile) => {
    try {
      const response = await profileUserService.update(data);
      toast.success('Edit profile successfully');
      return response.data as User;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't edit profile`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  return {
    retrieveProfile,
    updateProfile,
  };
}
