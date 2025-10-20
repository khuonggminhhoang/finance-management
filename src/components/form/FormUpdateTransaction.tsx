'use client';

import { ITransaction } from '@/types/transaction';
import { ICategory } from '@/types/category';
import { useTransaction } from '@/hooks/useTransaction';
import { User } from '@/types/user';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { FormDetailTransactionGenerate } from '@/components/form/FormDetailTransactionGenerate';
import { Button } from '@/components/ui/button';
import { AlertDialog } from '@/components/dialog/AlertDialog';
import { useState } from 'react';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  selectedCategory?: ICategory;
  currentTransaction: ITransaction;
}

export function FormUpdateTransaction({
  selectedCategory,
  currentTransaction,
}: Props) {
  const { updateTransaction, deleteTransaction } = useTransaction();
  const router = useRouter();
  const user: User = useAuthStore((state) => state.user as User);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);

  const handleUpdate = async (value: ITransaction) => {
    const transactionData: ITransaction = {
      amount: +value.amount,
      description: value.description,
      accountId: value.account?.id,
      targetAccountId: value.targetAccount?.id,
      type: value.type,
      categoryId: selectedCategory?.id,
      userId: user.id,
    };
    const newTransaction = await updateTransaction(
      currentTransaction.id!,
      transactionData,
    );
    if (newTransaction) router.replace('/transactions');
  };

  const hanhdleDelete = async () => {
    const isDelete = await deleteTransaction(currentTransaction.id!);
    if (isDelete) router.replace('/transactions');
  };

  return (
    <div>
      <FormDetailTransactionGenerate
        currentTransaction={currentTransaction}
        onSubmit={handleUpdate}
      />
      {/* delete button */}
      <Button
        variant="destructive"
        className="mt-4 w-40"
        onClick={() => setIsOpenDeleteDialog(true)}
      >
        Delete transaction
      </Button>
      {isOpenDeleteDialog && (
        <AlertDialog
          alertDescription="Are you sure you want to delete this transaction?"
          onOpenChange={setIsOpenDeleteDialog}
          onAction={hanhdleDelete}
        />
      )}
    </div>
  );
}
