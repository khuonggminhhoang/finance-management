'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useContext, useEffect, useState } from 'react';
import { ITransaction, TRANSACTION_TYPE } from '@/types/transaction';
import { CircleOff } from 'lucide-react';
import { TransactionContext } from '@/context/transaction-context';
import { useRouter } from 'next/navigation';
import { formatCurrency, formatLocalDate } from '@/utils/common';

export default function TableTransaction() {
  const { transactions } = useContext(TransactionContext);
  const [trans, setTrans] = useState<ITransaction[]>([]);
  const router = useRouter();

  useEffect(() => {
    setTrans(transactions);
  }, [transactions]);

  return (
    <div className="p-4">
      <Table className="mt-3">
        <TableHeader className="uppercase">
          <TableRow>
            <TableHead>Category</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>From</TableHead>
            <TableHead>To</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="w-[100px]">Created At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trans &&
            trans.map((transaction) => (
              <TableRow
                key={transaction.id}
                onClick={() =>
                  router.push(`/transactions/${transaction.id}/edit`)
                }
              >
                <TableCell className="flex items-center">
                  <img
                    src={transaction.category?.image?.url}
                    className="w-8 h-auto mr-3"
                  />
                  {transaction.category?.name}
                </TableCell>
                <TableCell>{transaction.description}</TableCell>
                <TableCell>{transaction.account?.name}</TableCell>
                <TableCell>
                  {transaction.targetAccount?.name ?? (
                    <CircleOff className="text-gray-300" />
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <span
                    className={
                      [
                        TRANSACTION_TYPE.INCOME,
                        TRANSACTION_TYPE.BORROW,
                      ].includes(transaction.type)
                        ? 'text-green-500 font-medium'
                        : [TRANSACTION_TYPE.BALANCE_ADJUSTMENT].includes(
                              transaction.type,
                            )
                          ? 'text-yellow-500 font-medium'
                          : 'text-red-500 font-medium'
                    }
                  >
                    {formatCurrency(String(transaction.amount))}
                  </span>
                  <span className="text-gray-500">
                    {transaction.account?.currency?.symbol}
                  </span>
                </TableCell>
                <TableCell>
                  {formatLocalDate(
                    transaction.createdAt as Date,
                    'DD/MM/YYYY HH:mm:ss',
                  )}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </div>
  );
}
