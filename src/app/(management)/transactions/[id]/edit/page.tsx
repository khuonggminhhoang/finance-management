'use client';

import { CardCategoryItem } from '@/components/cards/CardCategoryItem';
import { FormUpdateTransaction } from '@/components/form/FormUpdateTransaction';
import { useEffect, useState } from 'react';
import { ICategory } from '@/types/category';
import { useCategory } from '@/hooks/useCategory';
import { ITransaction } from '@/types/transaction';
import { useTransaction } from '@/hooks/useTransaction';
import { useParams } from 'next/navigation';

export default function EditTransaction() {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const { retrieveCategories } = useCategory();
  const [selectedCategory, setSelectedCategory] = useState<ICategory>();
  const [currentTransaction, setCurrentTransaction] = useState<ITransaction>();
  const { retrieveTransaction } = useTransaction();
  const params = useParams<{ id: string }>();

  useEffect(() => {
    const getInfo = async () => {
      const idTransaction = +params.id;
      const categories = await retrieveCategories();
      const currentTransaction = await retrieveTransaction(idTransaction);
      if (currentTransaction) {
        setCurrentTransaction(currentTransaction);
        setSelectedCategory(currentTransaction.category);
      }
      setCategories(categories);
    };
    getInfo();
  }, []);

  return (
    <div className="p-4">
      <p className="text-xl text-center font-medium mt-4">Edit transaction</p>
      <div className="flex flex-row">
        <div className="flex-1">
          <div className="max-w-sm mt-10">
            <p className="text-xl font-medium text-gray-500 mb-4">
              Detail transactions
            </p>
            <FormUpdateTransaction
              currentTransaction={currentTransaction!}
              selectedCategory={selectedCategory}
            />
          </div>
        </div>
        <div className="flex-1 m-10">
          <p className="text-xl font-medium text-gray-500 mb-4">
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
