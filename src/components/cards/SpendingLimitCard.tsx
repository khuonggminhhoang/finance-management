import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CardBudget from '@/components/cards/CardBudget';
import React, { useEffect, useState } from 'react';
import { IBudget } from '@/types/budget';
import { CreateBudgetDialog } from '@/components/budgets/dialog/CreateBudgetDialog';
import { BudgetContext } from '@/context/budget-context';
import { useBudget } from '@/hooks/useBudget';
import EditAndDeleteBudgetDialog from '@/components/budgets/dialog/EditAndDeleteBudgetDialog';
import { ICategory } from '@/types/category';
import { useCategory } from '@/hooks/useCategory';
import { IAccount } from '@/types/account';
import { useAccount } from '@/hooks/useAccount';
import { FilterMonthYearButton } from '@/components/button/FilterMonthYearButton';
import { CreateButton } from '@/components/button/CreateButton';

export function SpendingLimitCard() {
  const now = new Date();
  const { retrieveBudgets } = useBudget();
  const [budgets, setBudgets] = useState<IBudget[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const { retrieveCategories } = useCategory();
  const [accounts, setAccounts] = useState<IAccount[]>([]);
  const { retrieveAccounts } = useAccount();
  const [openEditAndDeleteDialog, setOpenEditAndDeleteDialog] = useState(false);
  const [selecteBudget, setSelecteBudget] = useState<IBudget>();
  const [time, setTime] = useState({
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  });
  const [openCreateBudgetDialog, setOpenCreateBudgetDialog] = useState(false);

  useEffect(() => {
    const getData = async () => {
      const budgets = await retrieveBudgets();
      setBudgets(budgets);
      const categories = await retrieveCategories();
      setCategories(categories);
      const accounts = await retrieveAccounts();
      setAccounts(accounts);
    };
    void getData();
  }, []);

  useEffect(() => {
    const getBudgets = async () => {
      const budgets = await retrieveBudgets(time);
      setBudgets(budgets);
    };
    void getBudgets();
  }, [time]);

  return (
    <BudgetContext.Provider
      value={{
        budgets,
        setBudgets,
        categories,
        setCategories,
        accounts,
        setAccounts,
      }}
    >
      <Card className="flex m-4">
        <CardHeader className="flex flex-row justify-between">
          <CardTitle className="text-2xl font-bold">Spending limit</CardTitle>
          <div className="flex">
            <FilterMonthYearButton time={time} setTime={setTime} />
            <CreateButton
              title="Create Budget"
              onClick={() => setOpenCreateBudgetDialog(true)}
            />
            {openCreateBudgetDialog && (
              <CreateBudgetDialog onOpenChange={setOpenCreateBudgetDialog} />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="mt-5 grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {Array.isArray(budgets) &&
              budgets.map((budget) => (
                <CardBudget
                  key={budget.id}
                  budget={budget}
                  onClick={() => {
                    setOpenEditAndDeleteDialog(true);
                    setSelecteBudget(budget);
                  }}
                />
              ))}
          </div>
        </CardContent>
        {openEditAndDeleteDialog && (
          <EditAndDeleteBudgetDialog
            onOpenChange={setOpenEditAndDeleteDialog}
            budget={selecteBudget!}
          />
        )}
      </Card>
    </BudgetContext.Provider>
  );
}
