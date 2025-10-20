import axiosInstance from '@/services/axiosInstance';
import { IUpdateProfile } from '@/types/user';

const PROFILE_PATH: string = '/profile/me';

export const profileUserService = {
  async retrieve() {
    const response = await axiosInstance.get(PROFILE_PATH);
    return response.data;
  },

  async update(data: IUpdateProfile) {
    const response = await axiosInstance.patch(PROFILE_PATH, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
