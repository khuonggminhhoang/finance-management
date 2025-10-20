import { ScrollArea } from '@/components/ui/scroll-area';
import { AccountItem } from '@/components/combobox/AccountItem';
import React, { useEffect, useState } from 'react';
import { IAccount } from '@/types/account';
import { User } from '@/types/user';
import { useAuthStore } from '@/store/useAuthStore';
import { CreateAccountDialog } from '@/components/accounts/dialog/CreateAccountDialog';
import { Button } from '@/components/ui/button';
import { CirclePlusIcon } from 'lucide-react';

interface Props {
  onChangeAccount?: (account: IAccount) => void;
  listAccount: IAccount[];
}

export function ListAccountCard({ onChangeAccount, listAccount }: Props) {
  const user: User = useAuthStore((state) => state.user as User);
  const [accounts, setAccounts] = useState<IAccount[]>();
  useEffect(() => {
    setAccounts(listAccount);
  }, [listAccount]);
  const [openCreateAccountDialog, setOpenCreateAccountDialog] = useState(false);

  const handleCreateAccount = (account: IAccount) => {
    setAccounts((prev) => (prev ? [account, ...prev] : [account]));
    setOpenCreateAccountDialog(false);
  };

  return (
    <div className="max-h-100 flex-1 p-4 rounded-xl border border-gray-200">
      <div className="flex justify-between">
        <div className="text-2xl font-bold">List accounts</div>
        <Button
          className="bg-sky-800 cursor-pointer hover:bg-sky-900"
          onClick={() => setOpenCreateAccountDialog(true)}
        >
          <CirclePlusIcon size={48} color="#fff" />
          Create Wallets
        </Button>
        {openCreateAccountDialog && (
          <CreateAccountDialog
            onCreateAccount={handleCreateAccount}
            onOpenChange={setOpenCreateAccountDialog}
          />
        )}
      </div>
      <ScrollArea className="h-60 w-full rounded-md border mt-3">
        <div className="p-4">
          {accounts &&
            accounts.map((account) => (
              <AccountItem
                key={account.id}
                name={account.name}
                balance={account.balance ?? 0}
                url={account.image?.url}
                symbol={user.currency?.symbol ?? '$'}
                onClick={() => onChangeAccount?.(account)}
              />
            ))}
        </div>
      </ScrollArea>
    </div>
  );
}
