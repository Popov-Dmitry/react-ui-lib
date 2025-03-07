import React from "react";
import { Spinner } from "@/components/ui/spinner";

export const SpinnerDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-10 items-center justify-center pb-4">
      <div className="flex flex-col gap-5 w-[60%]">
        <div className="font-bold text-20px dark:text-white">Default</div>
        <Spinner />
      </div>
      <div className="flex flex-col gap-5 w-[60%]">
        <div className="font-bold text-20px dark:text-white">Custom size</div>
        <Spinner size={30} />
      </div>
      <div className="flex flex-col gap-5 w-[60%]">
        <div className="font-bold text-20px dark:text-white">Custom color</div>
        <Spinner color="red" />
      </div>
    </div>
  );
};