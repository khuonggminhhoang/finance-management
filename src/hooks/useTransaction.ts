import { AxiosError } from 'axios';
import { toast } from 'sonner';
import { transactionService } from '@/services/transactionService';
import {
  IFilterTransaction,
  ITransaction,
  IUpdateTransaction,
} from '@/types/transaction';
import { IResultPaginationData } from '@/types/common';

export function useTransaction() {
  const retrieveTransactions = async (query: IFilterTransaction) => {
    try {
      const response = await transactionService.listWithPage(query);
      return {
        data: response.data,
        meta: response.meta,
      } as IResultPaginationData<ITransaction>;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get transaction`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const retrieveTransaction = async (id: number) => {
    try {
      const response = await transactionService.getDetail(id);
      return response.data as ITransaction;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get transaction`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const createTransaction = async (transactionData: ITransaction) => {
    try {
      const response = await transactionService.create(transactionData);
      toast.success('Create transaction successfully');
      return response.data as ITransaction;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't create transaction`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const updateTransaction = async (id: number, data: IUpdateTransaction) => {
    try {
      const response = await transactionService.updateOne(id, data);
      toast.success('Edit transaction successfully');
      return response.data as ITransaction;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get transaction`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const deleteTransaction = async (id: number) => {
    try {
      const response = await transactionService.softDelete(id);
      toast.success('Edit transaction successfully');
      return response.data;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get transaction`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  return {
    retrieveTransactions,
    retrieveTransaction,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
}
