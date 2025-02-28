import React, { useEffect, useState } from "react";

export interface ITab {
  title?: string;
  value: string;
  disabled?: boolean;
  icon?: string;
}

interface TabsProps {
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  tabs: ITab[];
  textColor?: string;
  inactiveTextColor?: string;
  className?: string;
}

interface TabProps extends ITab {
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  textColor: string;
  inactiveTextColor: string;
}

const Tab = ({
  selected,
  setSelected,
  textColor,
  inactiveTextColor,
  title,
  value,
  disabled = false,
  icon
}: TabProps) => {
  const isSelected = selected === value;
  const [color, setColor] = useState<string>(isSelected ? textColor : inactiveTextColor);

  useEffect(() => {
    if (disabled) {
      setColor(inactiveTextColor);
    } else {
      setColor(isSelected ? textColor : inactiveTextColor);
    }
  }, [selected, disabled]);

  if (!title && !icon) {
    return;
  }

  return (
    <div
      className={`box-border pb-5px flex gap-2px ${disabled ? "cursor-not-allowed" : "cursor-pointer"}${isSelected ? " border-b-2 mb-[-2px]" : ""}`}
      style={{ color: color, borderColor: textColor }}
      onClick={() => {
        if (!disabled) {
          setSelected(value);
        }
      }}
      onMouseEnter={() => {
        if (!disabled) {
          setColor(textColor);
        }
      }}
      onMouseLeave={() => setColor(isSelected ? textColor : inactiveTextColor)}
    >
      {icon && <img src={icon} alt={title} width={16} height={16} />}
      <div>{title}</div>
    </div>
  );
};

export const Tabs = ({
  selected,
  setSelected,
  tabs,
  textColor = "#0a0a0a",
  inactiveTextColor = "#716f6f",
  className
}: TabsProps) => {
  return (
    <div className={`flex gap-24px pb-1px border-b ${className}`} style={{ borderColor: inactiveTextColor }}>
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          selected={selected}
          setSelected={setSelected}
          textColor={textColor}
          inactiveTextColor={inactiveTextColor}
          {...tab}
        />
      ))}
    </div>
  );
};