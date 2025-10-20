import { Input } from '@/components/ui/input';
import { formatCurrency, validateCurrency } from '@/utils/common';
import { useEffect, useState } from 'react';

interface Props {
  inputValue: number;
  onChange: (val: number) => void;
}

export function TokenInputAmount({ inputValue, onChange }: Props) {
  const [displayValue, setDisplayValue] = useState<string>();

  useEffect(() => {
    setDisplayValue(formatCurrency(String(inputValue)));
  }, [inputValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw.startsWith('.')) {
      setDisplayValue(`0${raw}`);
      return;
    }
    const val = raw.replace(/,/g, '');
    if (validateCurrency(val) && !val.startsWith('.')) {
      onChange(+val);
      setDisplayValue(e.target.value);
    }
  };

  const handlePreventComma = (e: React.KeyboardEvent<HTMLInputElement>) => {
    return e.key === ',' && e.preventDefault();
  };

  return (
    <Input
      placeholder="0"
      value={displayValue}
      onChange={handleChange}
      onKeyDown={handlePreventComma}
      inputMode="decimal"
      className="pl-11 pr-8 text-right appearance-none
                [&::-webkit-outer-spin-button]:appearance-none
                [&::-webkit-inner-spin-button]:appearance-none"
    />
  );
}
