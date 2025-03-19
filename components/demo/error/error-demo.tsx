import React from "react";
import { Error } from "@/components/ui/error";

export const ErrorDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-10 items-center justify-center py-4">
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Error>This email address is already in use.</Error>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">Custom label</div>
        <Error label="Email Error">This email address is already in use.</Error>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">Sizes</div>
        <div className="flex gap-6">
          <Error size="small">This email is in use.</Error>
          <Error>This email is in use.</Error>
          <Error size="large">This email is in use.</Error>
        </div>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">With an error property</div>
        <Error
          error={{
            message: "The request failed.",
            action: "Contact Us",
            link: "https://vercel.com/contact"
          }}
        />
      </div>
    </div>
  );
};