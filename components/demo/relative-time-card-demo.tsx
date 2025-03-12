import React from "react";
import { RelativeTimeCard } from "@/components/ui/relative-time-card";
import { Button } from "@/components/ui/button";

export const RelativeTimeCardDemo = () => {
  return (
    <div className="min-h-[100vh] flex items-center justify-center">
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <RelativeTimeCard date={new Date().getTime()} side="top">
          <Button>Hover Me</Button>
        </RelativeTimeCard>
      </div>
    </div>
  );
};