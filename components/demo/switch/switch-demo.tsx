import React from "react";
import { Switch } from "@/components/ui/switch";
import { Tooltip } from "@/components/ui/tooltip";

const GridSquare = () => (
  <svg
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
    // style="width: 16px; height: 16px; color: currentcolor;"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.5 5.5V2.5H5.5V5.5H2.5ZM1 2C1 1.44772 1.44772 1 2 1H6C6.55228 1 7 1.44772 7 2V6C7 6.55228 6.55228 7 6 7H2C1.44772 7 1 6.55228 1 6V2ZM2.5 13.5V10.5H5.5V13.5H2.5ZM1 10C1 9.44772 1.44772 9 2 9H6C6.55228 9 7 9.44772 7 10V14C7 14.5523 6.55228 15 6 15H2C1.44772 15 1 14.5523 1 14V10ZM10.5 2.5V5.5H13.5V2.5H10.5ZM10 1C9.44772 1 9 1.44772 9 2V6C9 6.55228 9.44772 7 10 7H14C14.5523 7 15 6.55228 15 6V2C15 1.44772 14.5523 1 14 1H10ZM10.5 13.5V10.5H13.5V13.5H10.5ZM9 10C9 9.44772 9.44772 9 10 9H14C14.5523 9 15 9.44772 15 10V14C15 14.5523 14.5523 15 14 15H10C9.44772 15 9 14.5523 9 14V10Z"
      // fill="currentColor"
    />
  </svg>
);

const ListUnordered = () => (
  <svg
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
    // style="width: 16px; height: 16px; color: currentcolor;"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.5 4C3.19036 4 3.75 3.44036 3.75 2.75C3.75 2.05964 3.19036 1.5 2.5 1.5C1.80964 1.5 1.25 2.05964 1.25 2.75C1.25 3.44036 1.80964 4 2.5 4ZM2.5 9.25C3.19036 9.25 3.75 8.69036 3.75 8C3.75 7.30964 3.19036 6.75 2.5 6.75C1.80964 6.75 1.25 7.30964 1.25 8C1.25 8.69036 1.80964 9.25 2.5 9.25ZM3.75 13.25C3.75 13.9404 3.19036 14.5 2.5 14.5C1.80964 14.5 1.25 13.9404 1.25 13.25C1.25 12.5596 1.80964 12 2.5 12C3.19036 12 3.75 12.5596 3.75 13.25ZM6.75 2H6V3.5H6.75H14.25H15V2H14.25H6.75ZM6.75 7.25H6V8.75H6.75H14.25H15V7.25H14.25H6.75ZM6.75 12.5H6V14H6.75H14.25H15V12.5H14.25H6.75Z"
      // fill="currentColor"
    />
  </svg>
);

export const SwitchDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col items-start gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Switch name="default">
          <Switch.Control defaultChecked label="Source" value="source" />
          <Switch.Control label="Output" value="output" />
        </Switch>
      </div>
      <div className="flex flex-col items-start gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Disabled</div>
        <Switch>
          <Switch.Control defaultChecked disabled label="Source" value="source" />
          <Switch.Control disabled label="Output" value="output" />
        </Switch>
      </div>
      <div className="flex flex-col items-start gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Sizes</div>
        <div className="flex items-center gap-4">
          <Switch name="sizes-small" size="small">
            <Switch.Control defaultChecked label="Source" value="source" />
            <Switch.Control label="Output" value="output" />
          </Switch>
          <Switch name="sizes-default">
            <Switch.Control defaultChecked label="Source" value="source" />
            <Switch.Control label="Output" value="output" />
          </Switch>
          <Switch name="sizes-large" size="large">
            <Switch.Control defaultChecked label="Source" value="source" />
            <Switch.Control label="Output" value="output" />
          </Switch>
        </div>
      </div>
      <div className="flex flex-col items-start gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Full width</div>
        <Switch name="full-width" style={{ width: "100%" }}>
          <Switch.Control
            defaultChecked
            label="Source"
            size="large"
            value="source"
          />
          <Switch.Control label="Output" size="large" value="output" />
        </Switch>
      </div>
      <div className="flex flex-col items-start gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Tooltip</div>
        <Switch>
          <Tooltip text="View Source" className="h-full">
            <Switch.Control
              defaultChecked
              label="Source"
              name="tooltip"
              size="large"
              value="source"
            />
          </Tooltip>
          <Tooltip text="View Output" className="h-full">
            <Switch.Control
              label="Output"
              name="tooltip"
              size="large"
              value="output"
            />
          </Tooltip>
        </Switch>
      </div>
      <div className="flex flex-col items-start gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Icon</div>
        <Switch name="icons-small" size="small">
          <Switch.Control defaultChecked icon={<GridSquare />} value="source" />
          <Switch.Control icon={<ListUnordered />} value="output" />
        </Switch>
        <Switch name="icons-default">
          <Switch.Control defaultChecked icon={<GridSquare />} value="source" />
          <Switch.Control icon={<ListUnordered />} value="output" />
        </Switch>
        <Switch name="icons-large" size="large">
          <Switch.Control defaultChecked icon={<GridSquare />} value="source" />
          <Switch.Control icon={<ListUnordered />} value="output" />
        </Switch>
      </div>
    </div>
  );
};