import React from 'react';

interface Props {
  url: string;
  name: string;
}

export function WalletOrAccountItem({ url, name }: Props) {
  return (
    <div>
      <div className="text-sm cursor-pointer hover:bg-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              className="h-8 w-20 object-contain rounded-md"
              src={url}
              alt={name}
            />

            <p className="text-sm text-gray-500 ml-5">{name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
