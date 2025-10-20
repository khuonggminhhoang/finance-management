import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import React from 'react';

interface Props {
  imageUrl: string;
  iso: string;
  niceName: string;
}

export function SupplierItem({ imageUrl, iso, niceName }: Props) {
  return (
    <div className="flex justify-between items-center w-full">
      <div className="flex justify-start items-center">
        <Avatar className="w-18 rounded">
          <AvatarImage className="object-contain" src={imageUrl} />
          <AvatarFallback>{iso}</AvatarFallback>
        </Avatar>
        <p className="text-xs text-gray-500 ml-2">{niceName}</p>
      </div>
    </div>
  );
}
