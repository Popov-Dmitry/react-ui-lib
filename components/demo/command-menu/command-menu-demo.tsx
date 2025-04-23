import { Button } from "@/components/ui/button";
import { CommandMenu } from "@/components/ui/command-menu";
import React, { useState } from "react";

export const CommandMenuDemo = () => {
  const [open, setOpen] = useState<boolean>(false);

  function callback(): void {
    // no op
  }

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Button onClick={() => setOpen(true)}>Open Command Menu</Button>
        <CommandMenu.Root open={open} setOpen={setOpen}>
          <CommandMenu.Input placeholder="What do you need?" />
          <CommandMenu.List>
            <CommandMenu.Item callback={callback}>Item 1</CommandMenu.Item>
            <CommandMenu.Item callback={callback}>Item 2</CommandMenu.Item>
            <CommandMenu.Item callback={callback}>Item 3</CommandMenu.Item>
            <CommandMenu.Group heading="Group 1">
              <CommandMenu.Item callback={callback}>
                Grouped Item 1
              </CommandMenu.Item>
              <CommandMenu.Item callback={callback}>
                Grouped Item 2
              </CommandMenu.Item>
            </CommandMenu.Group>
          </CommandMenu.List>
        </CommandMenu.Root>
      </div>
    </div>
  );
};