import axiosInstance from '@/services/axiosInstance';

export const currencyService = {
  async list() {
    const response = await axiosInstance.get('/currency');
    return response.data;
  },
};
