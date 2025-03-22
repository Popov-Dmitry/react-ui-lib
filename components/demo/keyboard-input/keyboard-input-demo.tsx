import React from "react";
import { Kbd } from "@/components/ui/keyboard-input";

export const KeyboardInputDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Modifiers</div>
        <div className="flex">
          <Kbd meta />
          <Kbd shift />
          <Kbd alt />
          <Kbd ctrl />
        </div>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Combination</div>
        <div>
          <Kbd meta shift />
        </div>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Small</div>
        <div>
          <Kbd small>/</Kbd>
        </div>
      </div>
    </div>
  );
};