import React, { useState } from "react";
import { ITab, Tabs } from "@/components/ui/tabs";

const defaultTabs: ITab[] = [
  {
    title: "Apple",
    value: "apple"
  },
  {
    title: "Orange",
    value: "orange"
  },
  {
    title: "Mango",
    value: "mango"
  }
];

const disabledTabs: ITab[] = [
  {
    title: "Apple",
    value: "apple"
  },
  {
    title: "Orange",
    value: "orange"
  },
  {
    title: "Disabled",
    value: "disabled",
    disabled: true,
    tooltip: "Disabled tooltip",
  }
];

const iconsTabs: ITab[] = [
  {
    title: "Apple",
    value: "apple",
    icon: "https://www.svgrepo.com/show/530203/apple.svg"
  },
  {
    value: "orange",
    icon: "https://www.svgrepo.com/show/474519/orange.svg"
  },
  {
    title: "Mango",
    value: "mango"
  }
];

export const TabsDemo = () => {
  const [selected1, setSelected1] = useState<string>("apple");
  const [selected2, setSelected2] = useState<string>("apple");
  const [selected3, setSelected3] = useState<string>("apple");
  const [selected4, setSelected4] = useState<string>("apple");
  const [selected5, setSelected5] = useState<string>("apple");

  return (
    <div className="h-[100vh] flex flex-col gap-48px items-center justify-center">
      <div className="flex flex-col">
        <div className="font-bold text-20px dark:text-white">Default</div>
        <Tabs selected={selected1} setSelected={setSelected1} tabs={defaultTabs} />
      </div>
      <div className="flex flex-col">
        <div className="font-bold text-20px dark:text-white">Disabled</div>
        <Tabs selected={selected2} setSelected={setSelected2} tabs={defaultTabs} disabled />
      </div>
      <div className="flex flex-col">
        <div className="font-bold text-20px dark:text-white">Disable specific tabs</div>
        <Tabs selected={selected3} setSelected={setSelected3} tabs={disabledTabs} />
      </div>
      <div className="flex flex-col">
        <div className="font-bold text-20px dark:text-white">With icons</div>
        <Tabs selected={selected4} setSelected={setSelected4} tabs={iconsTabs} />
      </div>
      <div className="flex flex-col">
        <div className="font-bold text-20px dark:text-white">Secondary</div>
        <Tabs
          selected={selected5}
          setSelected={setSelected5}
          tabs={disabledTabs}
          variant="secondary"
        />
      </div>
    </div>
  );
};