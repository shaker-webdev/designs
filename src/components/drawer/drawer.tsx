import React, { useState } from "react";
import { Button, Drawer } from "antd";

const DrawerDemo: React.FC = () => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={showDrawer}>
        Open
      </Button>

      <Drawer
        className="rounded-xl bg-gray-100 bg-opacity-85 bg-clip-padding backdrop-blur-[5px] backdrop-contrast-100 backdrop-saturate-100 backdrop-filter"
        style={{
          backgroundColor: "#f0f0f0",
        }}
        title={<p>Header</p>}
        placement="right"
        height="calc(100vh - 80px)"
        closeIcon={null}
        open={open}
        mask={true}
        footer={
          <div className="flex justify-end gap-3 pt-4">
            <Button onClick={onClose} className="px-6">
              Cancel
            </Button>
            <Button className="px-6">Save</Button>
          </div>
        }
        styles={{
          wrapper: {
            top: "20px",
            right: "20px",
            height: "calc(100vh - 40px)",
            borderRadius: "16px",
            width: "520px",
          },
          content: {
            borderRadius: "16px",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
            overflow: "hidden",
          },
          header: {
            padding: "16px 30px",
            marginTop: "16px",
            borderImage: `linear-gradient(to right, #fff, #F3F1F1,#fff) 1`,
            borderBottomWidth: "1px",
          },
          body: {
            padding: "26px 30px",
            overflowX: "hidden",
            borderRadius: "18px",
            borderBottomWidth: "1px",
            borderColor: `#fff`,
            scrollbarWidth: "none",
          },
          footer: {
            padding: "22px 24px",
          },
          mask: {
            backdropFilter: "blur(4px)",
            backgroundColor: "rgba(0, 0, 0, 0.25)",
          },
        }}
      >
        <p>item 1</p>
        <p>item 1</p>
        <p>item 1</p>
        <p>item 1</p>
      </Drawer>

      <style>{`
        .role-tabs .ant-tabs-tab {
          padding: 12px 0;
          font-weight: 500;
        }
        
        .role-tabs .ant-tabs-ink-bar {
          background-color: "#000";
        }
        .role-tabs .ant-tabs-nav::before {
          border-bottom-width: 1px;
          left: -30px !important;
          right: -30px !important;
          width: auto !important;
        }
       
        .ant-radio-wrapper {
          align-items: flex-start;
          line-height: 1.5;
        }

        .ant-drawer-footer {
          border-top: none !important;
        }
      `}</style>
    </>
  );
};

export default DrawerDemo;
