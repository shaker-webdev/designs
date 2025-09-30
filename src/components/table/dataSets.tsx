import type { CustomColumnType } from "./types/table";
import { PillGroup } from "./PillGroup";
import { Pill } from "./Pill";
import { Delete, Edit, Eye } from "lucide-react";
import { message } from "antd";

export interface ProjectType {
  id: number | string;
  title: string;
  description: string;
  status: "active" | "completed" | "on-hold";
  members: string[]; // team members as pills
  startDate: string;
  endDate?: string;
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

export const projectColumns: CustomColumnType<ProjectType>[] = [
  {
    key: "3",
    title: "Title",
    dataIndex: "title",
    width: 600,
    fixed: "left",
  },
  {
    key: "4",
    title: "Description",
    dataIndex: "description",
    width: 400,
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
    key: 5,
    title: "Status",
    dataIndex: "status",
    width: 520,
  },
  {
    key: 6,
    title: "Members",
    dataIndex: "members",
    width: 450,
    render: (_: any, record: ProjectType) => (
      <PillGroup maxVisible={3}>
        {record.members.map((member) => (
          <Pill
            key={member}
            label={member}
            className="rounded-sm border-0 bg-slate-100 px-2"
          />
        ))}
      </PillGroup>
    ),
  },
  {
    key: 7,
    title: "Start Date",
    dataIndex: "startDate",
    width: 350,
  },
  {
    key: 8,
    title: "End Date",
    dataIndex: "endDate",
    width: 450,
  },
  {
    key: 9,
    title: "Actions",
    dataIndex: "actions",
    width: 180,
    fixed: "right",
    actions: [
      {
        key: "view",
        label: "View",
        icon: <Eye />,
        onClick: (record) => console.log("View project:", record),
      },
      {
        key: "edit",
        label: "Edit",
        icon: <Edit />,
        onClick: (record) => console.log("Edit project:", record),
      },
      {
        key: "delete",
        label: "Delete",
        icon: <Delete />,
        danger: true,
        onClick: (record) => console.log("Delete project:", record),
      },
    ],
  },
];

export const projectData: ProjectType[] = [
  {
    id: 1,
    title: "Website Redesign",
    description:
      "Redesign the corporate website with modern UI/UX and responsive design.",
    status: "active",
    members: ["Alice", "Bob", "Mike"],
    startDate: "2025-01-15",
    endDate: "2025-05-30",
  },
  {
    id: 2,
    title: "Mobile App Development",
    description:
      "Develop a cross-platform mobile app for e-commerce customers.",
    status: "on-hold",
    members: ["Eve", "Frank"],
    startDate: "2025-03-01",
    endDate: "2025-09-01",
  },
  {
    id: 3,
    title: "Data Migration",
    description: "Migrate legacy customer data to new cloud infrastructure.",
    status: "completed",
    members: ["Grace", "Henry"],
    startDate: "2024-10-01",
    endDate: "2025-01-10",
  },
  {
    id: 4,
    title: "AI Chatbot Integration",
    description: "Integrate AI-powered chatbot for customer support.",
    status: "active",
    members: ["Ivy", "Jack", "Kim"],
    startDate: "2025-04-05",
  },
];
