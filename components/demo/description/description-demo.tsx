import React from "react";
import { Description } from "@/components/ui/description";

export const DescriptionDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Description
          content="Data about this section."
          title="Section Title"
          tooltip="Additional context about what this section refers to."
        />
      </div>
    </div>
  );
};