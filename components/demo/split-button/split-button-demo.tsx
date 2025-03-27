import React from "react";
import { ButtonProps } from "@/components/ui/button";
import { SplitButton, SplitButtonMenuItem } from "@/components/ui/split-button";

const SIZES: ButtonProps["size"][] = ["small", "medium", "large"];
const TYPES: Extract<ButtonProps["type"], "primary" | "secondary">[] = [
  "primary",
  "secondary"
];

export const SplitButtonDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        {TYPES.map((type, i) => {
          return (
            <div className="flex gap-4" key={type + i}>
              {SIZES.map((size, j) => {
                return (
                  <SplitButton
                    buttonProps={{
                      onClick: () => {
                        alert("Clicked Saved");
                      },
                      size,
                      type
                    }}
                    key={`${type}-${i}-${j}`}
                    menuButtonLabel="Select save method"
                    menuItems={
                      <>
                        <SplitButtonMenuItem
                          description="Save changes"
                          menuItemProps={{
                            onClick: () => {
                              alert("Clicked Save");
                            }
                          }}
                          title="Save"
                        />
                        <SplitButtonMenuItem
                          description="Save changes and create a new production deployment"
                          menuItemProps={{
                            onClick: () => {
                              alert("Clicked Save + Redeploy");
                            }
                          }}
                          title="Save + Redeploy"
                        />
                      </>
                    }
                    menuProps={{ width: 264 }}
                  >
                    Save
                  </SplitButton>
                );
              })}
            </div>
          );
        })}
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Menu Alignment</div>
        <div className="flex gap-4">
          <SplitButton
            buttonProps={{
              onClick: () => {
                alert("Clicked Saved");
              }
            }}
            menuButtonLabel="Select save method"
            menuItems={
              <>
                <SplitButtonMenuItem
                  description="Save changes"
                  menuItemProps={{
                    onClick: () => {
                      alert("Clicked Save");
                    }
                  }}
                  title="Save"
                />
                <SplitButtonMenuItem
                  description="Save changes and create a new production deployment"
                  menuItemProps={{
                    onClick: () => {
                      alert("Clicked Save + Redeploy");
                    }
                  }}
                  title="Save + Redeploy"
                />
              </>
            }
            menuProps={{ width: 264 }}
          >
            Save
          </SplitButton>

          <SplitButton
            buttonProps={{
              onClick: () => {
                alert("Clicked Saved");
              }
            }}
            menuAlignment="bottom-end"
            menuButtonLabel="Select save method"
            menuItems={
              <>
                <SplitButtonMenuItem
                  description="Save changes"
                  menuItemProps={{
                    onClick: () => {
                      alert("Clicked Save");
                    }
                  }}
                  title="Save"
                />
                <SplitButtonMenuItem
                  description="Save changes and create a new production deployment"
                  menuItemProps={{
                    onClick: () => {
                      alert("Clicked Save + Redeploy");
                    }
                  }}
                  title="Save + Redeploy"
                />
              </>
            }
            menuProps={{ width: 264 }}
          >
            Save
          </SplitButton>
        </div>
      </div>
    </div>
  );
};