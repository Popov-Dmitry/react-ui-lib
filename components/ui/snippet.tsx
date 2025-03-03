import React, { useRef, useState } from "react";

type TSnippetType = "success" | "warning" | "error";

interface SnippetProps {
  text: string | string[];
  width?: string;
  onCopy?: () => void;
  prompt?: boolean;
  dark?: boolean;
  type?: TSnippetType;
}

const variant = {
  default: {
    background: "bg-[#ffffff] dark:bg-[#0a0a0a]",
    text: "text-[#171717] dark:text-[#ededed]",
    fill: "fill-[#171717] dark:fill-[#ededed]"
  },
  inverted: {
    background: "bg-[#0a0a0a] dark:bg-[#ffffff]",
    text: "text-[#ededed] dark:text-[#171717]",
    fill: "fill-[#ededed] dark:fill-[#171717]"
  },
  success: {
    background: "bg-[#f0f7ff] dark:bg-[#06193a]",
    text: "text-[#005ff2] dark:text-[#47a8ff]",
    fill: "fill-[#005ff2] dark:fill-[#47a8ff]"
  },
  warning: {
    background: "bg-[#fff6de] dark:bg-[#2a1700]",
    text: "text-[#aa4d00] dark:text-[#ff9300]",
    fill: "fill-[#aa4d00] dark:fill-[#ff9300]"
  },
  error: {
    background: "bg-[#ffeeef] dark:bg-[#330a11]",
    text: "text-[#d8001b] dark:text-[#ff565f]",
    fill: "fill-[#d8001b] dark:fill-[#ff565f]"
  },
  successInverted: {
    background: "bg-[#06193a] dark:bg-[#f0f7ff]",
    text: "text-[#47a8ff] dark:text-[#005ff2]",
    fill: "fill-[#47a8ff] dark:fill-[#005ff2]"
  },
  warningInverted: {
    background: "bg-[#2a1700] dark:bg-[#fff6de]",
    text: "text-[#ff9300] dark:text-[#aa4d00]",
    fill: "fill-[#ff9300] dark:fill-[#aa4d00]"
  },
  errorInverted: {
    background: "bg-[#330a11] dark:bg-[#ffeeef]",
    text: "text-[#ff565f] dark:text-[#d8001b]",
    fill: "fill-[#ff565f] dark:fill-[#d8001b]"
  }
};

const getVariant = (inverted: boolean, type: TSnippetType | undefined) => {
  switch (type) {
    case "success":
      return inverted ? variant.successInverted : variant.success;
    case "warning":
      return inverted ? variant.warningInverted : variant.warning;
    case "error":
      return inverted ? variant.errorInverted : variant.error;
    default:
      return inverted ? variant.inverted : variant.default;
  }
};

export const Snippet = ({
  text,
  width = "100%",
  onCopy,
  prompt = true,
  dark = false,
  type
}: SnippetProps) => {
  const [animation, setAnimation] = useState<boolean>(false);
  const animationTimeout = useRef<NodeJS.Timeout>(null);
  const _text = typeof text === "string" ? [text] : text;
  const borderColor = dark ? "border-[#ffffff24] dark:border-[#00000014]" : "border-[#00000014] dark:border-[#ffffff24]";
  const colors = getVariant(dark, type);

  const onClick = () => {
    if (animationTimeout.current) {
      clearTimeout(animationTimeout.current);
    }
    setAnimation(true);
    animationTimeout.current = setTimeout(() => setAnimation(false), 2000);

    navigator.clipboard.writeText(_text.reduce((prev, curr) => prev + "\n" + curr));

    if (onCopy) {
      onCopy();
    }
  };

  return (
    <div
      className={`flex px-12px py-10px rounded-[6px] border ${borderColor} ${colors.background}`}
      style={{ width: width }}
    >
      <style>
        {`
        @keyframes fadeOut {
          0% {
            opacity: 1;
            scale: 1;
          }
          20% {
            opacity: 0;
            scale: .5;
          }
          80% {
            opacity: 0;
            scale: .5;
          }
          100% {
            opacity: 1;
            scale: 1;
          }
        }
        @keyframes fadeIn {
          0% {
            opacity: 0;
            scale: .5;
          }
          20% {
            opacity: 1;
            scale: 1;
          }
          80% {
            opacity: 1;
            scale: 1;
          }
          100% {
            opacity: 0;
            scale: 0.5;
          }
        }
      `}
      </style>
      <div className="mr-12px">
        {_text.map((item) => (
          <div key={item} className={`font-mono text-13px ${prompt ? "before:content-['$_']" : ""} ${colors.text}`}>
            {item}
          </div>
        ))}
      </div>
      <div className={`ml-auto cursor-pointer relative`}>
        <svg
          height="16"
          strokeLinejoin="round"
          viewBox="0 0 16 16"
          width="16"
          className={`absolute top-0 right-0 z-10 ${colors.fill}`}
          onClick={onClick}
          style={{ animation: animation ? "fadeOut 1s ease-out forwards" : "none" }}
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M2.75 0.5C1.7835 0.5 1 1.2835 1 2.25V9.75C1 10.7165 1.7835 11.5 2.75 11.5H3.75H4.5V10H3.75H2.75C2.61193 10 2.5 9.88807 2.5 9.75V2.25C2.5 2.11193 2.61193 2 2.75 2H8.25C8.38807 2 8.5 2.11193 8.5 2.25V3H10V2.25C10 1.2835 9.2165 0.5 8.25 0.5H2.75ZM7.75 4.5C6.7835 4.5 6 5.2835 6 6.25V13.75C6 14.7165 6.7835 15.5 7.75 15.5H13.25C14.2165 15.5 15 14.7165 15 13.75V6.25C15 5.2835 14.2165 4.5 13.25 4.5H7.75ZM7.5 6.25C7.5 6.11193 7.61193 6 7.75 6H13.25C13.3881 6 13.5 6.11193 13.5 6.25V13.75C13.5 13.8881 13.3881 14 13.25 14H7.75C7.61193 14 7.5 13.8881 7.5 13.75V6.25Z"
          />
        </svg>
        <svg
          height="16"
          strokeLinejoin="round"
          viewBox="0 0 16 16"
          width="16"
          className={`absolute top-0 right-0 ${colors.fill} opacity-0`}
          style={{ animation: animation ? "fadeIn 1s ease-out forwards" : "none" }}
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.5607 3.99999L15.0303 4.53032L6.23744 13.3232C5.55403 14.0066 4.44599 14.0066 3.76257 13.3232L4.2929 12.7929L3.76257 13.3232L0.969676 10.5303L0.439346 9.99999L1.50001 8.93933L2.03034 9.46966L4.82323 12.2626C4.92086 12.3602 5.07915 12.3602 5.17678 12.2626L13.9697 3.46966L14.5 2.93933L15.5607 3.99999Z"
          />
        </svg>
      </div>
    </div>
  );
};