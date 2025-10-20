import { ICategory } from '@/types/category';
import { IAccount } from '@/types/account';

export interface IBudget {
  id?: number;
  name: string;
  limitBalance: number;
  startDate: Date;
  endDate: Date;
  categoryId: number;
  category?: ICategory;
  accountIds: number[];
  accounts?: IAccount[];
  userId?: number;
  budgetUsed?: number;
}

export type ICreateBudget = IBudget;
export type IUpdateBudget = Partial<ICreateBudget>;
