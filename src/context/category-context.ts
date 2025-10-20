import { createContext } from 'react';
import { ICategory } from '@/types/category';

interface CategoryContextType {
  keyword: string;
  setKeyword: React.Dispatch<React.SetStateAction<string>>;
  filterType: string;
  setFilterType: React.Dispatch<React.SetStateAction<string>>;
  categories: ICategory[];
  setCategories: React.Dispatch<React.SetStateAction<ICategory[]>>;
}

export const CategoryContext = createContext<CategoryContextType>(undefined!);
