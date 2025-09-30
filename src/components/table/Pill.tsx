import React from "react";
import type { ColorDotProps, PillProps } from "./types/table";

const dotSizeClasses = {
  small: "w-1 h-1",
  medium: "w-1.5 h-1.5",
  large: "w-2 h-2",
};

// Color dot component
const ColorDot: React.FC<ColorDotProps> = ({
  size = "medium",
  color = "gray",
}) => {
  const dotSize = dotSizeClasses[size];
  return (
    <span
      className={`inline-block rounded-full ${dotSize}`}
      style={{
        backgroundColor: color,
      }}
    />
  );
};
export const Pill: React.FC<PillProps> = ({
  label = "last",
  className: styles,
  colorDot = {
    show: false,
    position: "before",
  },
}) => {
  //   const appTheme = useTheme();
  //   const { theme } = useAppSelector((state) => state.global);
  const basePillClasses = ` flex justify-center items-center gap-1 border border-neutral-300 rounded-full px-1.5 py-0.5 `;
  //   const textColor =

  if (colorDot?.show)
    return (
      <span
        className={basePillClasses + styles}
        style={{
          color: "red",
        }}
      >
        {colorDot?.position === "before" || undefined ? (
          <>
            <ColorDot {...colorDot} />
            <span>{label}</span>
          </>
        ) : (
          <>
            <span>{label}</span>
            <ColorDot {...colorDot} />
          </>
        )}
      </span>
    );
  return (
    <span
      className={basePillClasses + styles}
      style={{
        color: "red",
      }}
    >
      <span>{label}</span>
    </span>
  );
};
