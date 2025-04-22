import React, { useLayoutEffect, useRef } from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import clsx from "clsx";
import { Drawer } from "@/components/ui/drawer";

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

const ModalModal = ({ active, onClickOutside, children, sticky, initialFocusRef }: ModalProps) => {
  const focusRef = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    if (active) {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
      } else {
        if (focusRef.current) {
          focusRef.current.focus();
        }
      }
    }
  }, [active, initialFocusRef?.current]);

  const childrenArray = React.Children.toArray(children);

  const footer = childrenArray.find(
    (child) =>
      React.isValidElement(child) &&
      child.type === ModalActions
  );

  const enhancedFooter = React.isValidElement<{ children: React.ReactNode }>(footer)
    ? React.cloneElement(footer, {
      children: React.Children.map(footer.props.children, (child, index) => {
        if (index === 0 && React.isValidElement<ButtonProps>(child)) {
          return React.cloneElement(child, {
            ref: focusRef
          });
        }
        return child;
      })
    })
    : null;


  return (
    <>
      <div className="min-[600px]:hidden pointer-events-none">
        <Drawer onDismiss={onClickOutside} show={active}>
          {React.Children.map(children, (child) =>
            (child as React.ReactElement)?.type === Modal.Body
              ? React.cloneElement(child as React.ReactElement<BodyHeaderProps>, { sticky })
              : child
          )}
        </Drawer>
      </div>
      <div
        className={clsx(
          "max-[599px]:hidden fixed inset-0 flex items-center justify-center bg-[#fafafa] dark:bg-black z-[99999] duration-300",
          active ? "bg-opacity-80" : "bg-opacity-0 pointer-events-none"
        )}
        onClick={onClickOutside}
      >
        <div
          className={clsx(
            "flex flex-col bg-white dark:bg-[#0a0a0a] rounded-xl font-sans text-[#171717] dark:text-[#ededed] w-[540px] max-h-[min(800px,_80vh)] overflow-y-auto shadow-[0_0_0_1px_rgba(0,0,0,0.08),0px_1px_1px_rgba(0,0,0,0.02),0px_8px_16px_-4px_rgba(0,0,0,0.04),0px_24px_32px_-8px_rgba(0,0,0,0.06)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.145),0px_1px_1px_rgba(0,0,0,0.02),0px_8px_16px_-4px_rgba(0,0,0,0.04),0px_24px_32px_-8px_rgba(0,0,0,0.06)] duration-300",
            active ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {React.Children.map(children, (child) =>
            (child as React.ReactElement)?.type === Modal.Body
              ? React.cloneElement(child as React.ReactElement<BodyHeaderProps>, { sticky })
              : ((child as React.ReactElement)?.type === ModalActions && !initialFocusRef) ? enhancedFooter : child
          )}
        </div>
      </div>
    </>
  );
};

const ModalBody = ({ children, sticky }: BodyHeaderProps) => (
  <div className={`overflow-y-auto text-sm${sticky ? " px-6 pb-6" : " p-6"}`}>
    {React.Children.map(children, (child) =>
      (child as React.ReactElement)?.type === Modal.Header
        ? React.cloneElement(child as React.ReactElement<BodyHeaderProps>, { sticky })
        : child
    )}
  </div>
);
const ModalHeader = ({ children, sticky }: BodyHeaderProps) => (
  <header className={`mb-6 rounded-t-xl${sticky ? " sticky top-0 bg-[#fafafa] dark:bg-[#0a0a0a] border-b border-[#00000014] dark:border-[#ffffff24] pt-5 px-6 -mx-6" : ""}`}>
    {children}
  </header>
);
const ModalInset = ({ children }: { children: React.ReactNode }) => <div className="-mx-6 p-6 border-b border-t border-[#eaeaea] bg-[#fafafa]">{children}</div>;
const ModalTitle = ({ children }: { children: React.ReactNode }) => <h2 className="mb-6 text-2xl font-semibold tracking-[-0.029375rem]">{children}</h2>;
const ModalSubtitle = ({ children }: { children: React.ReactNode }) => <p className="text-base">{children}</p>;
const ModalActions = ({ children }: { children: React.ReactNode }) => (
  <footer className="sticky bottom-0 p-4 flex justify-between shrink-0 bg-[#fafafa] dark:bg-[#0a0a0a] inset-0 border-t border-[#00000014] dark:border-[#ffffff24] rounded-b-xl">
    {children}
  </footer>
);
const ModalAction = (props: ButtonProps) => <Button {...props}>{props.children}</Button>;

export const Modal = {
  Modal: ModalModal,
  Header: ModalHeader,
  Inset: ModalInset,
  Body: ModalBody,
  Title: ModalTitle,
  Subtitle: ModalSubtitle,
  Actions: ModalActions,
  Action: ModalAction
};
