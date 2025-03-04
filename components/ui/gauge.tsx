import React from "react";

const sizes = {
  tiny: 20,
  small: 32,
  medium: 64,
  large: 128,
};

type TArcPriority = "default" | "equal";

interface IPrimarySecondaryColors {
  primary: string;
  secondary: string;
}

interface GaugeProps {
  size?: keyof typeof sizes;
  value: number;
  colors?: { [name: string]: string } | IPrimarySecondaryColors;
  showValue?: boolean;
  arcPriority?: TArcPriority
  indeterminate?: boolean;
}

const gapPercent = {
  tiny: 9,
  small: 6,
  medium: 5,
  large: 5,
};

const rotate = {
  tiny: `rotate-[calc(1turn_-_90deg_-_(9*3.6deg))]`,
  small: `rotate-[calc(1turn_-_90deg_-_(6*3.6deg))]`,
  medium: `rotate-[calc(1turn_-_90deg_-_(5*3.6deg))]`,
  large: `rotate-[calc(1turn_-_90deg_-_(5*3.6deg))]`,
};

export const Gauge = ({ size = "medium", value, colors, showValue = false }: GaugeProps) => {
  const r = size === "tiny" ? 42.5 : 45;
  const circumference = 2 * r * Math.PI;

  return (
    <div
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={value}
      className="relative"
      role="progressbar"
    >
      <svg aria-hidden="true" fill="none" height={sizes[size]} width={sizes[size]} strokeWidth="2" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={r}
          strokeWidth="10"
          strokeDashoffset="0"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${rotate[size]} scale-y-[-1] origin-center`}
          stroke="#ffffff24"
          strokeDasharray={`${circumference * (100 - 2 * gapPercent[size] - value) / 100} ${circumference}`}
        />
        <circle
          cx="50"
          cy="50"
          r={r}
          strokeWidth="10"
          strokeDashoffset="0"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="rotate-[-90deg] origin-center"
          stroke="#ffae00"
          strokeDasharray={`${circumference * value / 100} ${circumference}`}
        />
      </svg>
      {showValue && size !== "tiny" && (
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <p
            className={`text-[#171717] dark:text-[#ededed] ${{ small: "text-11px", medium: "text-18px", large: "text-32px" }[size]}`}
            // style="--text-color:inherit;--text-size:2rem;--text-line-height:2.5rem;--text-letter-spacing:-0.049375rem;--text-weight:600"
          >
            {value}
          </p>
        </div>
      )}
    </div>
  );
};