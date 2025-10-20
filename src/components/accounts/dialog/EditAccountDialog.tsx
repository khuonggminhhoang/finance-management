import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import React, { useEffect } from 'react';
import { IAccount } from '@/types/account';
import { useAccount } from '@/hooks/useAccount';
import Dialog from '@/components/dialog/Dialog';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { TokenInputAmount } from '@/components/TokenInputAmount';

interface Props {
  account: IAccount;
  setAccount: (account: IAccount) => void;
  refreshAccounts: (accounts: IAccount) => void;
  onOpenChange: (open: boolean) => void;
}

export function EditAccountDialog({
  account,
  setAccount,
  refreshAccounts,
  onOpenChange,
}: Props) {
  const { updateAccount } = useAccount();

  const formSchema = z.object({
    name: z.string().min(1, { message: 'name is required' }),
    description: z.string().optional(),
    balance: z.number().gt(0, { message: 'balance is must be greater than 0' }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      balance: 0,
    },
  });

  useEffect(() => {
    form.reset({
      name: account.name,
      description: account.description,
      balance: account.balance,
    });
  }, [account]);

  const handleEdit = async () => {
    const updatedAccount = await updateAccount(account.id!, form.getValues());
    if (updatedAccount) {
      setAccount({ ...account, ...updatedAccount });
      refreshAccounts({ ...account, ...updatedAccount });
    }
    onOpenChange(false);
  };

  return (
    <Dialog
      titleDialog="Edit wallet"
      descriptionDialog="Make changes to your wallet here. Click save when you're done."
      footerButtons={<Button onClick={handleEdit}>Save changes</Button>}
      onOpenChange={onOpenChange}
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleEdit)}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="require">Name</FormLabel>
                <FormControl>
                  <Input
                    value={field.value}
                    placeholder="Ví tiền mặt"
                    className="col-span-3"
                    onChange={field.onChange}
                  />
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
                  <Textarea
                    value={field.value}
                    placeholder="Type your description here."
                    className="col-span-3"
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="balance"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="require">Balance</FormLabel>
                <FormControl>
                  <TokenInputAmount
                    inputValue={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </form>
      </Form>
    </Dialog>
  );
}
