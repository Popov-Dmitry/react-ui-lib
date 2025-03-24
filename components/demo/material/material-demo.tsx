import React from "react";
import { Material } from "@/components/ui/material";

const Placeholder = () => (
  <div style={{ width: '100%', height: 120 }} />
);

export const MaterialDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Types</div>
        <Material type="base">
          <Placeholder />
        </Material>
        <Material type="small">
          <Placeholder />
        </Material>
        <Material type="medium">
          <Placeholder />
        </Material>
        <Material type="large">
          <Placeholder />
        </Material>
        <Material type="tooltip">
          <Placeholder />
        </Material>
        <Material type="menu">
          <Placeholder />
        </Material>
        <Material type="modal">
          <Placeholder />
        </Material>
        <Material type="fullscreen">
          <Placeholder />
        </Material>
      </div>

    </div>
  );
};