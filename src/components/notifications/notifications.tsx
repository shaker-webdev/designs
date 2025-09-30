import { notification } from "antd";
import { CloseOutlined, CloseCircleFilled } from "@ant-design/icons";

type NotificationProps = {
  title: string;
  description: string;
};

export const showCustomNotification = ({
  title,
  description,
}: NotificationProps) => {
  notification.open({
    message: null, // we'll fully customize content
    description: (
      <div
        className="relative w-full max-w-md rounded-xl border-[1.5px] border-[#E5E5E5] 
        bg-gradient-to-r from-[#FFF2EB] to-[#FFFFFF] backdrop-blur-[15px] 
        shadow-[2px_9px_12px_-2px_rgba(0,0,0,0.06)] p-4 flex items-start gap-3"
      >
        {/* Icon */}
        <CloseCircleFilled className="text-[#FF4D4F] text-xl flex-shrink-0 mt-0.5" />

        {/* Content */}
        <div className="flex-1">
          <div className="text-[14px] font-bold text-gray-900">{title}</div>
          <div className="text-[12px] font-medium text-gray-600 mt-1">
            {description}
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={() => notification.destroy()}
          className="text-gray-400 hover:text-gray-600"
        >
          <CloseOutlined />
        </button>
      </div>
    ),
    duration: 0, // stays until closed
    className: "custom-ant-notification", // to override default antd padding
    placement: "topRight",
  });
};
