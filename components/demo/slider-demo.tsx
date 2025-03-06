import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";

export const SliderDemo = () => {
  const [value, setValue] = useState<number>(50);

  return (
    <div className="min-h-[100vh] flex items-center justify-center">
      <div className="flex flex-col gap-2">
        <div className="font-bold text-20px dark:text-white">Default</div>
        <Slider onValueChange={setValue} value={value} />
      </div>
    </div>
  );
};