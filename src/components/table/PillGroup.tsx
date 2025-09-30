import React, { Children, isValidElement } from "react";
import { Tooltip } from "antd";
import type { TooltipPlacement } from "antd/es/tooltip";

interface PillGroupProps {
  children: React.ReactNode;
  maxVisible?: number;
  tooltipPlacement?: TooltipPlacement | undefined;
}

export const PillGroup: React.FC<PillGroupProps> = ({
  children,
  maxVisible = 3,
  tooltipPlacement = "right",
}) => {
  const pillsArray = Children.toArray(children).filter(isValidElement);
  if (pillsArray.length === 0) return null;

  const visiblePills = pillsArray.slice(0, maxVisible);
  const remainingCount = pillsArray.length - maxVisible;

  const allPillsContent = (
    <div className="m-1 flex max-w-xs flex-wrap gap-2">{pillsArray}</div>
  );

  return (
    <div className="relative flex flex-wrap gap-1">
      {visiblePills}

      {remainingCount > 0 && (
        <Tooltip
          title={allPillsContent}
          arrow={false}
          placement={tooltipPlacement}
          color="cyan"
          className="p-3"
        >
          <button
            style={{
              color: "gray",
            }}
            className="inline-flex items-center rounded-lg border border-border-dark px-2 py-0.5 text-sm font-medium dark:border-border-light"
          >
            +{remainingCount}
          </button>
        </Tooltip>
      )}
    </div>
  );
};
