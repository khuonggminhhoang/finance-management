import { IAccount, UpdateAccount } from '@/types/account';
import axiosInstance from '@/services/axiosInstance';

const ACCOUNT_PATH: string = '/accounts';

export const accountService = {
  async create(body: IAccount) {
    const response = await axiosInstance.post(ACCOUNT_PATH, body);
    return response.data;
  },
  async list() {
    const response = await axiosInstance.get(ACCOUNT_PATH);
    return response.data;
  },

  async softDelete(id: number) {
    const response = await axiosInstance.delete(ACCOUNT_PATH + `/${id}`);
    return response.data;
  },

  async updateOne(id: number, body: UpdateAccount) {
    const response = await axiosInstance.patch(ACCOUNT_PATH + `/${id}`, body);
    return response.data;
  },
};
