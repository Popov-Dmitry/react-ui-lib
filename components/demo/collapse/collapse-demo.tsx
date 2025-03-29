import React from "react";
import { Collapse, CollapseGroup } from "@/components/ui/collapse";
import { Text } from "@/components/ui/text";

export const CollapseDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <CollapseGroup>
          <Collapse title="Question A">
            <Text className="mb-4" size={16}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
              minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat.
            </Text>
          </Collapse>
          <Collapse title="Question B">
            <Text className="mb-4" size={16}>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eu fugiat nulla pariatur.
            </Text>
          </Collapse>
        </CollapseGroup>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Expanded</div>
        <CollapseGroup>
          <Collapse title="Question A">
            <Text className="mb-4" size={16}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
              minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat.
            </Text>
          </Collapse>
          <Collapse defaultExpanded title="Question B">
            <Text className="mb-4" size={16}>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eu fugiat nulla pariatur.
            </Text>
          </Collapse>
        </CollapseGroup>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Multiple</div>
        <CollapseGroup multiple>
          <Collapse title="Question A">
            <Text className="mb-4" size={16}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
              minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat.
            </Text>
          </Collapse>
          <Collapse title="Question B">
            <Text className="mb-4" size={16}>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eu fugiat nulla pariatur.
            </Text>
          </Collapse>
        </CollapseGroup>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Small</div>
        <Collapse size="small" title="Question A">
          <Text className="mb-4" size={16}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat.
          </Text>
        </Collapse>
      </div>
    </div>
  );
};