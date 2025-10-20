import axiosInstance from '@/services/axiosInstance';
import {
  IFilterTransaction,
  ITransaction,
  IUpdateTransaction,
} from '@/types/transaction';
import { toQueryParam } from '@/utils/queryParamSolve';

const TRANSACTION_PATH: string = '/transactions';
export const transactionService = {
  async listWithPage(query: IFilterTransaction) {
    const response = await axiosInstance.get(
      `${TRANSACTION_PATH}?${toQueryParam(query as Record<string, unknown>)}`,
    );
    return response.data;
  },

  async create(data: ITransaction) {
    const response = await axiosInstance.post(TRANSACTION_PATH, data);
    return response.data;
  },

  async getDetail(id: number) {
    const response = await axiosInstance.get(TRANSACTION_PATH + `/${id}`);
    return response.data;
  },

  async updateOne(id: number, data: IUpdateTransaction) {
    const response = await axiosInstance.patch(
      TRANSACTION_PATH + `/${id}`,
      data,
    );
    return response.data;
  },

  async softDelete(id: number) {
    const response = await axiosInstance.delete(TRANSACTION_PATH + `/${id}`);
    return response.data;
  },
};
