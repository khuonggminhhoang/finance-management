'use client';

import React, { useState } from 'react';

import ToolbarCategory from '@/components/toolbar/ToolbarCategory';
import { CategoryContext } from '@/context/category-context';
import TableCategory from '@/components/table/TableCategory';
import { ICategory } from '@/types/category';

export default function Categories() {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [keyword, setKeyword] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  return (
    <CategoryContext.Provider
      value={{
        keyword: keyword,
        setKeyword: setKeyword,
        filterType: filterType,
        setFilterType: setFilterType,
        categories: categories,
        setCategories: setCategories,
      }}
    >
      <div className="mx-auto space-y-6">
        <ToolbarCategory />
        <hr />
        <TableCategory />
      </div>
    </CategoryContext.Provider>
  );
}
