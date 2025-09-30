import React, { useState } from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { ActionDropdown } from "./ActionDropdown";
import type { ReusableTableProps, TableData } from "./types/table";
// import { ConfigProvider } from "antd";

export const ReusableTable = <T,>({
  columns,
  data,
  loading = false,
  selectable = false,
  handleRowSelection,
  className,
  pagination = false,
  scroll = { x: "max-content" },
  size = "small",
}: ReusableTableProps<T>) => {
  const antColumns: ColumnsType<T> = columns.map((col) => {
    const column: ColumnsType<T>[number] = {
      title: col.title,
      dataIndex: col.dataIndex,
      key: col.key,
      width: col.width,
      align: col.align || "left",
      fixed: col.fixed,
    };

    column.render = (value: unknown, record: T, index: number) => {
      let cellContent: any = null;

      // Always respect col.render if provided
      if (col.render) {
        cellContent = col.render(value, record, index);
      } else {
        cellContent = value;
      }

      // Wrap with actions dropdown if actions are defined
      if (col.actions && col.actions.length > 0) {
        return (
          <div className="flex items-center justify-center gap-2">
            {cellContent && <div className="min-w-0 flex-1">{cellContent}</div>}
            <div className="flex-shrink-0">
              <ActionDropdown actions={col.actions} record={record} />
            </div>
          </div>
        );
      }

      return cellContent;
    };
    return column;
  });

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const onSelectionChange = (
    newSelectedRowKeys: React.Key[],
    selectedRows: TableData[]
  ) => {
    setSelectedRowKeys(newSelectedRowKeys);
    if (selectable && handleRowSelection)
      handleRowSelection(newSelectedRowKeys, selectedRows);
  };

  const rowSelection = selectable
    ? {
        selectedRowKeys,
        onChange: onSelectionChange,
      }
    : undefined;

  return (
    <div className="w-full">
      {/* <ConfigProvider
        theme={{
          components: {
            Table: {
            borderColor: '#8f8f8f55',
              borderRadius: 0,
              headerBorderRadius: 0,
            },
          },
        }}
      > */}
      <Table
        columns={antColumns}
        dataSource={data}
        loading={loading}
        bordered={true}
        className={className}
        scroll={scroll}
        rowSelection={rowSelection}
        pagination={pagination}
        size={size}
        rowKey={(record) => record.id || record.key}
      />
      {/* </ConfigProvider> */}
    </div>
  );
};
