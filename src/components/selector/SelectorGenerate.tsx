import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface IData {
  value: string;
  label: React.ReactNode | string;
}

interface Props {
  placeholder?: string;
  selectLabel?: string;
  listData: IData[];
  onSelect?: (value: string) => void;
  curValue?: string;
}

export const SelectorGenerate = ({
  placeholder,
  selectLabel,
  listData,
  onSelect,
  curValue,
}: Props) => {
  return (
    <Select value={curValue} onValueChange={onSelect}>
      <SelectTrigger className="w-[300px]">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{selectLabel}</SelectLabel>
          {listData.map(({ value, label }, index) => (
            <SelectItem key={index} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
