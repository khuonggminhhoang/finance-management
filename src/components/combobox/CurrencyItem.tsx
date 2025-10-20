import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import React from 'react';

interface Props {
  imageUrl: string;
  iso: string;
  niceName: string;
  symbol: string;
  currency: string;
}

export function CurrencyItem({
  imageUrl,
  iso,
  niceName,
  symbol,
  currency,
}: Props) {
  return (
    <div className="flex justify-between items-center w-full">
      <div className="flex justify-start items-center">
        <Avatar>
          <AvatarImage src={imageUrl} />
          <AvatarFallback>{iso}</AvatarFallback>
        </Avatar>
        <p className="text-xs text-gray-500 ml-2">{niceName}</p>
      </div>
      <p className="text-xs text-gray-500">
        {symbol} | {currency}
      </p>
    </div>
  );
}
