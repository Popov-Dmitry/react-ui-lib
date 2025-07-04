import React, { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export const ProgressDemo = () => {
  const [value, setValue] = useState(0);

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-4 w-1/2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Progress value={30} />
      </div>
      <div className="flex flex-col gap-4 w-1/2">
        <div className="font-bold text-xl dark:text-white">Custom max</div>
        <Progress max={40} value={30} />
      </div>
      <div className="flex flex-col gap-4 w-1/2">
        <div className="font-bold text-xl dark:text-white">Dynamic colors</div>
        <Progress
          colors={{
            0: "var(--geist-foreground)",
            25: "var(--geist-error)",
            50: "var(--geist-warning)",
            75: "var(--geist-highlight-pink)",
            100: "var(--geist-success)"
          }}
          value={value}
        />
        <div className="flex gap-4">
          <Button
            onClick={() => {
              if (value < 100) setValue(value + 10);
            }}
            size="small"
          >
            Increase
          </Button>
          <Button
            onClick={() => {
              if (value > 0) setValue(value - 10);
            }}
            size="small"
            type="secondary"
          >
            Decrease
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-4 w-1/2">
        <div className="font-bold text-xl dark:text-white">Themed</div>
        <Progress type="success" value={100} />
        <Progress type="error" value={10} />
        <Progress type="warning" value={40} />
        <Progress type="secondary" value={70} />
      </div>
    </div>
  );
};