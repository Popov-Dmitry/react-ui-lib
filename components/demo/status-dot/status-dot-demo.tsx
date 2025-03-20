import React from "react";
import { StatusDot } from "@/components/ui/status-dot";

export const StatusDotDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <StatusDot state="QUEUED" />
        <StatusDot state="BUILDING" />
        <StatusDot state="ERROR" />
        <StatusDot state="READY" />
        <StatusDot state="CANCELED" />
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Label</div>
        <StatusDot label state="QUEUED" />
        <StatusDot label state="BUILDING" />
        <StatusDot label state="ERROR" />
        <StatusDot label state="READY" />
        <StatusDot label state="CANCELED" />
      </div>
    </div>
  );
};