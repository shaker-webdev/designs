import React from "react";
import { Dropdown, Button } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import type { ActionItem } from "./types/table";

interface ActionDropdownProps {
  actions: ActionItem[];
  record: any;
  className?: string;
}

export const ActionDropdown: React.FC<ActionDropdownProps> = ({
  actions,
  record,
  className,
}) => {
  const menuItems = actions.map((action) => ({
    key: action.key,
    label: (
      <div className="flex items-center gap-2">
        {action.icon && <span>{action.icon}</span>}
        <span>{action.label}</span>
      </div>
    ),
    onClick: () => action.onClick(record),
    danger: action.danger,
  }));

  return (
    <Dropdown
      menu={{ items: menuItems, className: "custom-scrollbar" }}
      trigger={["click"]}
      placement="bottomRight"
      overlayClassName="custom-scrollbar"
    >
      <Button
        type="text"
        size="small"
        icon={<MoreOutlined />}
        className={`${className}`}
      />
    </Dropdown>
  );
};
