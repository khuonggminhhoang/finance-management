'use client';

import { FormCreateTransaction } from '@/components/form/FormCreateTransaction';
import { CardCategoryItem } from '@/components/cards/CardCategoryItem';
import { useEffect, useState } from 'react';
import { ICategory } from '@/types/category';
import { useCategory } from '@/hooks/useCategory';

export default function CreateTransaction() {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const { retrieveCategories } = useCategory();
  const [selectedCategory, setSelectedCategory] = useState<ICategory>();

  useEffect(() => {
    const getCategories = async () => {
      const categories = await retrieveCategories();
      setCategories(categories);
      setSelectedCategory(categories[0]);
    };
    void getCategories();
  }, []);

  return (
    <div className="p-4">
      <p className="text-xl text-center font-medium mt-4">
        Create new transaction
      </p>
      <div className="flex flex-row">
        <div className="flex-1">
          <div className="max-w-sm mt-10">
            <p className="text-xl font-medium text-gray-500 mb-4">
              Detail transactions
            </p>
            <FormCreateTransaction selectedCategory={selectedCategory} />
          </div>
        </div>
        <div className="flex-1 m-10">
          <p className="text-xl font-medium text-gray-500 mb-4 require">
            Select Category
          </p>
          <div>
            <div className="flex flex-wrap gap-4 cursor-pointer">
              {categories.map((category) => (
                <CardCategoryItem
                  key={category.id}
                  url={category.image?.url ?? '#'}
                  name={category.name}
                  isActive={selectedCategory?.id === category.id}
                  onClick={() => setSelectedCategory(category)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
