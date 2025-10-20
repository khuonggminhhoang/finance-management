import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2Icon } from 'lucide-react';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { CategoryContext } from '@/context/category-context';
import { CATEGORY_TYPE, categoryType, ICategory } from '@/types/category';
import { useCategory } from '@/hooks/useCategory';
import EditCategoryDialog from '@/components/categories/dialog/EditCategoryDialog';
import { AlertDialog } from '@/components/dialog/AlertDialog';
import { formatLocalDate } from '@/utils/common';

export default function TableCategory() {
  const { categories, setCategories, keyword, filterType } =
    useContext(CategoryContext);
  const { retrieveCategories, deleteCategory } = useCategory();
  const [edittingCategory, setEdittingCategory] = useState<ICategory>();
  const [deletetingCategory, setDeletetingCategory] = useState<ICategory>();

  useEffect(() => {
    const getCategories = async () => {
      const _categories = await retrieveCategories();
      setCategories(_categories);
    };
    getCategories();
  }, []);

  const handleDelete = async (id: number) => {
    const resultSet = await deleteCategory(id);
    if (resultSet['affected'])
      setCategories((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchesType =
        filterType === 'All' || categoryType[category.type!] === filterType;
      const matchesSearch = category.name
        .toLowerCase()
        .includes(keyword.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [categories, keyword, filterType]);

  return (
    <Card className="rounded-none">
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Icon</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Create At</TableHead>
              <TableHead className="text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="flex items-center">
                    <img
                      src={category.image?.url}
                      className="w-8 h-auto mr-3"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        category.type === CATEGORY_TYPE.INCOME
                          ? 'bg-green-100 text-green-800'
                          : category.type === CATEGORY_TYPE.EXPEND
                            ? 'bg-red-100 text-red-800'
                            : category.type === CATEGORY_TYPE.SAVING
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {categoryType[category.type!]}
                    </span>
                  </TableCell>
                  <TableCell>
                    {category.createdAt
                      ? formatLocalDate(category.createdAt, 'DD/MM/YYYY')
                      : 'N/A'}
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center space-x-2">
                      {/* button edit */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="hover:bg-orange-300"
                        disabled={!category.userId}
                        onClick={() => {
                          setEdittingCategory(category);
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      {/* button delete */}
                      <Button
                        variant="outline"
                        className="hover:bg-red-300 cursor-pointer"
                        size="icon"
                        disabled={!category.userId}
                        onClick={() => {
                          setDeletetingCategory(category);
                        }}
                      >
                        <Trash2Icon />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-24 text-center text-red-500"
                >
                  Không tìm thấy danh mục nào.
                </TableCell>
              </TableRow>
            )}

            {edittingCategory && (
              <EditCategoryDialog
                currentCategory={edittingCategory}
                onOpenChange={() => setEdittingCategory(undefined)}
              />
            )}
            {deletetingCategory && (
              <AlertDialog
                onOpenChange={() => setDeletetingCategory(undefined)}
                onAction={async () => {
                  handleDelete(deletetingCategory.id as number);
                }}
              />
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
