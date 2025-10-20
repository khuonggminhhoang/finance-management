import { FilterIcon, Plus, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import React, { useContext, useState } from 'react';
import { CategoryContext } from '@/context/category-context';
import { categoryType } from '@/types/category';
import CreateCategoryDialog from '@/components/categories/dialog/CreateCategoryDialog';
import { Button } from '@/components/ui/button';

export default function ToolbarCategory() {
  const { keyword, setKeyword, filterType, setFilterType } =
    useContext(CategoryContext);
  const [openDialogCreateCategory, setOpenDialogCreateCategory] =
    useState(false);
  const categoryTypes = ['All', ...Object.values(categoryType)];

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-4">
      <div className="relative flex items-center w-full md:w-[250px]">
        <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Tìm theo tên danh mục..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="pl-10 w-full"
        />
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-4 w-full md:w-auto">
        <div className="relative flex items-center w-full md:w-[180px]">
          <FilterIcon className="absolute left-3 h-4 w-4 text-muted-foreground" />
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="pl-10 w-full">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              {categoryTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {/* create dialog category */}
        <Button
          className="flex items-center justify-center px-4 py-2 bg-lime-400 rounded-md
          hover:bg-lime-500 transition duration-150 ease-in-out shadow-sm whitespace-nowrap text-black"
          onClick={() => setOpenDialogCreateCategory(true)}
        >
          <Plus className="mr-2 h-4 w-4" strokeWidth={2.5} />
          <span className="text-xs font-bold">Create category</span>
        </Button>
        {openDialogCreateCategory && (
          <CreateCategoryDialog onOpenChange={setOpenDialogCreateCategory} />
        )}
      </div>
    </div>
  );
}
