import React from "react";
import { Snippet } from "@/components/ui/snippet";

export const SnippetDemo = () => {
  return (
    <div className="h-[100vh] flex flex-col gap-[20px] items-center justify-center px-16px">
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px">Default</div>
        <Snippet text="npm init next-app" />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px">Multi line</div>
        <Snippet text={['cd project', 'now']} />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px">No prompt</div>
        <Snippet text="npm init next-app" prompt={false} />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px">Custom colors</div>
        <Snippet text="npm init next-app" backgroundColor="#f4f4f4f4" textColor="#0a0a0a" />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px">Callback</div>
        <Snippet text="npm init next-app" onCopy={() => alert("You copied the text!")} />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px">Custom width</div>
        <Snippet text="npm init next-app" width="300px" />
      </div>
    </div>
  );
};