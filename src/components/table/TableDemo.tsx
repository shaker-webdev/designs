import React from "react";
import {
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { ReusableTable } from "./ReusableTable";
import type { CustomColumnType, TableData } from "./types/table";
import { message } from "antd";
import { Pill } from "./Pill";
import { PillGroup } from "./PillGroup";
import { projectColumns, projectData } from "./dataSets";
import { orderColumns, orderData } from "./dataSetTwo";
import { roleColumns, roleData } from "./dataSetThree";

export interface DataType {
  id: number;
  name: string;
  email: string;
  role: string;
  skills: string[];
}

export const TableDemo: React.FC = () => {
  const sampleData: DataType[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      skills: ["React", "Node", "Python", "Typescript", "Java"],
      role: "Senior Developer",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      skills: ["Vue", "Next.js"],
      role: "Frontend Developer",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@example.com",
      skills: ["Java", "Spring", "MySql", "Aws"],
      role: "Backend Developer",
    },
    {
      id: 4,
      name: "Sarah Wilson",
      email: "sarah@example.com",
      skills: [
        "UI/UX",
        "Figma",
        "Adobe XD",
        "Photoshop",
        "Illustrator",
        "Sketch",
      ],
      role: "UI/UX Designer",
    },
  ];

  const handleEdit = (record: any) => {
    message.info(`Edit user: ${record.name}`);
  };

  const handleDelete = (record: any) => {
    message.error(`Delete user: ${record.name}`);
  };

  const handleView = (record: any) => {
    message.success(`View user: ${record.name}`);
  };

  const columns: CustomColumnType<DataType>[] = [
    {
      title: (
        <div className="flex items-center gap-2">
          <UserOutlined />
          <span>Name</span>
        </div>
      ),
      dataIndex: "name",
      width: 200,
      fixed: "left",
    },
    {
      title: "Email",
      dataIndex: "email",
      width: 200,
      fixed: "left",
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
      title: "Skills",
      dataIndex: "skills",
      width: 350,
      render: (_: any, record: DataType) => (
        <>
          <PillGroup maxVisible={2}>
            {record.skills.map((skill) => (
              <Pill
                key={skill}
                label={skill}
                className="rounded-sm border-teal-200 !text-blue"
                colorDot={{
                  show: true,
                  color: "dodgerblue",
                }}
              />
            ))}
          </PillGroup>
        </>
      ),
    },
    {
      title: "Role",
      dataIndex: "role",
      width: 300,
    },
  ];

  const handleSelectionChange = (
    selectedRowKeys: React.Key[],
    selectedRows: TableData[]
  ) => {
    console.warn("IN THE PARENT", selectedRowKeys);
    console.warn("IN THE PARENT", selectedRows);
  };

  // const scroll = {
  //   x: 'max-content', // This is crucial for fixed columns
  // };

  const scroll = {
    x: 1000, // This is crucial for fixed columns
  };

  return (
    <div className="flex w-full flex-col gap-7">
      <div className="mt-2" />
      <ReusableTable
        columns={columns}
        data={sampleData}
        loading={false}
        selectable={true}
        handleRowSelection={handleSelectionChange}
        scroll={{ x: 1000 }}
        size="middle"
      />
      <hr />
      <ReusableTable
        columns={projectColumns}
        data={projectData}
        loading={false}
        selectable={true}
        handleRowSelection={handleSelectionChange}
        size="middle"
        scroll={{ x: 10000 }}
      />
      <hr />
      <ReusableTable
        columns={roleColumns}
        data={roleData}
        loading={false}
        selectable={true}
        scroll={{ x: 3000 }}
        handleRowSelection={handleSelectionChange}
        size="middle"
      />

      <hr />
      <ReusableTable
        columns={orderColumns}
        data={orderData}
        loading={false}
        selectable={false}
        handleRowSelection={handleSelectionChange}
        size="middle"
      />

      <p className="">Hello</p>
      <div className="mt-2" />
    </div>
  );
};
