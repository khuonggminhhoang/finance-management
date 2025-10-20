import { User } from '@/types/user';
import { IAccount } from '@/types/account';
import { ICategory } from '@/types/category';
import { IQuerySpecification } from '@/types/common';

export enum TRANSACTION_TYPE {
  INCOME = 'TRANSACTION_TYPE.INCOME',
  EXPEND = 'TRANSACTION_TYPE.EXPEND',
  LENDING = 'TRANSACTION_TYPE.LENDING',
  BORROW = 'TRANSACTION_TYPE.BORROW',
  TRANSFER = 'TRANSACTION_TYPE.TRANSFER',
  BALANCE_ADJUSTMENT = 'TRANSACTION_TYPE.BALANCE_ADJUSTMENT',
}

export const transactionType = {
  [TRANSACTION_TYPE.INCOME]: 'Income',
  [TRANSACTION_TYPE.EXPEND]: 'Expend',
  [TRANSACTION_TYPE.LENDING]: 'Lending',
  [TRANSACTION_TYPE.BORROW]: 'Borrow',
  [TRANSACTION_TYPE.TRANSFER]: 'Transfer',
  [TRANSACTION_TYPE.BALANCE_ADJUSTMENT]: 'Adjustment balance',
};

export interface ITransaction {
  id?: number;
  description: string;
  type: TRANSACTION_TYPE;
  amount: number;
  targetAccountId?: number;
  userId?: number;
  accountId?: number;
  categoryId?: number;
  targetAccount?: IAccount;
  user?: User;
  account?: IAccount;
  category?: ICategory;
  createdAt?: Date | string;
}

export interface IFilterTransaction extends IQuerySpecification {
  fromDate?: string;
  toDate?: string;
  categoryId?: number;
  accountId?: number;
}

export type IUpdateTransaction = Omit<ITransaction, 'userId' | 'user'>;
