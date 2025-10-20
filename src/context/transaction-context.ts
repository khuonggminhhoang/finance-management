import { ITransaction } from '@/types/transaction';
import { Context, createContext } from 'react';

interface TransactionContextType {
  keyword: string;
  setKeyword: (keyword: string) => void;
  transactions: ITransaction[];
  setTransactions: (transactions: ITransaction[]) => void;
}

const defaultContext: TransactionContextType = {
  keyword: '',
  setKeyword: () => {},
  transactions: [],
  setTransactions: () => {},
};

export const TransactionContext: Context<TransactionContextType> =
  createContext<TransactionContextType>(defaultContext);
