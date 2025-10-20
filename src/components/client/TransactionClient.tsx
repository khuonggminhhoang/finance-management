'use client';

import { ToolbarTransaction } from '@/components/toolbar/ToolbarTransaction';
import { Separator } from '@/components/ui/separator';
import TableTransaction from '@/components/table/TableTransaction';
import { useEffect, useState } from 'react';
import { IFilterTransaction, ITransaction } from '@/types/transaction';
import { useSearchParams } from 'next/navigation';
import { useTransaction } from '@/hooks/useTransaction';
import Config from '../../../config';
import * as _ from 'lodash';
import { PaginationGenerate } from '@/components/paginations/PaginationGenerate';
import { IMetaPagination } from '@/types/common';
import { TransactionContext } from '@/context/transaction-context';

export default function TransactionClient() {
  const [transactions, setTransactions] = useState<ITransaction[]>([]);
  const [keyword, setKeyword] = useState<string>('');
  const searchParams = useSearchParams();
  const { retrieveTransactions } = useTransaction();
  const [meta, setMeta] = useState<IMetaPagination>();

  const searchParamsObject = {};
  searchParams.forEach((value, key) =>
    _.assign(searchParamsObject, { [key]: value }),
  );
  useEffect(() => {
    const keyword = searchParams.get('keyword') ?? '';
    const accountId = searchParams.get('accountId');
    const categoryId = searchParams.get('categoryId');
    const fromDate_gte = searchParams.get('fromDate_gte');
    const toDate_lte = searchParams.get('toDate_lte');

    const getTransactions = async () => {
      const filter: IFilterTransaction = {
        pageSize: Config.PAGINATION_CONFIG.PAGE_SIZE,
        pageNumber: +searchParams.get('page')!,
        search: keyword,
        searchFields: ['description'],
        ...(accountId && { accountId: +accountId }),
        ...(categoryId && { categoryId: +categoryId }),
        ...(fromDate_gte && { fromDate_gte }),
        ...(toDate_lte && { toDate_lte }),
      };

      const resultPaginationTransaction = await retrieveTransactions(filter);
      setTransactions(resultPaginationTransaction?.data ?? []);
      setMeta(resultPaginationTransaction?.meta);
    };
    void getTransactions();
  }, [JSON.stringify(searchParamsObject)]);

  return (
    <TransactionContext.Provider
      value={{
        keyword: keyword,
        setKeyword: setKeyword,
        transactions: transactions,
        setTransactions: setTransactions,
      }}
    >
      <ToolbarTransaction />
      <Separator />
      <TableTransaction />
      <div className="my-3">{meta && <PaginationGenerate meta={meta} />}</div>
    </TransactionContext.Provider>
  );
}
