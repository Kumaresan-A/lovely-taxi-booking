import type { ReactNode } from "react";

export interface ITableColumn<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
  className?: string;
}

export interface IPaginationProps {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export interface ITableProps<T> {
  data: T[];
  columns: ITableColumn<T>[];
  pagination?: IPaginationProps;
  emptyMessage?: string;
  className?: string;
  rowClassName?: string;
  onRowClick?: (item: T) => void;
}
