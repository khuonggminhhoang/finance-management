import * as React from 'react';
import {
  format,
  parse,
  isValid,
  setHours,
  setMinutes,
  setSeconds,
} from 'date-fns';
import { CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect } from 'react';

interface Props {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  disableSelectTime?: boolean;
  stringFormat?: string;
}

export function DatePickerGenerate({
  value,
  onChange,
  disableSelectTime = false,
  stringFormat = 'dd/MM/yyyy HH:mm:ss',
}: Props) {
  const [inputValue, setInputValue] = React.useState(
    value ? format(value, stringFormat) : '',
  );

  useEffect(() => {
    if (value) setInputValue(format(value, stringFormat));
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    setInputValue(newVal.slice(0, 10));

    if (newVal.length == stringFormat?.length) {
      const parsedDate = parse(newVal, stringFormat, new Date());
      if (isValid(parsedDate)) {
        onChange(parsedDate);
      }
    }
  };

  const handleTimeChange = (
    type: 'hour' | 'minute' | 'second',
    val: number,
  ) => {
    if (!value) return;
    let updatedDate = new Date(value);
    if (type === 'hour') updatedDate = setHours(updatedDate, val);
    if (type === 'minute') updatedDate = setMinutes(updatedDate, val);
    if (type === 'second') updatedDate = setSeconds(updatedDate, val);
    onChange(updatedDate);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={'outline'}
          className={cn(
            'w-[260px] justify-start text-left font-normal',
            !value && 'text-muted-foreground',
          )}
        >
          <CalendarIcon className="mr-2 text-gray-500" />
          {value ? format(value, stringFormat) : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-4 space-y-2" align="start">
        <Input
          value={inputValue}
          onChange={handleInputChange}
          placeholder={stringFormat}
        />
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          month={value}
          initialFocus
        />

        {!disableSelectTime && value && (
          <div className="flex items-center space-x-2">
            <div>
              <Label className="block text-sm">Hour</Label>
              <Input
                type="number"
                min={0}
                max={23}
                value={value.getHours()}
                onChange={(e) => handleTimeChange('hour', +e.target.value)}
                className="w-16 border rounded px-2 py-1 text-sm"
              />
            </div>
            <div>
              <Label className="block text-sm">Minute</Label>
              <Input
                type="number"
                min={0}
                max={59}
                value={value.getMinutes()}
                onChange={(e) => handleTimeChange('minute', +e.target.value)}
                className="w-16 border rounded px-2 py-1 text-sm"
              />
            </div>
            <div>
              <Label className="block text-sm">Second</Label>
              <Input
                type="number"
                min={0}
                max={59}
                value={value.getSeconds()}
                onChange={(e) => handleTimeChange('second', +e.target.value)}
                className="w-16 border rounded px-2 py-1 text-sm"
              />
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
