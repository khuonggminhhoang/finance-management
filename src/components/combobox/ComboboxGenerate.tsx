/* eslint-disable @typescript-eslint/no-explicit-any*/
'use client';

import * as React from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useEffect } from 'react';

export interface TData {
  label: any;
  value: string;
  [key: string]: any;
}

interface Props extends React.HTMLAttributes<HTMLInputElement> {
  list: TData[];
  placeholder?: {
    combobox?: string;
    search?: string;
  };
  onChange?: (value: any) => void;
  className?: string;
  currentValue?: string;
}

export default function ComboboxGenerate({
  list,
  placeholder,
  onChange,
  className,
  currentValue,
}: Props) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState<string>();
  useEffect(() => {
    if (currentValue) {
      setValue(currentValue);
    } else if (list.length > 0) {
      setValue(list[0].value);
      onChange?.(list[0]?.['object']);
    }
  }, [currentValue, list]);

  return (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn('w-[300px] justify-between', className)}
        >
          {value
            ? list.find((item) => item.value === value)?.label
            : (placeholder?.combobox ?? 'Select item...')}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput
            placeholder={placeholder?.search ?? 'Search item...'}
            className="h-9"
          />
          <CommandList>
            <CommandEmpty>No item found.</CommandEmpty>
            <CommandGroup>
              {list.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue);
                    setOpen(false);
                    const selectedItem = list.find(
                      (i) => i.value === currentValue,
                    );
                    onChange?.(selectedItem?.object);
                  }}
                >
                  {item.label}
                  <Check
                    className={cn(
                      'ml-auto',
                      value === item.value ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
