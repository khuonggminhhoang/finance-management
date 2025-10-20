'use client';

import * as React from 'react';
import * as ProgressPrimitive from '@radix-ui/react-progress';

import { cn } from '@/lib/utils';

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const percent = 100 - (value || 0);
  const bgColor =
    value! >= 100
      ? 'bg-red-500'
      : value! >= 70
        ? 'bg-yellow-400'
        : 'bg-green-500';
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        'bg-primary/20 relative h-2 w-full overflow-hidden rounded-full',
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn('h-full w-full flex-1 transition-all', bgColor)}
        style={{ transform: `translateX(-${percent}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
