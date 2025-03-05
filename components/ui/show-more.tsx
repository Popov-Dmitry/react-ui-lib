import React from "react";

interface ShowMoreProps {
  expanded: boolean;
  onClick: React.Dispatch<React.SetStateAction<boolean>>;
  noBorder?: boolean;
  className?: string;
}

export const ShowMore = ({ expanded = false, onClick, noBorder = false, className = "" }: ShowMoreProps) => {
  return (
    <div className={`w-[calc(100%_-_40px)] flex items-center justify-center min-h-[30px] ${className}`}>
      {!noBorder && <div className="h-[1px] -translate-x-[1px] flex-grow bg-[#00000014]" />}
      <div className="rounded-[99px] bg-[#fff] dark:bg-[#000]">
        <button
          type="submit"
          className="h-[32px] px-[12px] text-[14px] rounded-[100px] text-[#171717] dark:text-[#ffffff] font-sans bg-[#ffffff] dark:bg-[#171717] font-medium border border-[#00000014] duration-150"
          onClick={() => onClick(!expanded)}
        >
          <span className="text-nowrap inline-block">
            <div className="flex items-center">
              Show {expanded ? "Less" : "More"}
              <span className={`inline-flex ml-[4px] duration-200${expanded ? " rotate-180" : ""}`}>
                <svg
                  height="16"
                  stroke-linejoin="round"
                  viewBox="0 0 16 16"
                  width="16"
                  fill="#171717"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12.0607 6.74999L11.5303 7.28032L8.7071 10.1035C8.31657 10.4941 7.68341 10.4941 7.29288 10.1035L4.46966 7.28032L3.93933 6.74999L4.99999 5.68933L5.53032 6.21966L7.99999 8.68933L10.4697 6.21966L11 5.68933L12.0607 6.74999Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </div>
          </span>
        </button>
      </div>
      {!noBorder && <div className="h-[1px] translate-x-[1px] flex-grow bg-[#00000014]" />}
    </div>
  );
};