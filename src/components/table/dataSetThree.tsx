import { Avatar, message } from "antd";
import type { CustomColumnType } from "./types/table";
import { Delete, Edit, Eye } from "lucide-react";

export interface RoleType {
  id: number; // unique identifier for each row
  roleName: string;
  description: string;
  userCount: number;
  permissionCount: number;
  modifiedOn: string; // ISO date string or formatted date
  modifiedBy: {
    id: number;
    name: string;
    avatar?: string; // optional profile picture URL
    initials?: string; // fallback when no avatar
  };
}

const handleEdit = (record: RoleType) => {
  message.info(`Edit user: ${record.roleName}`);
};

const handleDelete = (record: RoleType) => {
  message.error(`Delete user: ${record.roleName}`);
};

const handleView = (record: RoleType) => {
  message.success(`View user: ${record.roleName}`);
};

export const roleColumns: CustomColumnType<RoleType>[] = [
  {
    title: "Role name",
    dataIndex: "roleName",
    key: "roleName",
    width: 200,
    fixed: "left",
    actions: [
      {
        key: "view",
        label: "View",
        icon: <Eye />,
        onClick: handleView,
      },
      {
        key: "edit",
        label: "Edit",
        icon: <Edit />,
        onClick: handleEdit,
      },
      {
        key: "delete",
        label: "Delete",
        icon: <Delete />,
        onClick: handleDelete,
        danger: true,
      },
    ],
  },
  {
    title: "Description",
    dataIndex: "description",
    key: "description",
    width: 300,
    ellipsis: true,
  },
  {
    title: "User count",
    dataIndex: "userCount",
    key: "userCount",
    width: 120,
    align: "center",
  },
  {
    title: "Permission count",
    dataIndex: "permissionCount",
    key: "permissionCount",
    width: 350,
    align: "center",
  },
  {
    title: "Modified on",
    dataIndex: "modifiedOn",
    key: "modifiedOn",
    width: 400,
  },
  {
    title: "Modified by",
    dataIndex: "modifiedBy",
    key: "modifiedBy",
    width: 200,
    render: (modifiedBy) => (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Avatar src={modifiedBy.avatar}>
          {modifiedBy.initials || modifiedBy.name.charAt(0)}
        </Avatar>
        <span>{modifiedBy.name}</span>
      </div>
    ),
  },
];

export const roleData: RoleType[] = [
  {
    id: 1,
    roleName: "Sales Representative",
    description: "This space is for role descriptions...",
    userCount: 23,
    permissionCount: 23,
    modifiedOn: "16/08/2025, 15:00",
    modifiedBy: {
      id: 101,
      name: "Dianne Russell",
      initials: "D",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
  },
  {
    id: 2,
    roleName: "Sales Manager",
    description: "This space is for role descriptions...",
    userCount: 2,
    permissionCount: 23,
    modifiedOn: "16/08/2025, 15:00",
    modifiedBy: {
      id: 101,
      name: "Dianne Russell",
      initials: "D",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
  },
  {
    id: 3,
    roleName: "Reservations Team",
    description: "This space is for role descriptions...",
    userCount: 2,
    permissionCount: 23,
    modifiedOn: "16/08/2025, 15:00",
    modifiedBy: {
      id: 101,
      name: "Dianne Russell",
      initials: "D",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
  },
  {
    id: 4,
    roleName: "Operations Team",
    description: "This space is for role descriptions...",
    userCount: 5,
    permissionCount: 23,
    modifiedOn: "16/08/2025, 15:00",
    modifiedBy: {
      id: 101,
      name: "Dianne Russell",
      initials: "D",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
  },
  {
    id: 5,
    roleName: "Sales & Reservations",
    description: "This space is for role descriptions...",
    userCount: 2,
    permissionCount: 23,
    modifiedOn: "16/08/2025, 15:00",
    modifiedBy: {
      id: 101,
      name: "Dianne Russell",
      initials: "D",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
  },
];
