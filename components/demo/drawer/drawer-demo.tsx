import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";

export const DrawerDemo = () => {
  const [open1, setOpen1] = useState<boolean>(false);
  const [open2, setOpen2] = useState<boolean>(false);

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Button onClick={(): void => setOpen1(true)} className="w-fit">Open</Button>
        <Drawer onDismiss={(): void => setOpen1(false)} show={open1}>
          <div className="flex flex-col gap-2 p-12 text-gray-1000 font-sans">
            <div className="text-center text-lg font-semibold">
              A drawer title
            </div>
            <div className="text-center text-sm">Drawer body</div>
          </div>
        </Drawer>
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Custom height</div>
        <Button onClick={(): void => setOpen2(true)} className="w-fit">Open</Button>
        <Drawer height={200} onDismiss={(): void => setOpen2(false)} show={open2}>
          <div className="flex flex-col gap-2 p-12 text-gray-1000 font-sans">
            <div className="text-center text-lg font-semibold">
              A drawer title
            </div>
            <div className="text-center text-sm">Drawer body</div>
          </div>
        </Drawer>
      </div>
    </div>
  );
};