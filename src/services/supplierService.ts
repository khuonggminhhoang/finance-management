import axiosInstance from '@/services/axiosInstance';
import { ISupplier } from '@/types/supplier';

export const supplierService = {
  async list(query: string): Promise<ISupplier[]> {
    const response = await axiosInstance.get(`/suppliers?${query}`);
    return response.data.data;
  },
};
