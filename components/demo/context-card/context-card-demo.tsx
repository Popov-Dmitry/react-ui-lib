import React from "react";
import { ContextCard } from "../../ui/context-card";

export const ContextCardDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-12 items-center justify-center pb-4">
      <div className="flex flex-col gap-2 px-96 w-full">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <div className="flex justify-between gap-4">
          <ContextCard.Trigger
            content="The Evil Rabbit Jumped over the Fence"
            side="top"
          >
            <span className="dark:text-white">Top</span>
          </ContextCard.Trigger>
          <ContextCard.Trigger
            content="The Evil Rabbit Jumped over the Fence"
            side="bottom"
          >
            <span className="dark:text-white">Bottom</span>
          </ContextCard.Trigger>
          <ContextCard.Trigger
            content="The Evil Rabbit Jumped over the Fence"
            side="left"
          >
            <span className="dark:text-white">Left</span>
          </ContextCard.Trigger>
          <ContextCard.Trigger
            content="The Evil Rabbit Jumped over the Fence"
            side="right"
          >
            <span className="dark:text-white">Right</span>
          </ContextCard.Trigger>
        </div>
      </div>

    </div>
  );
};