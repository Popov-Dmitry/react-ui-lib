import React, { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export const CheckboxDemo = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="min-h-[100vh] flex flex-col gap-10 items-center justify-center pb-4">
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Checkbox checked={checked} onChange={(): void => setChecked((b) => !b)}>
          Option 1
        </Checkbox>
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Disabled</div>
        <Checkbox disabled>Disabled</Checkbox>
        <Checkbox checked disabled>
          Disabled Checked
        </Checkbox>
        <Checkbox disabled indeterminate>
          Disabled Indeterminate
        </Checkbox>
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Indeterminate</div>
        <Checkbox indeterminate>Option 1</Checkbox>
      </div>
    </div>
  );
};