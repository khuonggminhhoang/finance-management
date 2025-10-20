import { AxiosError } from 'axios';
import { toast } from 'sonner';
import { budgetService } from '@/services/budgetService';
import { IBudget, ICreateBudget, IUpdateBudget } from '@/types/budget';
import { IMonthYear } from '@/types/common';

export function useBudget() {
  const retrieveBudgets = async (time?: IMonthYear) => {
    try {
      const response = await budgetService.retrieveAll(time);
      return (response.data as IBudget[]) ?? [];
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get budgets`;
      toast.error('Error Database', { description: errMsg });
      return [];
    }
  };

  const createBudget = async (data: ICreateBudget) => {
    try {
      const response = await budgetService.create(data);
      toast.success('Create budget successfully');
      return response.data as IBudget;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't create budget`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const updateBudget = async (id: number, data: IUpdateBudget) => {
    try {
      const response = await budgetService.updateOne(id, data);
      toast.success('Update budget successfully');
      return response.data as IBudget;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't update budget`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const deleteBudget = async (id: number) => {
    try {
      await budgetService.softDelete(id);
      toast.success('Delete budget successfully');
      return true;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data.message
          : `Error query Database, can't delete budget`;
      toast.error('Error Database', { description: errMsg });
      return false;
    }
  };

  const retrieveBudget = async (id: number) => {
    try {
      const response = await budgetService.retrieveOne(id);
      return response.data as IBudget;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data.message
          : `Error query Database, can't delete budget`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  return {
    retrieveBudgets,
    createBudget,
    updateBudget,
    deleteBudget,
    retrieveBudget,
  };
}
