import React from "react";

interface SnippetProps {
  text: string | string[];
  width?: string;
  onCopy?: () => void;
  prompt?: boolean;
  backgroundColor?: string;
  textColor?: string;
}

export const Snippet = ({
  text,
  width = "100%",
  onCopy,
  prompt = true,
  backgroundColor = "#0a0a0a",
  textColor = "#dddddd"
}: SnippetProps) => {
  const _text = typeof text === "string" ? [text] : text;

  return (
    <div
      className="flex px-12px py-10px border border-gray-50 rounded-[6px]"
      style={{ backgroundColor: backgroundColor, width: width }}
    >
      <div className="mr-12px">
        {_text.map((item) => (
          <div
            className={`font-mono text-13px ${prompt ? "before:content-['$_']" : ""}`}
            style={{ color: textColor }}
          >
            {item}
          </div>
        ))}
      </div>
      <svg
        width={_text.length > 1 ? "22px" : "18px"}
        height={_text.length > 1 ? "22px" : "18px"}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ml-auto cursor-pointer"
        onClick={onCopy}
      >
        <path
          d="M6 11C6 8.17157 6 6.75736 6.87868 5.87868C7.75736 5 9.17157 5 12 5H15C17.8284 5 19.2426 5 20.1213 5.87868C21 6.75736 21 8.17157 21 11V16C21 18.8284 21 20.2426 20.1213 21.1213C19.2426 22 17.8284 22 15 22H12C9.17157 22 7.75736 22 6.87868 21.1213C6 20.2426 6 18.8284 6 16V11Z"
          stroke={textColor}
          stroke-width="1.5"
        />
        <path
          d="M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5"
          stroke={textColor}
          stroke-width="1.5"
        />
      </svg>
    </div>
  );
};