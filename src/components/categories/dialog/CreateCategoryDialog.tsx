import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CATEGORY_TYPE, categoryType } from '@/types/category';
import _ from 'lodash';
import { useContext, useState } from 'react';
import { useCategory } from '@/hooks/useCategory';
import { CategoryContext } from '@/context/category-context';
import Dialog from '@/components/dialog/Dialog';

interface Props {
  onOpenChange: (open: boolean) => void;
}

export default function CreateCategoryDialog({ onOpenChange }: Props) {
  const [file, setFile] = useState<File>();
  const [name, setName] = useState<string>('');
  const [type, setType] = useState<CATEGORY_TYPE>();
  const { createCategory } = useCategory();
  const { setCategories } = useContext(CategoryContext);

  const handleCreate = async () => {
    const category = await createCategory({ name, type, photoFile: file });
    if (category) setCategories((prev) => [category, ...prev]);
    setFile(undefined);
    setName('');
    setType(undefined);
  };

  return (
    <Dialog
      titleDialog={'Create new category'}
      footerButtons={
        <Button
          type="submit"
          onClick={async () => {
            await handleCreate();
            onOpenChange(false);
          }}
        >
          Create
        </Button>
      }
      onOpenChange={onOpenChange}
    >
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-left">
          Name
        </Label>
        <Input
          id="name"
          value={name}
          placeholder="Name"
          className="col-span-3"
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="type" className="text-left">
          Type
        </Label>
        <Select
          value={type}
          onValueChange={(val) => setType(val as CATEGORY_TYPE)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Type category</SelectLabel>
              {_.entries(categoryType).map(([key, value]) => (
                <SelectItem
                  className="hover:bg-gray-100 cursor-pointer"
                  key={key}
                  value={key}
                >
                  {value}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="icon" className="text-left">
          Icon
        </Label>
        <Input
          id="icon"
          type="file"
          accept="image/*"
          className="col-span-3"
          onChange={(e) => setFile(e.target.files?.[0])}
        />
        {file && (
          <div className="col-span-4 flex justify-center mt-4">
            <img
              src={URL.createObjectURL(file)}
              alt="preview image"
              className="w-32 h-32 object-cover rounded-[5px] border"
            />
          </div>
        )}
      </div>
    </Dialog>
  );
}
