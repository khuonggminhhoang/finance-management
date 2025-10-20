export interface AxiosResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  error: string;
  data: T;
  meta: null;
}

export interface IQuerySpecification {
  pageSize?: number;
  pageNumber?: number;
  disablePagination?: boolean;
  sort?: string;
  search?: string;
  searchFields?: string[];
}

export interface IMetaPagination {
  currentPage: number;
  totalItems: number;
  totalPages: number;
  pageSize: number;
}

export interface IResultPaginationData<T> {
  data: T[];
  meta: IMetaPagination;
}

export interface IMonthYear {
  month: number;
  year: number;
}
