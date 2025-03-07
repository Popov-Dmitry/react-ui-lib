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
        <label className="font-sans text-[13px] text-[#666666] dark:text-[#a1a1a1]">{label}</label>)}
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

interface ChoiceboxItemProps {
  title: string;
  description: string;
  value: string;
  type?: "radio" | "checkbox";
  valueSelected?: string | string[];
  onChange?: (value: string | string[]) => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

ChoiceboxGroup.Item = ({
                         title,
                         description,
                         value,
                         type,
                         valueSelected,
                         onChange,
                         disabled,
                         children
                       }: ChoiceboxItemProps) => {
  const isSelected = typeof valueSelected === "string" ? value === valueSelected : valueSelected?.includes(value);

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
      className={`border ${isSelected ? "border-[#48aeff] dark:border-[#0090ff]" : "border-[#ebebeb] dark:border-[#2e2e2e]"} w-100% rounded-md duration-150 ${disabled ? "cursor-not-allowed" : "cursor-pointer"} ${isSelected ? "bg-[#f0f7ff] dark:bg-[#06193a]" : "bg-transparent"}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-4 p-3">
        <div className="flex flex-col gap-1 font-sans text-sm">
          <span
            className={`font-medium${disabled ? " text-[#c9c9c9]" : isSelected ? " text-[#005ff2] dark:text-[#47a8ff]" : ""}`}>{title}</span>
          <span
            className={disabled ? " text-[#c9c9c9] dark:text-[#454545]" : isSelected ? "text-[#005ff2] dark:text-[#47a8ff]" : "text-[#666666]"}>{description}</span>
        </div>
        <input
          disabled={disabled}
          type={type}
          value={value}
          checked={isSelected}
          onChange={onClick}
          className="h-5 w-5 ml-auto"
        />
      </div>
      {children && isSelected && (
        <div className={`border-t ${isSelected ? "border-[#48aeff] dark:border-[#0090ff]" : "border-[#ebebeb] dark:border-[#2e2e2e]"}`}>
          {children}
        </div>
      )}
    </div>
  );
};
