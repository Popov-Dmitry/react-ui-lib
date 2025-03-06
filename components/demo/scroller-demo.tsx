import React from "react";
import { Scroller } from "@/components/ui/scroller";

export const ScrollerDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-48px items-center justify-center pb-4">
      <div className="flex flex-col gap-[8px]">
        <div className="font-bold text-20px dark:text-white">Vertical</div>
        <Scroller height={220} overflow="y" width="100%">
          <div className="flex flex-col gap-4 w-[400px]">
            <div className="bg-[#171717] dark:bg-[#ededed] h-64 w-64" />
            <div className="bg-[#171717] dark:bg-[#ededed] h-64 w-64" />
          </div>
        </Scroller>
      </div>
      <div className="flex flex-col gap-[8px] w-50%">
        <div className="font-bold text-20px dark:text-white">Horizontal</div>
        <Scroller height="100%" overflow="x" width="100%">
          <div className="flex gap-4 min-w-[120%]">
            <div className="bg-[#171717] dark:bg-[#ededed] h-64 w-64" />
            <div className="bg-[#171717] dark:bg-[#ededed] h-64 w-64" />
            <div className="bg-[#171717] dark:bg-[#ededed] h-64 w-64" />
            <div className="bg-[#171717] dark:bg-[#ededed] h-64 w-64" />
          </div>
        </Scroller>
      </div>
      <div className="flex flex-col gap-[8px] w-50%">
        <div className="font-bold text-20px dark:text-white">Free</div>
        <Scroller height={220} overflow="both" width="100%">
          <div className="grid grid-flow-col grid-rows-2 gap-4">
            {...Array.from({ length: 6 }, (_, i) => (
              <div className="bg-[#171717] dark:bg-[#ededed] h-96 w-96" key={i} />
            ))}
          </div>
        </Scroller>
      </div>
    </div>
  );
};