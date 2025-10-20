import { categoryService } from '@/services/categoryService';
import { ICategory, IUpdateCategory } from '@/types/category';
import { AxiosError } from 'axios';
import { toast } from 'sonner';

export function useCategory() {
  const retrieveCategories = async () => {
    try {
      const response = await categoryService.list();
      return (response.data as ICategory[]) ?? [];
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get categories`;
      toast.error('Error Database', { description: errMsg });
      return [];
    }
  };

  const retrieveCategory = async (id: number) => {
    try {
      const response = await categoryService.getDetail(id);
      return response.data as ICategory;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get category`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const createCategory = async (data: ICategory) => {
    try {
      const response = await categoryService.create(data);
      toast.success('Create category successfully');
      return response.data as ICategory;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't create category`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const updateCategory = async (id: number, data: IUpdateCategory) => {
    try {
      const response = await categoryService.updateOne(id, data);
      toast.success('Edit category successfully');
      return response.data as ICategory;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get category`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      const response = await categoryService.softDelete(id);
      toast.success('Delete category successfully');
      return response.data;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't delete category`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  return {
    retrieveCategories,
    retrieveCategory,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}
