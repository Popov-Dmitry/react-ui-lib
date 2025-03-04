import React from "react";
import { Gauge } from "@/components/ui/gauge";

export const GaugeDemo = () => {
  return (
    <div className="h-[100vh] flex flex-col gap-48px items-center justify-center">
      <div>
        <div className="font-bold text-20px dark:text-white">Default</div>
        <div className="flex gap-32px items-center justify-center">
          <Gauge value={50} size="tiny" />
          <Gauge value={50} size="small" />
          <Gauge value={50} size="medium" />
          <Gauge value={50} size="large" />
        </div>
      </div>
      <div>
        <div className="font-bold text-20px dark:text-white">Label</div>
        <div className="flex gap-32px items-center justify-center">
          <Gauge value={80} size="tiny" showValue />
          <Gauge value={100} size="tiny" showValue />
          <Gauge value={80} size="small" showValue />
          <Gauge value={100} size="small" showValue />
          <Gauge value={80} size="medium" showValue />
          <Gauge value={100} size="medium" showValue />
          <Gauge value={80} size="large" showValue />
          <Gauge value={100} size="large" showValue />
        </div>
      </div>
    </div>
  );
};