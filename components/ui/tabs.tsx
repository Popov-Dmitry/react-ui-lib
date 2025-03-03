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
}

const Tab = ({
  selected,
  setSelected,
  title,
  value,
  disabled = false,
  icon,
  tooltip
}: TabProps) => {
  const isSelected = selected === value;
  const [color, setColor] = useState<string>(isSelected ? "text-[#171717] dark:text-[#ededed]" : "text-[#666666] dark:text-[#a1a1a1]");

  useEffect(() => {
    if (disabled) {
      setColor("text-[#666666] dark:text-[#a1a1a1]");
    } else {
      setColor(isSelected ? "text-[#171717] dark:text-[#ededed]" : "text-[#666666] dark:text-[#a1a1a1]");
    }
  }, [selected, disabled]);

  if (!title && !icon) {
    return;
  }

  return (
    <div
      className={`relative overflow-visible group box-border pb-5px flex gap-2px ${color} ${disabled ? "cursor-not-allowed" : "cursor-pointer"}${isSelected ? " border-b-2 border-[#171717] dark:border-[#ededed] mb-[-2px]" : ""}`}
      onClick={() => {
        if (!disabled) {
          setSelected(value);
        }
      }}
      onMouseEnter={() => {
        if (!disabled) {
          setColor("text-[#171717] dark:text-[#ededed]");
        }
      }}
      onMouseLeave={() => setColor(isSelected ? "text-[#171717] dark:text-[#ededed]" : "text-[#666666] dark:text-[#a1a1a1]")}
    >
      {icon && <img src={icon} alt={title} width={16} height={16} />}
      <div>{title}</div>
      {tooltip && (
        <div className="absolute bottom-full mb-8px text-nowrap w-40px flex flex-col items-center opacity-0 transition-opacity group-hover:opacity-100">
          <span className="px-12px py-8px text-13px dark:text-[#171717] text-[#ededed] dark:bg-[#ffffff] bg-[#0a0a0a] rounded-[6px]">
            {tooltip}
          </span>
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black" />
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
    <div className={`flex gap-24px pb-1px border-b border-[#ededed] dark:border-[#171717]`}>
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          selected={selected}
          setSelected={setSelected}
          disabled={disabled || tab.disabled}
          {...tab}
        />
      ))}
    </div>
  );
};