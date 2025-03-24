import React from "react";

const types = {
  base: "rounded-md shadow-border",
  small: "rounded-md shadow-border-small",
  medium: "rounded-xl shadow-border-medium",
  large: "rounded-xl shadow-border-large",
  tooltip: "rounded-md shadow-tooltip",
  menu: "rounded-xl shadow-menu",
  modal: "rounded-xl shadow-modal",
  fullscreen: "rounded-2xl shadow-fullscreen"
};

interface MaterialProps {
  type: keyof typeof types;
  children: React.ReactNode;
  className?: string;
}

export const Material = ({ type, children, className }: MaterialProps) => {
  return (
    <div className={`bg-background-100 ${types[type]}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
};