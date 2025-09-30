import React from "react";
import type { ReactNode } from "react";
import type { ColumnType, TablePaginationConfig } from "antd/es/table";

export type ColorDotProps = {
  show: boolean;
  color?: string;
  position?: "before" | "after";
  size?: "small" | "medium" | "large";
};

export type PillProps = {
  label: string;
  className?: string;
  colorDot?: ColorDotProps;
};

export interface ActionItem {
  key: string;
  label: string;
  icon?: ReactNode;
  onClick: (record: any) => void;
  danger?: boolean;
}

export interface ColumnConfig {
  key: string;
  title: string | ReactNode;
  dataIndex?: string;
  width?: number;
  type: "text" | "pills" | "custom";
  maxPills?: number; // for pill type columns
  actions?: ActionItem[]; // actions dropdown
  render?: (value: any, record: any, index: number) => ReactNode;
  align?: "left" | "center" | "right";
}

export interface CustomColumnType<T> extends ColumnType<T> {
  actions?: ActionItem[];
}

export interface TableData {
  [key: string]: any;
  id?: string | number;
}

export interface ReusableTableProps<T> {
  columns: CustomColumnType<T>[];
  data: TableData[];
  loading?: boolean;
  selectable?: boolean;
  className?: string;
  pagination?: false | TablePaginationConfig | undefined;
  selectedRowKeys?: React.Key[];
  handleRowSelection?: (
    selectedRowKeys: React.Key[],
    selectedRows: TableData[]
  ) => void;
  scroll?: {
    x?: number | string;
    y?: number | string;
  };
  size?: "small" | "middle" | "large";
}
