import React, { useContext, useEffect, useState } from 'react';
import { BudgetForm } from '@/components/form/BudgetForm';
import { IBudget } from '@/types/budget';
import { BudgetContext } from '@/context/budget-context';
import { useBudget } from '@/hooks/useBudget';
import * as _ from 'lodash';
import { formatLocalDate } from '@/utils/common';
import Dialog from '@/components/dialog/Dialog';
import { Button } from '@/components/ui/button';
import { AlertDialog } from '@/components/dialog/AlertDialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  BudgetFormSchema,
  formSchemaCreateAndEditBudget,
} from '@/components/budgets/dialog/CreateBudgetDialog';

interface Props {
  onOpenChange: (open: boolean) => void;
  budget: IBudget;
}

export default function EditAndDeleteBudgetDialog({
  onOpenChange,
  budget,
}: Props) {
  const { updateBudget, deleteBudget } = useBudget();
  const { accounts, categories } = useContext(BudgetContext);
  const { setBudgets } = useContext(BudgetContext);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const form = useForm<BudgetFormSchema>({
    resolver: zodResolver(formSchemaCreateAndEditBudget),
    defaultValues: {
      name: '',
      limitBalance: 0,
      startDate: new Date(),
      endDate: new Date(),
      categoryId: 0,
      accountIds: [],
    },
  });

  useEffect(() => {
    form.reset({
      name: budget.name,
      limitBalance: Number(budget.limitBalance),
      startDate: new Date(budget.startDate),
      endDate: new Date(budget.endDate),
      categoryId: budget.categoryId,
      accountIds: budget.accounts?.map((acc) => acc.id),
    });
  }, [budget]);

  const handleEdit = async () => {
    const updatedBudget = await updateBudget(budget.id!, form.getValues());
    if (updatedBudget && form.getValues())
      setBudgets((prev) =>
        prev.map((_budget) =>
          _budget.id === updatedBudget.id
            ? _.assign(_budget, {
                ...form.getValues(),
                startDate: formatLocalDate(
                  form.getValues('startDate'),
                  'DD/MM/YYYY',
                ),
                endDate: formatLocalDate(
                  form.getValues('endDate'),
                  'DD/MM/YYYY',
                ),
              })
            : _budget,
        ),
      );
    onOpenChange(false);
  };

  const handleDelete = async () => {
    const isDeleted = await deleteBudget(budget.id!);
    if (isDeleted)
      setBudgets((prev) => prev.filter((_budget) => _budget.id !== budget.id));
    onOpenChange(false);
  };

  return (
    <Dialog onOpenChange={onOpenChange} titleDialog="Detail budget">
      <BudgetForm
        form={form}
        onSubmit={handleEdit}
        categories={categories}
        accounts={accounts}
        footerButtons={
          <>
            <Button variant="secondary" type="submit">
              Save changes
            </Button>

            <Button
              variant="destructive"
              type="button"
              onClick={() => setOpenDeleteDialog(true)}
            >
              Delete
            </Button>
            {openDeleteDialog && (
              <AlertDialog
                onOpenChange={setOpenDeleteDialog}
                onAction={handleDelete}
              />
            )}
          </>
        }
      />
    </Dialog>
  );
}
