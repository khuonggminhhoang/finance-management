'use client';

import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { IBudget } from '@/types/budget';
import { useAuthStore } from '@/store/useAuthStore';
import { User } from '@/types/user';
import { calculatePercent } from '@/helpers/calculate';
import * as _ from 'lodash';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { formatCurrency, formatLocalDate } from '@/utils/common';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  budget?: IBudget;
}

export default function CardBudget({ budget, ...props }: Props) {
  const user = useAuthStore((state) => state.user as User);
  const symbol = user.currency?.symbol;
  const percent = _.round(
    calculatePercent(budget!.budgetUsed!, budget!.limitBalance) ?? 0,
  );
  return (
    <>
      {budget && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <div
                className="p-4 bg-stone-50 rounded border border-gray-200"
                {...props}
              >
                <div className="flex items-center ">
                  <Avatar className="border w-12 h-12">
                    <AvatarImage
                      src={budget?.category?.image?.url}
                    ></AvatarImage>
                  </Avatar>
                  <p className="font-medium ml-2 text-gray-500">
                    {budget?.name}
                  </p>
                </div>
                <div className="mt-3">
                  <p className="text-xs text-left text-gray-500">
                    From
                    <span>
                      {formatLocalDate(budget.startDate, ' DD/MM/YYYY ')}
                    </span>
                    to
                    <span>
                      {formatLocalDate(budget.endDate, ' DD/MM/YYYY ')}
                    </span>
                  </p>
                  <div className="flex justify-between text-sky-800 mt-4 mb-1">
                    <p className="text-base font-semibold">
                      {budget.budgetUsed
                        ? formatCurrency(String(budget.budgetUsed))
                        : 0}
                      {symbol}
                      <span className="text-sm font-semibold text-gray-500">
                        /{formatCurrency(String(budget.limitBalance))}
                        {symbol}
                      </span>
                    </p>
                    <p className="text-sm font-semibold text-gray-500">
                      {percent > 100 ? 100 : percent}%
                    </p>
                  </div>
                  <Progress value={percent} className="w-full " />
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>
                You have used {percent >= 100 ? 100 : percent}% of your budget
                this month
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </>
  );
}
