import React, { useEffect, useRef, useState } from "react";

type TOverflowType = "x" | "y" | "both";

interface ScrollerProps {
  children: React.ReactNode;
  overflow: TOverflowType;
  height?: number | string;
  width?: number | string;
  withButtons?: boolean;
  childrenContainerClassName?: string;
}

export const Scroller = ({
                           children,
                           overflow,
                           height = "100%",
                           width = "100%",
                           withButtons,
                           childrenContainerClassName
                         }: ScrollerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showTopOverlay, setShowTopOverlay] = useState(false);
  const [showBottomOverlay, setShowBottomOverlay] = useState(false);
  const [showLeftOverlay, setShowLeftOverlay] = useState(false);
  const [showRightOverlay, setShowRightOverlay] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const { scrollTop, scrollLeft, scrollHeight, scrollWidth, clientHeight, clientWidth } = containerRef.current;
        setShowTopOverlay((overflow === "y" || overflow === "both") && scrollTop > 0);
        setShowBottomOverlay((overflow === "y" || overflow === "both") && scrollTop + clientHeight < scrollHeight);
        setShowLeftOverlay((overflow === "x" || overflow === "both") && scrollLeft > 0);
        setShowRightOverlay((overflow === "x" || overflow === "both") && scrollLeft + clientWidth < scrollWidth);
      }
    };

    handleScroll();
    const element = containerRef.current;
    element?.addEventListener("scroll", handleScroll);
    return () => element?.removeEventListener("scroll", handleScroll);
  }, [overflow]);

  return (
    <div
      className={`relative overflow-hidden flex flex-col gap-2`}
      style={{ width, height }}
    >
      <style>
        ${`
          .hideScrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          
          .hideScrollbar::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
      <div
        className={`hideScrollbar overflow-auto ${childrenContainerClassName || ""}`}
        ref={containerRef}
      >
        {children}
      </div>
      <div className={`absolute ${showTopOverlay ? "top-0" : "-top-10"} left-0 right-0 w-full h-10 bg-gradient-to-b  from-white dark:from-black/75 to-white/0 duration-300`} />
      <div className={`absolute ${showBottomOverlay ? "bottom-0" : "-bottom-10"} left-0 right-0 w-full h-10 bg-gradient-to-t  from-white dark:from-black/75 to-white/0 duration-300`} />
      <div className={`absolute top-0 bottom-0 ${showLeftOverlay ? "left-0" : "-left-10"} w-10 h-full bg-gradient-to-r  from-white dark:from-black/75 to-white/0 duration-300`} />
      <div className={`absolute top-0 bottom-0 ${showRightOverlay ? "right-0" : "-right-10"} w-10 h-full bg-gradient-to-l  from-white dark:from-black/75 to-white/0 duration-300`} />
    </div>
  );
};