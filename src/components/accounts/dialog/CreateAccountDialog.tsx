import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import ComboboxGenerate from '@/components/combobox/ComboboxGenerate';
import React, { useEffect, useMemo, useState } from 'react';
import { ICurrency } from '@/types/currency';
import { CurrencyItem } from '@/components/combobox/CurrencyItem';
import { SupplierItem } from '@/components/combobox/SupplierItem';
import { ACCOUNT_TYPE, accountType, IAccount } from '@/types/account';
import { ISupplier, SUPPLIER_TYPE } from '@/types/supplier';
import { useAccount } from '@/hooks/useAccount';
import { useCurrency } from '@/hooks/useCurrency';
import { useSupplier } from '@/hooks/useSupplier';
import Dialog from '@/components/dialog/Dialog';
import { Button } from '@/components/ui/button';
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
  onCreateAccount?: (account: IAccount) => void;
  onOpenChange?: (open: boolean) => void;
}

export function CreateAccountDialog({ onCreateAccount, onOpenChange }: Props) {
  const { createAccount } = useAccount();
  const [currencies, setCurrencies] = useState<ICurrency[]>([]);
  const { retrieveCurrencies } = useCurrency();
  const { retrieveSupplier } = useSupplier();
  const [suppliersBank, setSuppliersBank] = useState<ISupplier[]>([]);
  const [suppliersEWallet, setSuppliersEWallet] = useState<ISupplier[]>([]);

  const formSchema = z
    .object({
      name: z.string().trim().min(1, { message: 'name is required' }),
      description: z
        .string()
        .trim()
        .max(255, { message: 'description must be less than 255 character' })
        .optional(),
      balance: z
        .number({
          required_error: 'balance is required',
          invalid_type_error: 'balance must be a number',
        })
        .gte(0, { message: 'balance must be greater than or equals 0' }),
      type: z.nativeEnum(ACCOUNT_TYPE),
      currencyId: z
        .number()
        .gte(0, { message: 'currency-id must be greater than or equals 0' }),
      supplierId: z.number().optional().nullable(),
      imageId: z.number().optional(),
      image: z.any(),
    })
    .refine(
      (data) =>
        data.type !== ACCOUNT_TYPE.CASH
          ? typeof data.supplierId === 'number' && data.supplierId >= 0
          : true,
      {
        path: ['supplierId'],
        message: 'Supplier is required for this account type',
      },
    );

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      balance: 0,
      type: ACCOUNT_TYPE.CASH,
      currencyId: undefined,
      supplierId: null,
      imageId: undefined,
      image: undefined,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const accountData: IAccount = {
      name: values.name ?? '',
      balance: +values.balance,
      description: values.description,
      type: values.type ?? ACCOUNT_TYPE.CASH,
      currencyId: values.currencyId,
      ...(values.supplierId ? { supplierId: values.supplierId } : {}),
      imageId: values.imageId ?? 1,
    };
    const newAccount = await createAccount(accountData);
    if (newAccount)
      onCreateAccount?.({ ...newAccount, ...accountData, image: values.image });
  }

  useEffect(() => {
    const getData = async () => {
      const currencies = await retrieveCurrencies();
      setCurrencies(currencies);
      setSuppliersBank(await retrieveSupplier(`type=${SUPPLIER_TYPE.BANK}`));
      setSuppliersEWallet(
        await retrieveSupplier(`type=${SUPPLIER_TYPE.E_WALLET}`),
      );

      form.setValue('currencyId', currencies[0].id);
    };
    void getData();
  }, []);

  const selectedType = form.watch('type');
  useEffect(() => {
    if (selectedType === ACCOUNT_TYPE.CASH) {
      form.setValue('supplierId', null);
      form.setValue('imageId', undefined);
      form.setValue('image', undefined);
    } else {
      form.setValue('supplierId', suppliers[0].id);
      form.setValue('imageId', suppliers[0].imageId);
      form.setValue('image', suppliers[0].image);
    }
  }, [selectedType]);

  const suppliers = useMemo(() => {
    if (selectedType === ACCOUNT_TYPE.BANK_ACCOUNT) {
      return suppliersBank;
    } else if (selectedType === ACCOUNT_TYPE.E_WALLET) {
      return suppliersEWallet;
    }
    return [];
  }, [selectedType, suppliersBank, suppliersEWallet]);

  const itemsCurrency = currencies.map((currency: ICurrency) => ({
    label: (
      <CurrencyItem
        currency={currency.currency}
        imageUrl={currency.image?.url ?? '#'}
        iso={currency.iso ?? 'đ'}
        niceName={currency.niceName}
        symbol={currency.symbol ?? 'đ'}
      />
    ),
    value: currency.niceName,
    object: currency,
  }));

  const itemsSupplier = suppliers.map((supplier) => ({
    label: (
      <SupplierItem
        imageUrl={supplier.image?.url ?? '#'}
        iso={supplier.shortName}
        niceName={supplier.shortName}
      />
    ),
    value: supplier.shortName,
    object: supplier,
  }));

  const listTypeAccount = Object.entries(accountType).map(([key, value]) => ({
    label: value,
    value: key,
    object: key,
  }));

  return (
    <Dialog onOpenChange={onOpenChange} titleDialog="Create Wallet">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="require">Name</FormLabel>
                <FormControl>
                  <Input placeholder="Name wallet" onChange={field.onChange} />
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
                    placeholder="Type your description here."
                    onChange={field.onChange}
                  />
                </FormControl>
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
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="require">Type account</FormLabel>
                <FormControl>
                  <ComboboxGenerate
                    list={listTypeAccount}
                    currentValue={field.value}
                    placeholder={{
                      combobox: 'Select type account',
                      search: 'Search type',
                    }}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="currencyId"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="require">Currency</FormLabel>
                <FormControl>
                  <ComboboxGenerate
                    list={itemsCurrency}
                    currentValue={currencies[0]?.niceName}
                    placeholder={{
                      combobox: 'Select type account',
                      search: 'Search type',
                    }}
                    onChange={(val: ICurrency) => field.onChange(val.id)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.watch('type') !== ACCOUNT_TYPE.CASH && (
            <FormField
              control={form.control}
              name="supplierId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="require">Supplier</FormLabel>
                  <FormControl>
                    <ComboboxGenerate
                      list={itemsSupplier}
                      currentValue={suppliers[0]?.shortName}
                      placeholder={{
                        combobox: 'Select supplier',
                        search: 'Search supplier',
                      }}
                      onChange={(val: ISupplier) => {
                        if (val.image) {
                          form.setValue('image', val.image);
                          form.setValue('imageId', val.image.id);
                        }
                        field.onChange(val.id);
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          <Button type="submit">Create</Button>
        </form>
      </Form>
    </Dialog>
  );
}
