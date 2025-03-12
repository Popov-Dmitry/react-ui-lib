import React, { useMemo } from "react";
import { Tooltip as ReactTooltip } from 'react-tooltip';

const types = {
  success: "!bg-[#006fff] !text-white",
  warning: "!bg-[#ffad00] !text-[#0a0a0a]",
  error: "!bg-[#f23342] dark:!bg-[#fb0236] !text-white",
  violet: "!bg-[#9340d5] dark:!bg-[#9f00f9] !text-white",
  default: "!bg-[#0a0a0a] dark:!bg-white !text-white dark:!text-[#0a0a0a]",
};

interface TooltipProps {
  children: React.ReactNode;
  text: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  delay?: boolean;
  boxAlign?: "left" | "right" | "center";
  type?: keyof typeof types;
  tip?: boolean;
  center?: boolean;
}

export const Tooltip = ({
  children,
  text,
  position = "top",
  delay = true,
  boxAlign = "center",
  type = "default",
  tip = true,
  center = true
}: TooltipProps) => {
  const id = useMemo(() => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  }, []);

  return (
    <div>
      <div id={id} className="font-sans">{children}</div>
      <ReactTooltip
        anchorSelect={`#${id}`}
        //@ts-ignore
        place={`${position}${{ left: "-start", right: "-end", center: "" }[boxAlign]}`}
        delayShow={delay ? 500 : 0}
        noArrow={!tip}
        className={`!font-sans !text-[13px] !max-w-52 !rounded-lg ${types[type]}${center ? " text-center" : " text-start"}`}
      >
        {text}
      </ReactTooltip>
    </div>
  );
};