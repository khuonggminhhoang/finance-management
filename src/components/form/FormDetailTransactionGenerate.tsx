/* eslint-disable @typescript-eslint/no-explicit-any*/
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import ComboboxGenerate from '@/components/combobox/ComboboxGenerate';
import { BanknoteIcon, ListCollapseIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { DatePickerGenerate } from '@/components/date-picker/DatePickerGenerate';
import {
  ITransaction,
  TRANSACTION_TYPE,
  transactionType,
} from '@/types/transaction';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { IAccount } from '@/types/account';
import { useAccount } from '@/hooks/useAccount';
import { WalletOrAccountItem } from '@/components/combobox/WalletOrAccountItem';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '@/store/useAuthStore';
import { User } from '@/types/user';
import { TokenInputAmount } from '@/components/TokenInputAmount';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  onSubmit: SubmitHandler<any>;
  currentTransaction?: ITransaction;
}

export function FormDetailTransactionGenerate({
  onSubmit,
  currentTransaction,
  ...props
}: Props) {
  const [myAccountsOrWallets, setMyAccountsOrWallets] = useState<IAccount[]>(
    [],
  );
  const { retrieveAccounts } = useAccount();
  const isUpdate = !!currentTransaction;
  const user = useAuthStore((state) => state.user) as User;
  const symbol = user?.currency?.symbol;

  const formSchema = z.object({
    amount: z
      .number({
        required_error: 'amount is required',
        invalid_type_error: 'amount must be positive number',
      })
      .gt(0, { message: 'amount must be greater than 0' }),
    description: z.string(),
    type: z.string().refine((val) => val !== null && val !== undefined, {
      message: 'Transaction type is not empty',
    }),
    createdAt: z.date(),
    account: z
      .custom<IAccount>()
      .refine((val) => val !== null && val !== undefined, {
        message: 'From account or wallet is not empty',
      }),
    targetAccount: z.custom<IAccount>(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
      description: '',
      createdAt: new Date(),
    },
  });

  const listTransactionType = Object.entries(transactionType).map(
    ([key, value]) => ({
      label: value,
      value: key,
      object: key,
    }),
  );

  const listMyAccountOrWallet = myAccountsOrWallets.map((item) => ({
    label: (
      <WalletOrAccountItem
        key={item.id}
        url={item.image?.url ?? '#'}
        name={item.name}
      />
    ),
    value: item.name,
    object: item,
  }));

  useEffect(() => {
    if (currentTransaction) {
      const values = {
        amount: currentTransaction.amount,
        description: currentTransaction.description,
        createdAt: new Date(currentTransaction.createdAt as string),
        type: currentTransaction.type,
        account: currentTransaction.account,
        targetAccount: currentTransaction?.targetAccount,
      };
      form.reset(values);
    }
  }, [currentTransaction]);

  useEffect(() => {
    const getAccountsOrWallets = async () => {
      const accountsOrWallets = await retrieveAccounts();
      return !!accountsOrWallets && setMyAccountsOrWallets(accountsOrWallets);
    };
    void getAccountsOrWallets();
  }, []);

  return (
    <Form {...form} {...props}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require"> Transaction type</FormLabel>
              <FormControl>
                {isUpdate ? (
                  <Input
                    disabled
                    value={transactionType[field.value as TRANSACTION_TYPE]}
                    className="font-semibold text-base text-gray-800 bg-gray-100 border border-gray-300 cursor-not-allowed"
                  />
                ) : (
                  <ComboboxGenerate
                    currentValue={field.value}
                    className="w-full"
                    list={listTransactionType}
                    placeholder={{
                      combobox: 'Select type',
                      search: 'Search type',
                    }}
                    onChange={field.onChange}
                  />
                )}
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require">Amount</FormLabel>
              <FormControl>
                <div className="relative">
                  <BanknoteIcon className="absolute text-gray-400 left-3 top-1.5" />
                  <TokenInputAmount
                    inputValue={field.value}
                    onChange={field.onChange}
                  />
                  <span className="absolute text-gray-400 right-3 top-1.5">
                    {symbol}
                  </span>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <div className="relative">
                  <ListCollapseIcon className="absolute text-gray-400 left-3 top-1.5" />
                  <Textarea
                    placeholder="description..."
                    {...field}
                    className="pl-11"
                    maxLength={255}
                    wrap="hard"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {!currentTransaction && (
          <FormField
            control={form.control}
            name="createdAt"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="require">Created at</FormLabel>
                <FormControl>
                  <DatePickerGenerate
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="account"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require">From account/wallet</FormLabel>
              <FormControl>
                <ComboboxGenerate
                  className="w-full h-11"
                  currentValue={currentTransaction?.account?.name}
                  list={listMyAccountOrWallet}
                  placeholder={{
                    combobox: 'Select account',
                    search: 'Search account or wallets',
                  }}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {form.watch('type') === TRANSACTION_TYPE.TRANSFER && (
          <FormField
            control={form.control}
            name="targetAccount"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="require">To account/wallet</FormLabel>
                <FormControl>
                  <ComboboxGenerate
                    className="w-full h-11"
                    currentValue={currentTransaction?.targetAccount?.name}
                    list={listMyAccountOrWallet}
                    placeholder={{
                      combobox: 'Select account',
                      search: 'Search account or wallets',
                    }}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <Button
          type="submit"
          className="bg-lime-400 text-black hover:bg-lime-500 w-40"
        >
          {currentTransaction ? 'Update transaction' : 'Create transaction'}
        </Button>
      </form>
    </Form>
  );
}
