import { Input } from '@/components/ui/input';
import { DatePickerGenerate } from '@/components/date-picker/DatePickerGenerate';
import { SelectorGenerate } from '@/components/selector/SelectorGenerate';
import { MultiSelect } from '@/components/selector/MultiSelectorGenerate';
import { IAccount } from '@/types/account';
import { ICategory } from '@/types/category';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { BudgetFormSchema } from '@/components/budgets/dialog/CreateBudgetDialog';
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
  form: UseFormReturn<BudgetFormSchema>;
  onSubmit: () => void;
  categories: ICategory[];
  accounts: IAccount[];
  footerButtons: React.ReactNode;
}

export function BudgetForm({
  form,
  onSubmit,
  categories,
  accounts,
  footerButtons,
}: Props) {
  const listCategoryItem = categories.map((category) => ({
    value: String(category.id),
    label: (
      <>
        <img
          src={category.image?.url}
          alt={category.name}
          className="w-5 h-5"
        />
        <span>{category.name}</span>
      </>
    ),
  }));

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require">Name</FormLabel>
              <FormControl>
                <Input
                  id="name"
                  value={field.value}
                  placeholder="Name budget"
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
          name="limitBalance"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require">Limit balance</FormLabel>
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
          name="startDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require">Start Date</FormLabel>
              <FormControl>
                <DatePickerGenerate
                  stringFormat="dd/MM/yyyy"
                  disableSelectTime
                  onChange={(date) => date && form.setValue('startDate', date)}
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="endDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require">End Date</FormLabel>
              <FormControl>
                <DatePickerGenerate
                  stringFormat="dd/MM/yyyy"
                  disableSelectTime
                  onChange={(date) => date && form.setValue('endDate', date)}
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require">Category</FormLabel>
              <FormControl>
                <SelectorGenerate
                  curValue={field.value === 0 ? undefined : String(field.value)}
                  placeholder="Select a category"
                  selectLabel="Category"
                  listData={listCategoryItem}
                  onSelect={(cateId) => form.setValue('categoryId', +cateId)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="accountIds"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="require">Accounts</FormLabel>
              <FormControl>
                <MultiSelect
                  curSelected={(field.value ?? []).map(String)}
                  onSelect={(accountIds) => {
                    form.setValue('accountIds', accountIds.map(Number));
                  }}
                  options={accounts.map((acc) => ({
                    label: acc.name,
                    value: String(acc.id),
                  }))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {footerButtons}
      </form>
    </Form>
  );
}
