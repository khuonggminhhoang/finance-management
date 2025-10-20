import { createContext } from 'react';
import { IBudget } from '@/types/budget';
import { ICategory } from '@/types/category';
import { IAccount } from '@/types/account';

interface BudgetContextType {
  budgets: IBudget[];
  setBudgets: React.Dispatch<React.SetStateAction<IBudget[]>>;
  categories: ICategory[];
  setCategories: React.Dispatch<React.SetStateAction<ICategory[]>>;
  accounts: IAccount[];
  setAccounts: React.Dispatch<React.SetStateAction<IAccount[]>>;
}

export const BudgetContext = createContext<BudgetContextType>(undefined!);
