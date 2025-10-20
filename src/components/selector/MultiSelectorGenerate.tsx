'use client';

import { useState } from 'react';
import { ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Command, CommandGroup, CommandItem } from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

interface Option {
  label: string;
  value: string;
}

interface Props {
  options: Option[];
  placeholder?: string;
  onSelect: (values: string[]) => void;
  curSelected?: string[];
}

export function MultiSelect({
  options,
  placeholder = 'Select multiple',
  onSelect,
  curSelected = [],
}: Props) {
  const [open, setOpen] = useState(false);

  const toggleSelect = (value: string, checked: boolean) => {
    onSelect(
      !checked
        ? curSelected.filter((v) => v !== value)
        : [...curSelected, value],
    );
  };

  const selectedLabels = options
    .filter((opt) => curSelected.includes(opt.value))
    .map((opt) => opt.label)
    .join(', ');

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className="w-[300px] justify-between text-gray-400"
        >
          {curSelected.length > 0 ? selectedLabels : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        disablePortal
        className="w-[300px] max-h-64 overflow-auto p-0"
      >
        <Command>
          <ScrollArea className="h-60 w-full">
            <CommandGroup>
              {options.map((option) => {
                const isChecked = curSelected.includes(option.value);
                return (
                  <CommandItem
                    key={option.value}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Checkbox
                      id={option.value}
                      checked={isChecked}
                      className="mr-2"
                      onCheckedChange={(checked) =>
                        toggleSelect(option.value, checked as boolean)
                      }
                    />
                    <Label className="w-full" htmlFor={option.value}>
                      {option.label}
                    </Label>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </ScrollArea>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
