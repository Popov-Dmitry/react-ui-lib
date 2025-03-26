import React from "react";
import { LoadingDots } from "@/components/ui/loading-dots";

export const LoadingDotsDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <LoadingDots />
        <LoadingDots size={4} />
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">With text</div>
        <LoadingDots size={4}>
          <div className="text-gray-900 text-sm font-sans">Loading</div>
        </LoadingDots>
      </div>
    </div>
  );
};