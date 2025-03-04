import React from "react";
import { Gauge } from "@/components/ui/gauge";

export const GaugeDemo = () => {
  return (
    <div className="min-h-[100vh] pb-16px flex flex-col gap-48px items-center justify-center">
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
      <div>
        <div className="font-bold text-20px dark:text-white">Default color scale</div>
        <div className="flex gap-32px items-center justify-center mt-8px">
          <Gauge value={14} />
          <Gauge value={34} />
          <Gauge value={68} />
        </div>
      </div>
      <div>
        <div className="font-bold text-20px dark:text-white">Custom color range</div>
        <div className="flex gap-32px items-center justify-center mt-8px">
          {[...Array(11).keys()].map((value) => (
            <Gauge
              key={value}
              value={value * 10}
              size="small"
              colors={{
                '0': '#420c25',
                '10': '#571032',
                '20': '#5d0c34',
                '30': '#5d0c34',
                '50': '#76063f',
                '60': '#ba0056',
                '70': '#f12b82',
                '80': '#e7006d',
                '90': '#ff4d8d',
                '100': '#ffe9f4',
              }}
            />
          ))}
        </div>
      </div>
      <div>
        <div className="font-bold text-20px dark:text-white">Custom secondary color</div>
        <div className="flex gap-32px items-center justify-center mt-8px">
          <Gauge
            value={50}
            colors={{
              primary: '#006efe',
              secondary: '#002f62',
            }}
          />
        </div>
      </div>
      <div>
        <div className="font-bold text-20px dark:text-white">Arc priority</div>
        <div className="flex gap-32px items-center justify-center mt-8px">
          <Gauge
            arcPriority="equal"
            value={80}
            showValue
            colors={{
              primary: '#006efe',
              secondary: '#f13242',
            }}
          />
        </div>
      </div>
      <div>
        <div className="font-bold text-20px dark:text-white">Indeterminate</div>
        <div className="flex gap-32px items-center justify-center">
          <Gauge indeterminate value={25} size="tiny" />
          <Gauge indeterminate value={25} size="small" />
          <Gauge indeterminate value={25} size="medium" />
          <Gauge indeterminate value={25} size="large" />
        </div>
      </div>
    </div>
  );
};