import React, { useEffect, useState } from "react";
import { Tooltip } from "@/components/ui/tooltip";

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
  variant,
}: TabProps) => {
  const isSelected = selected === value;
  const [color, setColor] = useState<string>();

  useEffect(() => {
    if (disabled) {
      setColor("text-gray-900");
    } else {
      if (variant === "primary") {
        setColor(isSelected ? "text-gray-1000" : "text-gray-900");
      } else {
        setColor(isSelected ? "text-background-100" : "text-gray-1000");
      }
    }
  }, [selected, disabled, variant]);

  if (!title && !icon) {
    return;
  }

  let classes = `relative overflow-visible box-border font-sans flex gap-0.5 ${color} ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`;
  if (isSelected) {
    if (variant === "primary") {
      classes += " border-b-2 border-gray-1000 -mb-0.5";
    } else if (variant === "secondary") {
      classes += " bg-gray-1000";
    }
  } else {
    if (variant === "secondary") {
      if (disabled) {
        classes += " bg-gray-200";
      } else {
        classes += " bg-gray-alpha-200";
      }
    }
  }
  if (variant === "primary") {
    classes += " pb-[5px]";
  } else if (variant === "secondary") {
    classes += " h-6 rounded-md text-[13px] px-1.5 items-center";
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
          setColor("text-gray-1000");
        }
      }}
      onMouseLeave={() => {
        if (variant !== "secondary") {
          setColor(isSelected ? "text-gray-1000" : "text-gray-900");
        }
      }}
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
  disabled = false,
  variant = "primary",
}: TabsProps) => {
  return (
    <div className={`flex${disabled ? " cursor-not-allowed": ""} ${variant === "primary" ? "gap-6 pb-[1px] border-b border-accents-2" : "gap-2"}`}>
      {tabs.map((tab) => tab.tooltip ? (
        <Tooltip text={tab.tooltip}>
          <Tab
            key={tab.value}
            selected={selected}
            setSelected={setSelected}
            disabled={disabled || tab.disabled}
            variant={variant}
            {...tab}
          />
        </Tooltip>
      ) : (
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