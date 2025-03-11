import React, { useLayoutEffect } from "react";
import { Button, ButtonProps } from "@/components/ui/button";

interface ModalProps {
  active: boolean;
  onClickOutside: () => void;
  children: React.ReactNode;
  sticky?: boolean;
  initialFocusRef?: React.RefObject<HTMLButtonElement> | React.RefObject<null>;
}

interface BodyHeaderProps {
  children: React.ReactNode;
  sticky?: boolean;
}

export const Modal = ({ active, onClickOutside, children, sticky, initialFocusRef }: ModalProps) => {
  useLayoutEffect(() => {
    if (active && initialFocusRef?.current) {
      setTimeout(() => {
        if (initialFocusRef.current) {
          initialFocusRef.current.focus();
        }
      }, 50);
    }
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-[#fafafa] dark:bg-black bg-opacity-80 z-[99999]"
      onClick={onClickOutside}
    >
      <div
        className="flex flex-col bg-white dark:bg-[#0a0a0a] rounded-xl font-sans text-[#171717] dark:text-[#ededed] max-h-[min(800px,_80vh)] w-[540px] overflow-y-auto shadow-[0_0_0_1px_rgba(0,0,0,0.08),0px_1px_1px_rgba(0,0,0,0.02),0px_8px_16px_-4px_rgba(0,0,0,0.04),0px_24px_32px_-8px_rgba(0,0,0,0.06)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.145),0px_1px_1px_rgba(0,0,0,0.02),0px_8px_16px_-4px_rgba(0,0,0,0.04),0px_24px_32px_-8px_rgba(0,0,0,0.06)]"
        onClick={(e) => e.stopPropagation()}
      >
        {React.Children.map(children, (child) =>
          (child as React.ReactElement)?.type === Modal.Body
            ? React.cloneElement(child as React.ReactElement<BodyHeaderProps>, { sticky })
            : child
        )}
      </div>
    </div>
  );
};

Modal.Body = ({ children, sticky }: BodyHeaderProps) => (
  <div className={`overflow-y-auto text-sm${sticky ? " px-6 pb-6" : " p-6"}`}>
    {React.Children.map(children, (child) =>
      (child as React.ReactElement)?.type === Modal.Header
        ? React.cloneElement(child as React.ReactElement<BodyHeaderProps>, { sticky })
        : child
    )}
  </div>
);
Modal.Header = ({ children, sticky }: BodyHeaderProps) => (
  <header className={`mb-6 rounded-t-xl${sticky ? " sticky top-0 bg-[#fafafa] dark:bg-[#0a0a0a] border-b border-[#00000014] dark:border-[#ffffff24] pt-5 px-6 -mx-6" : ""}`}>
    {children}
  </header>
);
Modal.Inset = ({ children }: { children: React.ReactNode }) => <div className="-mx-6 p-6 border-b border-t border-[#eaeaea] bg-[#fafafa]">{children}</div>
Modal.Title = ({ children }: { children: React.ReactNode }) => <h2 className="mb-6 text-2xl font-semibold tracking-[-0.029375rem]">{children}</h2>;
Modal.Subtitle = ({ children }: { children: React.ReactNode }) => <p className="text-base">{children}</p>;
Modal.Actions = ({ children }: { children: React.ReactNode }) => (
  <footer className="sticky bottom-0 p-4 flex justify-between shrink-0 bg-[#fafafa] dark:bg-[#0a0a0a] inset-0 border-t border-[#00000014] dark:border-[#ffffff24] rounded-b-xl">
    {children}
  </footer>
);
Modal.Action = (props: ButtonProps) => <Button {...props}>{props.children}</Button>;
