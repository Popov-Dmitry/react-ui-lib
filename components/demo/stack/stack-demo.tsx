import React from "react";
import { Stack } from "@/components/ui/stack";

export const StackDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Gap</div>
        <Stack gap={3}>
          <div className="bg-gray-1000 h-12 w-12 rounded-md" />
          <div className="bg-gray-1000 h-12 w-12 rounded-md" />
          <div className="bg-gray-1000 h-12 w-12 rounded-md" />
        </Stack>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Padding</div>
        <Stack gap={3}>
          <div className="bg-gray-1000 h-12 w-12 rounded-md p-2">
            <div className="h-full w-full rounded bg-gray-800" />
          </div>
          <div className="bg-gray-1000 h-12 w-12 rounded-md p-2">
            <div className="h-full w-full rounded bg-gray-800" />
          </div>
          <div className="bg-gray-1000 h-12 w-12 rounded-md p-2">
            <div className="h-full w-full rounded bg-gray-800" />
          </div>
        </Stack>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Responsive</div>
        <Stack
          direction={{ sm: "column", lg: "row" }}
          gap={{ sm: 2, md: 5, lg: 10, xl: 15 }}
        >
          <div className="bg-gray-1000 h-12 w-12 rounded-md p-2" />
          <div className="bg-gray-1000 h-12 w-12 rounded-md p-2" />
          <div className="bg-gray-1000 h-12 w-12 rounded-md p-2" />
        </Stack>
      </div>
    </div>
  );
};