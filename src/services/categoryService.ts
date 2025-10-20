import axiosInstance from '@/services/axiosInstance';
import { ICategory, IUpdateCategory } from '@/types/category';

const CATEGORY_PATH: string = '/categories';

export const categoryService = {
  async list() {
    const response = await axiosInstance.get(CATEGORY_PATH);
    return response.data;
  },

  async create(data: ICategory) {
    const response = await axiosInstance.post(CATEGORY_PATH, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async updateOne(id: number, data: IUpdateCategory) {
    const response = await axiosInstance.patch(CATEGORY_PATH + `/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async getDetail(id: number) {
    const response = await axiosInstance.get(CATEGORY_PATH + `/${id}`);
    return response.data;
  },

  async softDelete(id: number) {
    const response = await axiosInstance.delete(CATEGORY_PATH + `/${id}`);
    return response.data;
  },
};
