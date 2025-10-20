import axiosInstance from '@/services/axiosInstance';
import { ICreateBudget, IUpdateBudget } from '@/types/budget';
import { IMonthYear } from '@/types/common';

const BUDGET_PATH: string = '/budgets';

export const budgetService = {
  async retrieveAll(time?: IMonthYear) {
    const response = await axiosInstance.get(BUDGET_PATH, {
      params: { month: time?.month, year: time?.year },
    });
    return response.data;
  },

  async retrieveOne(id: number) {
    const response = await axiosInstance.get(BUDGET_PATH + `/${id}`);
    return response.data;
  },

  async create(data: ICreateBudget) {
    const response = await axiosInstance.post(BUDGET_PATH, data);
    return response.data;
  },

  async updateOne(id: number, data: IUpdateBudget) {
    const response = await axiosInstance.patch(BUDGET_PATH + `/${id}`, data);
    return response.data;
  },

  async softDelete(id: number) {
    const response = await axiosInstance.delete(BUDGET_PATH + `/${id}`);
    return response.data;
  },
};
