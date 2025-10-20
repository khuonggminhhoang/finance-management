import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { useRouter, useSearchParams } from 'next/navigation';
import { IMetaPagination } from '@/types/common';

type Props = {
  meta: IMetaPagination;
};

export function PaginationGenerate({ meta }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    router.push(`?${params.toString()}`);
  };

  return (
    <Pagination className="justify-end">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (meta.currentPage > 1) goToPage(meta.currentPage - 1);
            }}
          />
        </PaginationItem>

        <PaginationItem key={meta.currentPage}>
          <PaginationLink
            href=""
            isActive
            className="px-6 cursor-default text-muted-foreground"
            onClick={(e) => e.preventDefault()}
          >
            {meta.currentPage} / {meta.totalPages}
          </PaginationLink>
        </PaginationItem>

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (meta.currentPage < meta.totalPages)
                goToPage(meta.currentPage + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
