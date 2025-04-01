import React, { useState } from "react";
import { Combobox } from "@/components/ui/combobox";

const options = [
  { value: 'a', label: 'One' },
  { value: 'b', label: 'Two' },
  { value: 'c', label: 'Three' },
];

export const ComboboxDemo = () => {
  const [value, setValue] = useState<string | null>("b");

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Uncontrolled</div>
        <Combobox placeholder="Search...">
          <Combobox.Input />
          <Combobox.List>
            <Combobox.Option value="a">One</Combobox.Option>
            <Combobox.Option value="b">Two</Combobox.Option>
            <Combobox.Option value="c">Three</Combobox.Option>
          </Combobox.List>
        </Combobox>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Controlled</div>
        <Combobox onChange={setValue} placeholder="Search..." value={value}>
          <Combobox.Input />
          <Combobox.List>
            <Combobox.Option value="a">One</Combobox.Option>
            <Combobox.Option value="b">Two</Combobox.Option>
            <Combobox.Option value="c">Three</Combobox.Option>
          </Combobox.List>
        </Combobox>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Disabled</div>
        <Combobox disabled placeholder="Search...">
          <Combobox.Input />
          <Combobox.List>
            <Combobox.Option value="a">One</Combobox.Option>
            <Combobox.Option value="b">Two</Combobox.Option>
            <Combobox.Option value="c">Three</Combobox.Option>
          </Combobox.List>
        </Combobox>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Errored</div>
        <Combobox errored placeholder="Search...">
          <Combobox.Input />
          <Combobox.List>
            <Combobox.Option value="a">One</Combobox.Option>
            <Combobox.Option value="b">Two</Combobox.Option>
            <Combobox.Option value="c">Three</Combobox.Option>
          </Combobox.List>
        </Combobox>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Custom width input</div>
        <Combobox placeholder="Search..." width={256}>
          <Combobox.Input />
          <Combobox.List>
            <Combobox.Option value="a">One</Combobox.Option>
            <Combobox.Option value="b">Two</Combobox.Option>
            <Combobox.Option value="c">Three</Combobox.Option>
          </Combobox.List>
        </Combobox>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Custom width list</div>
        <Combobox placeholder="Search...">
          <Combobox.Input />
          <Combobox.List maxWidth={500}>
            <Combobox.Option value="a">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.{' '}
            </Combobox.Option>
            <Combobox.Option value="b">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
              pariatur.
            </Combobox.Option>
            <Combobox.Option value="c">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt mollit anim id est laborum.
            </Combobox.Option>
          </Combobox.List>
        </Combobox>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Custom empty message</div>
        <Combobox placeholder="Search..." width={256}>
          <Combobox.Input />
          <Combobox.List emptyMessage="Nothing to see here..." />
        </Combobox>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Sizes</div>
        <div className="flex items-center gap-4">
          <Combobox placeholder="Search..." size="small">
            <Combobox.Input />
            <Combobox.List>
              {options.map((option) => (
                <Combobox.Option key={option.value} value={option.value}>
                  {option.label}
                </Combobox.Option>
              ))}
            </Combobox.List>
          </Combobox>

          <Combobox placeholder="Search...">
            <Combobox.Input />
            <Combobox.List>
              {options.map((option) => (
                <Combobox.Option key={option.value} value={option.value}>
                  {option.label}
                </Combobox.Option>
              ))}
            </Combobox.List>
          </Combobox>

          <Combobox placeholder="Search..." size="large">
            <Combobox.Input />
            <Combobox.List>
              {options.map((option) => (
                <Combobox.Option key={option.value} value={option.value}>
                  {option.label}
                </Combobox.Option>
              ))}
            </Combobox.List>
          </Combobox>
        </div>
      </div>
    </div>
  );
};