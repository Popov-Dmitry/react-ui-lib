import React from "react";

interface ChoiceboxGroupProps {
  direction: "row" | "column";
  label?: string;
  showLabel?: boolean;
  onChange: React.Dispatch<React.SetStateAction<string>> | React.Dispatch<React.SetStateAction<string[]>>;
  type: "radio" | "checkbox";
  value: string | string[];
  children: React.ReactNode;
  disabled?: boolean;
}

export const ChoiceboxGroup = ({
  direction,
  label,
  showLabel,
  onChange,
  type,
  value,
  children,
  disabled
}: ChoiceboxGroupProps) => {
  return (
    <div className="flex flex-col gap-2">
      {showLabel && label && (
        <label className="font-sans text-[13px] text-[#666666] dark:text-[#a1a1a1]">{label}</label>
      )}
      <div className={`flex ${direction === "row" ? "flex-row" : "flex-col"} gap-4`}>
        {React.Children.map(children, (child) => {
          const props = disabled ? {
            onChange,
            type,
            valueSelected: value,
            disabled
          } : {
            onChange,
            type,
            valueSelected: value
          };
          return React.cloneElement(child as React.ReactElement<any>, props);
        })}
      </div>
    </div>
  );
};

const types = {
  radio: "border-[#005ff2] dark:border-[#47a8ff] bg-white dark:bg-[#0a0a0a] rounded-[50%] after:w-2 after:h-2 after:rounded-[50%] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:bg-[#005ff2] dark:after:bg-[#47a8ff]",
  checkbox: "rounded inline-flex items-center justify-center",
}

const getInputClasses = (isSelected: boolean, type: "radio" | "checkbox") => {
  let className = "relative border w-4 h-4 duration-200";
  if (type === "radio") {
    className += " rounded-[50%] after:w-2 after:h-2 after:rounded-[50%] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 bg-white dark:bg-[#0a0a0a]"
    if (isSelected) {
      className += " border-[#005ff2] dark:border-[#47a8ff] after:bg-[#005ff2] dark:after:bg-[#47a8ff] after:scale-100";
    } else {
      className += " border-[#c9c9c9] dark:border-[#454545] after:bg-[#c9c9c9] dark:after:bg-[#454545] after:scale-0";
    }
  } else {
    className += " rounded inline-flex items-center justify-center";
    if (isSelected) {
      className += " bg-[#005ff2] dark:bg-[#47a8ff] border-[#005ff2] dark:border-[#47a8ff]";
    } else {
      className += " bg-white dark:bg-[#0a0a0a] border-[#c9c9c9] dark:border-[#454545]";
    }
  }

  return className;
};

interface ChoiceboxItemProps {
  title: string;
  description: string;
  value: string;
  type?: keyof typeof types;
  valueSelected?: string | string[];
  onChange?: (value: string | string[]) => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

ChoiceboxGroup.Item = ({
  title,
  description,
  value,
  type = "radio",
  valueSelected,
  onChange,
  disabled,
  children
}: ChoiceboxItemProps) => {
  const isSelected = !!(typeof valueSelected === "string" ? value === valueSelected : valueSelected?.includes(value));

  const onClick = () => {
    if (onChange && !disabled) {
      if (typeof valueSelected === "string") {
        onChange(value);
      } else {
        if (valueSelected) {
          if (isSelected) {
            onChange(valueSelected.filter((item) => item !== value));
          } else {
            onChange([...valueSelected, value]);
          }
        } else {
          onChange([value]);
        }
      }
    }
  };

  return (
    <div
      className={`border ${isSelected ? "border-[#48aeff] dark:border-[#0090ff]" : "border-[#ebebeb] dark:border-[#2e2e2e]"} w-full rounded-md duration-150 ${disabled ? "cursor-not-allowed" : "cursor-pointer"} ${isSelected ? "bg-[#f0f7ff] dark:bg-[#06193a]" : "bg-transparent"}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-4 p-3">
        <div className="flex flex-col gap-1 font-sans text-sm">
          <span
            className={`font-medium${disabled ? " text-[#c9c9c9] dark:text-[#454545]" : isSelected ? " text-[#005ff2] dark:text-[#47a8ff]" : "text-[#171717] dark:text-[#ededed]"}`}>{title}</span>
          <span
            className={disabled ? " text-[#c9c9c9] dark:text-[#454545]" : isSelected ? "text-[#005ff2] dark:text-[#47a8ff]" : "text-[#666666] dark:text-[#a1a1a1]"}>{description}</span>
        </div>
        <div className="flex items-center ml-auto">
          <input
            disabled={disabled}
            type={type}
            value={value}
            checked={isSelected}
            onChange={onClick}
            className="absolute w-[1px] h-[1px] p-0 m-[-1] overflow-hidden whitespace-nowrap border-none"
          />
          <span className={getInputClasses(isSelected, type)}>
            {type === "checkbox" && (
              <svg
                className={`shrink-0 ${isSelected ? "fill-[#005ff2] dark:fill-[#47a8ff]" : "fill-white dark:fill-[#0a0a0a]"}`}
                height="16"
                viewBox="0 0 20 20"
                width="16"
              >
                <path
                  className={`stroke-white dark:stroke-[#0a0a0a]`}
                  d="M14 7L8.5 12.5L6 10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            )}
          </span>
        </div>
      </div>
      {children && isSelected && (
        <div className={`border-t ${isSelected ? "border-[#48aeff] dark:border-[#0090ff]" : "border-[#ebebeb] dark:border-[#2e2e2e]"}`}>
          {children}
        </div>
      )}
    </div>
  );
};
