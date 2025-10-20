import { Separator } from '@/components/ui/separator';
import React from 'react';
import { formatCurrency } from '@/utils/common';

interface Props {
  url?: string;
  name: string;
  balance: number;
  symbol: string;
  onClick?: React.MouseEventHandler;
}

export function AccountItem({ url, name, balance, symbol, onClick }: Props) {
  return (
    <div>
      <div
        className="text-sm cursor-pointer hover:bg-gray-100"
        onClick={onClick}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              className="h-8 w-20 object-contain rounded-md"
              src={url}
              alt={name}
            />

            <p className="text-sm text-gray-500 ml-5">{name}</p>
          </div>
          <p>
            {formatCurrency(String(balance))}
            {symbol}
          </p>
        </div>
      </div>
      <Separator className="my-2" />
    </div>
  );
}
