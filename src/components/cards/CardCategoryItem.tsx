'use client';

import { CircleCheckBigIcon } from 'lucide-react';
import { Card, CardDescription } from '@/components/ui/card';
import React from 'react';
import { cn } from '@/lib/utils';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  url: string;
  name: string;
  isActive?: boolean;
}

export function CardCategoryItem({
  url,
  name,
  isActive = false,
  className,
  ...props
}: Props) {
  return (
    <Card
      className={cn(
        'w-30 h-30 flex flex-col items-center justify-center gap-2 relative hover:bg-gray-100',
        className,
      )}
      {...props}
    >
      {isActive && (
        <CircleCheckBigIcon className="absolute top-[-10] right-[-8] text-lime-800" />
      )}
      <img src={url} className="w-10" />
      <CardDescription className="text-center">{name}</CardDescription>
    </Card>
  );
}
