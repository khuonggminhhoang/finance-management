import { Button } from '@/components/ui/button';
import React, { useContext, useState } from 'react';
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
import { CATEGORY_TYPE, categoryType, ICategory } from '@/types/category';
import _ from 'lodash';
import { useCategory } from '@/hooks/useCategory';
import { CategoryContext } from '@/context/category-context';
import Dialog from '@/components/dialog/Dialog';

interface Props {
  currentCategory: ICategory;
  onOpenChange: (open: boolean) => void;
}

export default function EditCategoryDialog({
  currentCategory,
  onOpenChange,
}: Props) {
  const [file, setFile] = useState<File>();
  const [name, setName] = useState<string>(currentCategory.name!);
  const [type, setType] = useState<CATEGORY_TYPE>(currentCategory.type!);
  const { updateCategory } = useCategory();
  const { setCategories } = useContext(CategoryContext);

  const handleEdit = async () => {
    const category = await updateCategory(currentCategory.id!, {
      ...(name && { name }),
      ...(type && { type }),
      ...(file && { photoFile: file }),
    });
    if (category)
      setCategories((prev) =>
        prev.map((item) => (item.id === category.id ? category : item)),
      );
  };
  return (
    <Dialog
      titleDialog="Edit category"
      footerButtons={
        <Button
          onClick={() => {
            handleEdit();
            onOpenChange(false);
          }}
        >
          Save changes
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
        <div className="col-span-4 flex justify-center mt-4">
          <img
            src={file ? URL.createObjectURL(file) : currentCategory.image?.url}
            alt="pre  view image"
            className="w-32 h-32 object-cover rounded-[5px] border"
          />
        </div>
      </div>
    </Dialog>
  );
}
