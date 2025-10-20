/* eslint-disable @typescript-eslint/no-unused-expressions */
import React, { useContext, useState } from 'react';
import { addDays } from 'date-fns';
import { useBudget } from '@/hooks/useBudget';
import { BudgetContext } from '@/context/budget-context';
import { BudgetForm } from '@/components/form/BudgetForm';
import { formatLocalDate } from '@/utils/common';
import * as _ from 'lodash';
import Dialog from '@/components/dialog/Dialog';
import { AlertDialog } from '@/components/dialog/AlertDialog';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';

export const formSchemaCreateAndEditBudget = z.object({
  name: z.string().min(1, { message: 'name is required' }),
  limitBalance: z
    .number({
      required_error: 'limit balance is required',
      invalid_type_error: 'limit balance must be type number',
    })
    .gt(0, { message: 'limit balance must be greater than 0' }),
  startDate: z.date(),
  endDate: z.date(),
  categoryId: z.number({ required_error: 'category is required' }),
  accountIds: z.array(z.number(), {
    required_error: 'must be select at least one account',
  }),
});

export type BudgetFormSchema = z.infer<typeof formSchemaCreateAndEditBudget>;

interface Props {
  onOpenChange: (o: boolean) => void;
}

export function CreateBudgetDialog({ onOpenChange }: Props) {
  const { createBudget } = useBudget();
  const { budgets, setBudgets, categories, accounts } =
    useContext(BudgetContext);
  const [isOpenConfirmCreateDialog, setIsOpenConfirmCreateDialog] =
    useState(false);

  const form = useForm<BudgetFormSchema>({
    resolver: zodResolver(formSchemaCreateAndEditBudget),
    defaultValues: {
      name: '',
      limitBalance: 0,
      startDate: new Date(),
      endDate: addDays(new Date(), 30),
      categoryId: 0,
      accountIds: [],
    },
  });

  const handleShowConfirmDialog = async () => {
    const isShowConfirmDialog = !!budgets.find(
      (bg) =>
        bg.category?.id === form.getValues('categoryId') &&
        form.getValues('startDate') <= new Date(bg.endDate) &&
        form.getValues('endDate') >= new Date(bg.startDate),
    );

    if (isShowConfirmDialog) {
      setIsOpenConfirmCreateDialog(true);
    } else {
      void handleCreate();
    }
  };

  const handleCreate = async () => {
    setIsOpenConfirmCreateDialog(false);
    const newBudget = await createBudget({
      ...form.getValues(),
    });
    newBudget &&
      setBudgets((prev) => {
        _.assign(newBudget, {
          ...form.getValues(),
          startDate: formatLocalDate(form.getValues('startDate'), 'DD/MM/YYYY'),
          endDate: formatLocalDate(form.getValues('endDate'), 'DD/MM/YYYY'),
        });

        const index = prev.findIndex((_budget) => _budget.id === newBudget.id);
        if (index !== -1) {
          const updated = [...prev];
          updated[index] = { ...updated[index], ...newBudget };
          return updated;
        } else {
          return [...prev, newBudget];
        }
      });
    if (newBudget) onOpenChange(false);
  };

  return (
    <Dialog titleDialog="Create budget" onOpenChange={onOpenChange}>
      <BudgetForm
        form={form}
        onSubmit={handleShowConfirmDialog}
        categories={categories}
        accounts={accounts}
        footerButtons={<Button type="submit">Create</Button>}
      />
      {isOpenConfirmCreateDialog && (
        <AlertDialog
          alertDescription="This action may override your data"
          onOpenChange={setIsOpenConfirmCreateDialog}
          onAction={handleCreate}
        />
      )}
    </Dialog>
  );
}
