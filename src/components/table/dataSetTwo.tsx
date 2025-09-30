import type { CustomColumnType } from "./types/table";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { PillGroup } from "./PillGroup";
import { Pill } from "./Pill";
import { message } from "antd";

export interface OrderType {
  id: number | string;
  orderNumber: string;
  customerName: string;
  items: string[]; // each pill could represent an item/product
  totalAmount: number;
}

const handleEdit = (record: any) => {
  message.info(`Edit user: ${record.name}`);
};

const handleDelete = (record: any) => {
  message.error(`Delete user: ${record.name}`);
};

const handleView = (record: any) => {
  message.success(`View user: ${record.name}`);
};

export const orderColumns: CustomColumnType<OrderType>[] = [
  {
    title: "",
    dataIndex: "",
    width: 0,
    fixed: "left",
  },
  {
    title: "Order #",
    dataIndex: "orderNumber",
    width: 100,
    fixed: "left",
  },
  {
    title: "Customer",
    dataIndex: "customerName",
    width: 130,
    actions: [
      {
        key: "view",
        label: "View",
        icon: <EyeOutlined />,
        onClick: handleView,
      },
      {
        key: "edit",
        label: "Edit",
        icon: <EditOutlined />,
        onClick: handleEdit,
      },
      {
        key: "delete",
        label: "Delete",
        icon: <DeleteOutlined />,
        onClick: handleDelete,
        danger: true,
      },
    ],
  },
  {
    title: "Items",
    dataIndex: "items",
    width: 250,
    render: (_: any, record: OrderType) => (
      <PillGroup maxVisible={3} tooltipPlacement="bottom">
        {record.items.map((item) => (
          <Pill
            key={item}
            label={item}
            colorDot={{
              show: true,
              position: "before",
              color: "#4f3cab",
            }}
            className="rounded-full border"
          />
        ))}
      </PillGroup>
    ),
  },
  {
    title: "Total Amount",
    dataIndex: "totalAmount",
    width: 150,
    render: (value: number) => `₹${value.toFixed(2)}`,
  },
  {
    title: "Actions",
    dataIndex: "actions",
    width: 70,
    actions: [
      {
        key: "view",
        label: "View",
        icon: <EyeOutlined />,
        onClick: (record) => console.log("View order:", record),
      },
      {
        key: "edit",
        label: "Edit",
        icon: <EditOutlined />,
        onClick: (record) => console.log("Edit order:", record),
      },
      {
        key: "delete",
        label: "Delete",
        icon: <DeleteOutlined />,
        danger: true,
        onClick: (record) => console.log("Delete order:", record),
      },
    ],
  },
];

export const orderData: OrderType[] = [
  {
    id: 1,
    orderNumber: "ORD-1001",
    customerName: "Alice Johnson",
    items: ["Laptop", "Mouse", "Keyboard"],
    totalAmount: 95000,
  },
  {
    id: 2,
    orderNumber: "ORD-1002",
    customerName: "Bob Smith",
    items: ["smart", "earbud", "watch"],
    totalAmount: 48000,
  },
  {
    id: 3,
    orderNumber: "ORD-1003",
    customerName: "Charlie Davis",
    items: ["Tablet", "Mobile", "Bluetooth"],
    totalAmount: 30000,
  },
  {
    id: 4,
    orderNumber: "ORD-1004",
    customerName: "Diana Prince",
    items: ["Monitor", "HDMI", "Webcam", "Stand"],
    totalAmount: 42000,
  },
];
