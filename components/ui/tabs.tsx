import React, { useEffect, useState } from "react";

type TTabVariant = "primary" | "secondary";

export interface ITab {
  title?: string;
  value: string;
  disabled?: boolean;
  icon?: string;
  tooltip?: string;
}

interface TabsProps {
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  tabs: ITab[];
  disabled?: boolean;
  variant?: TTabVariant;
}

interface TabProps extends ITab {
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  variant: TTabVariant;
}

const Tab = ({
  selected,
  setSelected,
  title,
  value,
  disabled = false,
  icon,
  tooltip,
  variant,
}: TabProps) => {
  const isSelected = selected === value;
  const [color, setColor] = useState<string>();

  useEffect(() => {
    if (disabled) {
      setColor("text-[#666666] dark:text-[#a1a1a1]");
    } else {
      if (variant === "primary") {
        setColor(isSelected ? "text-[#171717] dark:text-[#ededed]" : "text-[#666666] dark:text-[#a1a1a1]");
      } else {
        setColor(isSelected ? "text-white dark:text-[#0a0a0a]" : "text-[#171717] dark:text-[#ededed]");
      }
    }
  }, [selected, disabled, variant]);

  if (!title && !icon) {
    return;
  }

  let classes = `relative overflow-visible group box-border font-sans flex gap-2px ${color} ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`;
  if (isSelected) {
    if (variant === "primary") {
      classes += " border-b-2 border-[#171717] dark:border-[#ededed] mb-[-2px]";
    } else if (variant === "secondary") {
      classes += " bg-[#171717] dark:bg-[#ededed]";
    }
  } else {
    if (variant === "secondary") {
      if (disabled) {
        classes += " bg-[#ebebeb] dark:bg-[#1f1f1f]";
      } else {
        classes += " bg-[#00000014] dark:bg-[#ffffff17]";
      }
    }
  }
  if (variant === "primary") {
    classes += " pb-5px";
  } else if (variant === "secondary") {
    classes += " h-[24px] rounded-[6px] text-[13px] px-[6px] items-center";
  }

  return (
    <div
      className={classes}
      onClick={() => {
        if (!disabled) {
          setSelected(value);
        }
      }}
      onMouseEnter={() => {
        if (!disabled && variant !== "secondary") {
          setColor("text-[#171717] dark:text-[#ededed]");
        }
      }}
      onMouseLeave={() => {
        if (variant !== "secondary") {
          setColor(isSelected ? "text-[#171717] dark:text-[#ededed]" : "text-[#666666] dark:text-[#a1a1a1]");
        }
      }}
    >
      {icon && <img src={icon} alt={title} width={16} height={16} />}
      <div>{title}</div>
      {tooltip && (
        <div className="absolute bottom-full mb-8px text-nowrap w-40px flex flex-col items-center opacity-0 transition-opacity group-hover:opacity-100">
          <span className="px-12px py-8px text-13px dark:text-[#171717] text-[#ededed] dark:bg-[#ffffff] bg-[#0a0a0a] rounded-[6px]">
            {tooltip}
          </span>
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#0a0a0a] dark:border-t-white" />
        </div>
      )}
    </div>
  );
};

export const Tabs = ({
  selected,
  setSelected,
  tabs,
  disabled = false,
  variant = "primary",
}: TabsProps) => {
  return (
    <div className={`flex${disabled ? " cursor-not-allowed": ""} ${variant === "primary" ? "gap-24px pb-1px border-b border-[#ededed] dark:border-[#171717]" : "gap-8px"}`}>
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          selected={selected}
          setSelected={setSelected}
          disabled={disabled || tab.disabled}
          variant={variant}
          {...tab}
        />
      ))}
    </div>
  );
};