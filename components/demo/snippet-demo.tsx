import React from "react";
import { Snippet } from "@/components/ui/snippet";

export const SnippetDemo = () => {
  return (
    <div className="h-[100vh] flex flex-col gap-20px items-center justify-center px-16px">
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px dark:text-white">Default</div>
        <Snippet text="npm init next-app" />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px dark:text-white">Inverted</div>
        <Snippet text="npm init next-app" dark />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px dark:text-white">Multi line</div>
        <Snippet text={["cd project", "now"]} />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px dark:text-white">No prompt</div>
        <Snippet text="npm init next-app" prompt={false} />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px dark:text-white">Callback</div>
        <Snippet text="npm init next-app" onCopy={() => alert("You copied the text!")} />
      </div>
      <div className="flex flex-col w-100%">
        <div className="font-bold text-20px dark:text-white">Custom width</div>
        <Snippet text="npm init next-app" width="300px" />
      </div>
      <div className="flex flex-col gap-8px w-100%">
        <div className="font-bold text-20px dark:text-white">Variants</div>
        <Snippet text="npm init next-app" width="300px" type="success" />
        <Snippet text="npm init next-app" width="300px" type="error" />
        <Snippet text="npm init next-app" width="300px" type="warning" />
      </div>
    </div>
  );
};