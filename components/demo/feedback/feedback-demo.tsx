import React from "react";
import { Feedback } from "@/components/ui/feedback";

export const FeedbackDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <div className="hidden justify-center xl:flex">
          <Feedback label="Feedback" />
        </div>
      </div>
      <div className="flex flex-col gap-2 w-3/4 items-center">
        <div className="font-bold text-xl dark:text-white">Inline</div>
        <Feedback type="inline" label="Was this helpful?" />
      </div>
    </div>
  );
};