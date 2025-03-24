import React from "react";
import { Input } from "@/components/ui/input";

const ArrowCircleUp = () => (
  <svg
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.25 10.75V11.5H8.75V10.75V6.56066L10.2197 8.03033L10.75 8.56066L11.8107 7.5L11.2803 6.96967L8.53033 4.21967C8.23744 3.92678 7.76256 3.92678 7.46967 4.21967L4.71967 6.96967L4.18934 7.5L5.25 8.56066L5.78033 8.03033L7.25 6.56066V10.75ZM14.5 8C14.5 11.5899 11.5899 14.5 8 14.5C4.41015 14.5 1.5 11.5899 1.5 8C1.5 4.41015 4.41015 1.5 8 1.5C11.5899 1.5 14.5 4.41015 14.5 8ZM8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16Z"
    />
  </svg>
);

export const InputDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-10 items-center justify-center py-4">
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <div className="flex items-center justify-between gap-2">
          <Input aria-labelledby="Demo input" placeholder="Small" size="small" />
          <Input aria-labelledby="Demo input" placeholder="Default" />
          <Input aria-labelledby="Demo input" placeholder="Large" size="large" />
        </div>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">Prefix and suffix</div>
        <div className="flex flex-col items-start gap-4">
          <Input
            aria-labelledby="Demo"
            placeholder="Default"
            prefix={<ArrowCircleUp />}
          />

          <Input
            aria-labelledby="Demo"
            placeholder="Default"
            suffix={<ArrowCircleUp />}
          />

          <Input
            aria-labelledby="Demo"
            placeholder="Default"
            prefix="https://"
            suffix=".com"
          />

          <Input
            aria-labelledby="Demo"
            placeholder="Default"
            prefix={<ArrowCircleUp />}
            prefixStyling={false}
            suffix={<ArrowCircleUp />}
            suffixStyling={false}
          />

          <Input
            aria-labelledby="Demo"
            placeholder="Default"
            prefix="vercel/"
            suffix={<ArrowCircleUp />}
            suffixStyling={false}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">Disabled</div>
        <div className="flex flex-col items-start gap-4">
          <Input
            aria-labelledby="Demo"
            disabled
            placeholder="Disabled with placeholder"
          />

          <Input aria-labelledby="Demo" disabled value="Disabled with value" />

          <Input
            aria-labelledby="Demo"
            disabled
            placeholder="Disabled with prefix"
            prefix={<ArrowCircleUp />}
          />

          <Input
            aria-labelledby="Demo"
            disabled
            placeholder="Disabled with suffix"
            suffix={<ArrowCircleUp />}
          />

          <Input
            aria-labelledby="Demo"
            disabled
            placeholder="Disabled with prefix and suffix"
            prefix="https://"
            suffix=".com"
          />

          <Input
            aria-labelledby="Demo"
            disabled
            placeholder="Disabled with prefix and suffix"
            prefix={<ArrowCircleUp />}
            prefixStyling={false}
            suffix={<ArrowCircleUp />}
            suffixStyling={false}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">Error</div>
        <div className="flex flex-col items-start gap-4">
          <Input
            aria-labelledby="Demo input"
            error="An error message."
            placeholder="long-error@gmail.com"
            size="xSmall"
          />
          <Input
            aria-labelledby="Demo input"
            error="An error message."
            placeholder="long-error@gmail.com"
            size="small"
          />
          <Input
            aria-labelledby="Demo input"
            error="An error message."
            placeholder="long-error@gmail.com"
            size="mediumSmall"
          />
          <Input
            aria-labelledby="Demo input"
            error="An error message."
            placeholder="long-error@gmail.com"
            size="large"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-xl dark:text-white">Label</div>
        <Input aria-labelledby="Demo input" label="Label" placeholder="Label" />
      </div>
    </div>
  );
};