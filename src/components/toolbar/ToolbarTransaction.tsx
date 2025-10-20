/* eslint-disable @typescript-eslint/no-unused-expressions*/
'use client';

import {
  BadgeCheckIcon,
  FileTextIcon,
  FilterIcon,
  SearchIcon,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import React, { useContext, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { DateRangePickerGenerate } from '@/components/filter/DateRangePickerGenerate';
import { useCategory } from '@/hooks/useCategory';
import { ICategory } from '@/types/category';
import ComboboxGenerate from '@/components/combobox/ComboboxGenerate';
import { useAccount } from '@/hooks/useAccount';
import { IAccount } from '@/types/account';
import { WalletOrAccountItem } from '@/components/combobox/WalletOrAccountItem';
import { DateRange } from 'react-day-picker';
import { TransactionContext } from '@/context/transaction-context';
import { Badge } from '@/components/ui/badge';

export function ToolbarTransaction() {
  const [openFilter, setOpenFilter] = useState(false);
  const { keyword, setKeyword } = useContext(TransactionContext);
  const router = useRouter();
  const pathName = usePathname();
  const { retrieveCategories } = useCategory();
  const { retrieveAccounts } = useAccount();
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [category, setCategory] = useState<ICategory>();
  const [account, setAccount] = useState<IAccount>();
  const [accounts, setAccounts] = useState<IAccount[]>([]);
  const [date, setDate] = useState<DateRange | undefined>();
  const isFiltering = !!useSearchParams().size;

  useEffect(() => {
    const getCategories = async () => {
      const categories = await retrieveCategories();
      setCategories(categories);
    };
    const getAccounts = async () => {
      const accounts = await retrieveAccounts();
      if (accounts?.length) setAccounts(accounts);
    };
    void getCategories();
    void getAccounts();
  }, []);

  const handleSearch = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const params = new URLSearchParams();
      if (keyword) params.set('keyword', keyword);
      router.push(`${pathName}?${params}`);
    }
  };

  const handleFilter = async () => {
    const queryParams = new URLSearchParams(location.search);
    account?.id
      ? queryParams.set('accountId', '' + account?.id)
      : queryParams.delete('accountId');
    category?.id
      ? queryParams.set('categoryId', '' + category?.id)
      : queryParams.delete('categoryId');
    date?.from?.toISOString()
      ? queryParams.set('fromDate_gte', '' + date?.from?.toISOString())
      : queryParams.delete('fromDate_gte');
    date?.to?.toISOString()
      ? queryParams.set('toDate_lte', '' + date?.to?.toISOString())
      : queryParams.delete('toDate_lte');
    setOpenFilter(false);
    router.replace(`${pathName}?${queryParams}`, { scroll: false });
  };

  const handleClear = () => {
    setOpenFilter(false);
    router.replace('/transactions');
  };

  const listCategory = categories.map((category) => ({
    label: category.name,
    value: category.name,
    object: category,
  }));

  const listAccount = accounts.map((account) => ({
    label: (
      <WalletOrAccountItem
        name={account.name}
        url={account.image?.url ?? '#'}
      />
    ),
    value: account.name,
    object: account,
  }));

  return (
    <div className="flex justify-between items-center w-full p-4">
      <div className="relative w-full max-w-sm">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
        <Input
          placeholder="Search transactions"
          className="pl-10 bg-gray-50"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={handleSearch}
        />
      </div>

      <div className="flex items-center gap-2 ml-4">
        {/*filter transaction*/}
        <Popover modal open={openFilter} onOpenChange={setOpenFilter}>
          <PopoverTrigger asChild>
            <div className="relative group">
              <Button variant="outline">
                <FilterIcon className="mr-2 h-4 w-4" />
                Filters
              </Button>
              {isFiltering && (
                <Badge
                  variant="destructive"
                  className="absolute top-[-3] right-[-3] w-[15px] h-[15px] rounded-full p-0"
                >
                  <BadgeCheckIcon />
                </Badge>
              )}
            </div>
          </PopoverTrigger>

          <PopoverContent align="center" className="w-100 mt-2 space-y-4">
            {/*Date picker*/}
            <div>
              <label className="text-sm font-medium">Date Range</label>
              <DateRangePickerGenerate _onChange={setDate} />
            </div>

            <div>
              <label className="text-sm font-medium">Category</label>
              <ComboboxGenerate
                className="w-full font-normal"
                list={listCategory}
                currentValue={category?.name}
                placeholder={{
                  combobox: 'Filter category',
                  search: 'search category',
                }}
                onChange={setCategory}
              />
            </div>

            {listAccount.length > 0 && (
              <div>
                <label className="text-sm font-medium">Account</label>
                <ComboboxGenerate
                  className="w-full font-normal"
                  list={listAccount}
                  currentValue={account?.name}
                  placeholder={{
                    combobox: 'Filter account',
                    search: 'Search account',
                  }}
                  onChange={setAccount}
                />
              </div>
            )}

            <div className="flex">
              <div>
                <Button onClick={handleFilter}>Filter</Button>
              </div>

              <div>
                <Button
                  variant="secondary"
                  className="border ml-3"
                  onClick={handleClear}
                >
                  Clear
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/*create transaction*/}
        <Button
          className="bg-lime-300 hover:bg-lime-400 text-black"
          onClick={() => router.push('/transactions/create')}
        >
          <FileTextIcon className="mr-2 h-4 w-4" />
          Create Transaction
        </Button>
      </div>
    </div>
  );
}
