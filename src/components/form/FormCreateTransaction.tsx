'use client';

import { ITransaction, TRANSACTION_TYPE } from '@/types/transaction';
import { ICategory } from '@/types/category';
import { useTransaction } from '@/hooks/useTransaction';
import { User } from '@/types/user';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { FormDetailTransactionGenerate } from '@/components/form/FormDetailTransactionGenerate';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  selectedCategory?: ICategory;
}

export function FormCreateTransaction({ selectedCategory }: Props) {
  const { createTransaction } = useTransaction();
  const router = useRouter();
  const user: User = useAuthStore((state) => state.user as User);

  const handleCreate = async (value: ITransaction) => {
    const transactionData: ITransaction = {
      amount: +value.amount,
      createdAt: value.createdAt,
      description: value.description,
      accountId: value.account?.id,
      targetAccountId:
        value.type == TRANSACTION_TYPE.TRANSFER
          ? value.targetAccount?.id
          : undefined,
      type: value.type,
      categoryId: selectedCategory?.id,
      userId: user.id,
    };
    const newTransaction = await createTransaction(transactionData);
    if (newTransaction) router.replace('/transactions');
  };

  return <FormDetailTransactionGenerate onSubmit={handleCreate} />;
}
