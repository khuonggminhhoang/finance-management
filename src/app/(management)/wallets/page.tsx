'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from '@/components/ui/card';
import React, { useEffect, useState } from 'react';
import { IAccount } from '@/types/account';
import { useAccount } from '@/hooks/useAccount';
import { Skeleton } from '@/components/ui/skeleton';
import { ListAccountCard } from '@/components/cards/ListAccountCard';
import { EditAccountDialog } from '@/components/accounts/dialog/EditAccountDialog';
import { SpendingLimitCard } from '@/components/cards/SpendingLimitCard';
import { PencilLineIcon, Trash2Icon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AlertDialog } from '@/components/dialog/AlertDialog';
import { formatCurrency } from '@/utils/common';

export default function Wallets() {
  const [mainAccount, setMainAccount] = useState<IAccount>();
  const { deleteAccount, retrieveAccounts } = useAccount();
  const [accounts, setAccounts] = useState<IAccount[]>([]);
  const [isOpenAlertDialog, setIsOpenAlertDialog] = useState(false);
  const [isOpenEditDialog, setIsOpenEditDialog] = useState(false);

  const refreshAccounts = async () => {
    const accounts = (await retrieveAccounts()) ?? [];
    setAccounts(accounts);
    if (accounts.length > 0) {
      setMainAccount(accounts[0]);
    }
  };

  useEffect(() => {
    void refreshAccounts();
  }, []);

  const handleUpdateAccount = (accountUpdate: IAccount) => {
    setAccounts((prev: IAccount[]) =>
      prev.map((acc) => (acc.id === accountUpdate.id ? accountUpdate : acc)),
    );
  };

  const handleDelete = async () => {
    const id: number = mainAccount?.id ?? -1;
    const isDelete = await deleteAccount(id);
    if (isDelete && mainAccount) {
      await refreshAccounts();
    }
  };

  return (
    <div>
      <div className="px-4 flex flex-col lg:flex-row gap-4 mt-5">
        {!mainAccount && (
          <div className="flex-1">
            <Skeleton className="h-4/5 w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        )}
        {mainAccount && (
          <Card className="flex-1 p-4 rounded-xl border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <div>
                <CardTitle className="text-2xl font-bold">
                  {mainAccount.name}
                </CardTitle>
                <CardDescription className="text-xs text-gray-500">
                  {mainAccount.description}
                </CardDescription>
              </div>
              <div>
                <img
                  className="w-36 h-16 object-contain rounded-md "
                  src={mainAccount.image?.url ?? ''}
                  alt={mainAccount.image?.type ?? ''}
                />
              </div>
            </div>

            <CardContent className="bg-gray-50 p-4 rounded-lg">
              <p className="text-lg font-semibold text-gray-700 mb-2">
                Balance:
                <span className="text-blue-900">
                  {formatCurrency(String(mainAccount.balance))}
                  {mainAccount.currency?.symbol}
                </span>
              </p>
              <div className="flex justify-between text-gray-700 font-medium text-base">
                <p className="text-green-900">Revenue: 1.000.000đ</p>
                <span className="border border-gray-300"></span>
                <p className="text-red-900">Expenses: 1.000.000đ</p>
              </div>
            </CardContent>

            <CardFooter className="flex justify-between mt-2">
              <div className="flex justify-between w-1/2 font-medium text-gray-400 items-center">
                <p className="text-bold text-xl">Currency</p>
                <p className="p-2">
                  {mainAccount.currency?.currency.toUpperCase() ?? 'VND'}
                </p>
              </div>
              <div>
                {/* edit button */}
                <Button
                  className="bg-yellow-700 text-white rounded-lg font-medium hover:bg-yellow-900 transition cursor-pointer"
                  onClick={() => setIsOpenEditDialog(true)}
                >
                  <PencilLineIcon />
                </Button>
                {isOpenEditDialog && (
                  <EditAccountDialog
                    account={mainAccount}
                    setAccount={setMainAccount}
                    refreshAccounts={handleUpdateAccount}
                    onOpenChange={setIsOpenEditDialog}
                  />
                )}
                {/* delete button */}
                <Button
                  variant="destructive"
                  className="ml-3 hover:bg-red-700 cursor-pointer"
                  onClick={() => setIsOpenAlertDialog(true)}
                >
                  <Trash2Icon />
                </Button>
                {isOpenAlertDialog && (
                  <AlertDialog
                    onOpenChange={setIsOpenAlertDialog}
                    onAction={handleDelete}
                  />
                )}
              </div>
            </CardFooter>
          </Card>
        )}

        <ListAccountCard
          onChangeAccount={setMainAccount}
          listAccount={accounts}
        />
      </div>
      <SpendingLimitCard />
    </div>
  );
}
