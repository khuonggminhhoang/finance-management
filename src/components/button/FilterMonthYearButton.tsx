'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { IMonthYear } from '@/types/common';

interface Props {
  time: IMonthYear;
  setTime: (time: IMonthYear) => void;
}

export function FilterMonthYearButton({ time, setTime }: Props) {
  const month = String(time.month).padStart(2, '0');
  const year = String(time.year);

  const months = Array.from({ length: 12 }, (_, i) =>
    String(i + 1).padStart(2, '0'),
  );
  const years = Array.from({ length: 101 }, (_, i) => String(2000 + i));

  return (
    <div className="flex items-center gap-2 border h-9 py-2 rounded-sm bg-white shadow w-fit mx-4">
      <Select
        value={month}
        onValueChange={(month) => setTime({ ...time, month: +month })}
      >
        <SelectTrigger className="text-gray-700 border-none">
          <SelectValue placeholder="Tháng" />
        </SelectTrigger>
        <SelectContent className="max-h-60">
          {months.map((m) => (
            <SelectItem key={m} value={m}>
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <span className="text-gray-500 border border-gray-300 h-7"></span>

      <Select
        value={year}
        onValueChange={(year) => setTime({ ...time, year: +year })}
      >
        <SelectTrigger className="text-gray-700 border-none">
          <SelectValue placeholder="Năm" />
        </SelectTrigger>
        <SelectContent className="max-h-60">
          {years.map((y) => (
            <SelectItem key={y} value={y}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
