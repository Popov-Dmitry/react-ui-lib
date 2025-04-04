import { Radio, RadioGroup, useRadio } from "@/components/ui/radio";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";

export const RadioDemo = () => {
  const [value1, setValue1] = useState<string>("one");
  const [value2, setValue2] = useState<string>("one");
  const [value3, setValue3] = useState<string>();
  const [value4, setValue4] = useState<string>("one");
  const [value5, setValue5] = useState<string>("one");
  const { component } = useRadio({ value: "one", disabled: false });
  const { component: component2 } = useRadio({ value: "two", disabled: false });

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <RadioGroup label="Default Radio Example" onChange={setValue1} value={value1}>
          <div className="flex flex-col gap-6">
            <RadioGroup.Item value="one">Option 1</RadioGroup.Item>
            <RadioGroup.Item value="two">Option 2</RadioGroup.Item>
          </div>
        </RadioGroup>
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Radio disabled</div>
        <RadioGroup
          disabled
          label="Disabled Radio Example"
          onChange={setValue2}
          value={value2}
        >
          <div className="flex flex-col gap-6">
            <RadioGroup.Item value="one">Option 1</RadioGroup.Item>
            <RadioGroup.Item value="two">Option 2</RadioGroup.Item>
          </div>
        </RadioGroup>
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Radio required</div>
        <form className="flex flex-col gap-6 items-start">
          <RadioGroup
            label="Required Radio Example"
            onChange={setValue3}
            required
            value={value3}
          >
            <div className="flex flex-col gap-4">
              <RadioGroup.Item value="one">Option 1</RadioGroup.Item>
              <RadioGroup.Item value="two">Option 2</RadioGroup.Item>
            </div>
          </RadioGroup>
          <Button size="small">Submit</Button>
        </form>
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Radio headless</div>
        <RadioGroup onChange={setValue4} value={value4}>
          <div className="flex flex-col gap-6 font-sans text-gray-1000">
            <label
              style={{
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <span>Option 1</span>
              {component}
            </label>
            <label
              style={{
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <span>Option 2</span>
              {component2}
            </label>
          </div>
        </RadioGroup>
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Radio standalone</div>
        <li className="flex gap-2 list-none font-sans text-gray-1000">
          <span>Option 1</span>
          <Radio
            checked={value5 === "one"}
            onChange={() => setValue5("one")}
            value="one"
          />
        </li>
      </div>
    </div>
  );
};