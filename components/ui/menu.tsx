import React, { useState, useRef, useEffect, Ref, RefObject } from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { useClickOutside } from "@/hooks/use-click-outside";

type TMenuPosition = "left-start" | "left-end" | "right-start" | "right-end" | "top-start" | "top-end" | "bottom-start" | "bottom-end";

export const MenuContainer = ({ children, position = "bottom-start" }: { children: React.ReactNode, position?: TMenuPosition }) => {
  const [open, setOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const onClick = () => setOpen(!open);

  useClickOutside(containerRef, () => setOpen(false));

  return (
    <div className="relative inline-block" ref={containerRef}>
      {React.Children.toArray(children).map((child) =>
        // @ts-ignore
        React.cloneElement(child as React.ReactElement, { open, onClick, buttonRef, position })
      )}
    </div>
  );
};

export const MenuButton = ({ ...rest }: ButtonProps) => {
  return (
    <Button
      ref={"buttonRef" in rest ? (rest.buttonRef as Ref<HTMLButtonElement>) : undefined}
      onClick={"onClick" in rest ? (rest.onClick as (() => void)) : undefined}
      {...rest}
    >
      {rest.children}
    </Button>
  );
};

export const Menu = ({ children, width = 150, ...rest }: { children: React.ReactNode; width?: number }) => {
  const [position, setPosition] = useState<{ top?: number, right?: number, bottom?: number, left?: number }>();
  const menuRef = useRef<HTMLUListElement>(null);
  const buttonRef = "buttonRef" in rest ? (rest.buttonRef as RefObject<HTMLButtonElement>) : undefined;
  const open = "open" in rest ? rest.open : false;
  const defaultPosition = "position" in rest ? rest.position as TMenuPosition : "bottom-start";

  useEffect(() => {
    const getPosition = () => {
      if (open && buttonRef && buttonRef.current && menuRef.current) {
        const buttonRect = buttonRef.current.getBoundingClientRect();
        const menuHeight = menuRef.current.offsetHeight;
        const menuWidth = menuRef.current.offsetWidth;
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;
        const [side, align] = defaultPosition.split("-");
        let _position = {};

        switch (side) {
          case "top":
            if (buttonRect.top - menuHeight >= 0) {
              _position = { bottom: buttonRect.height + 8 };
            } else if (buttonRect.bottom + menuHeight <= viewportHeight) {
              _position = { top: buttonRect.height + 8 };
            } else {
              _position = { bottom: buttonRect.height + 8 };
            }
            if (align === "start") {
              if (buttonRect.left + menuWidth <= viewportWidth) {
                _position = { ..._position, left: 0 }
              } else {
                _position = { ..._position, right: 0 }
              }
            } else {
              if (buttonRect.right - menuWidth >= 0) {
                _position = { ..._position, right: 0 }
              } else {
                _position = { ..._position, left: 0 }
              }
            }
            break;
          case "bottom":
            if (buttonRect.bottom + menuHeight <= viewportHeight) {
              _position = { top: buttonRect.height + 8 };
            } else if (buttonRect.top - menuHeight >= 0) {
              _position = { bottom: buttonRect.height + 8 };
            } else {
              _position = { top: buttonRect.height + 8 };
            }
            if (align === "start") {
              if (buttonRect.left + menuWidth <= viewportWidth) {
                _position = { ..._position, left: 0 }
              } else {
                _position = { ..._position, right: 0 }
              }
            } else {
              if (buttonRect.right - menuWidth >= 0) {
                _position = { ..._position, right: 0 }
              } else {
                _position = { ..._position, left: 0 }
              }
            }
            break;
          case "left":
            if (buttonRect.left - menuWidth >= 0) {
              _position = { right: buttonRect.width + 8 }
            } else {
              _position = { left: buttonRect.width + 8 }
            }
            if (align === "start") {
              if (buttonRect.bottom + menuHeight <= viewportHeight) {
                _position = { ..._position, top: 0 };
              } else if (buttonRect.top - menuHeight >= 0) {
                _position = { ..._position, bottom: 0 };
              } else {
                _position = { ..._position, top: 0 };
              }
            } else {
              if (buttonRect.top - menuHeight >= 0) {
                _position = { ..._position, bottom: 0 };
              } else if (buttonRect.bottom + menuHeight <= viewportHeight) {
                _position = { ..._position, top: 0 };
              } else {
                _position = { ..._position, bottom: 0 };
              }
            }
            break;
          case "right":
            if (buttonRect.right + menuWidth <= viewportWidth) {
              _position = { left: buttonRect.width + 8 }
            } else {
              _position = { right: buttonRect.width + 8 }
            }
            if (align === "start") {
              if (buttonRect.bottom + menuHeight <= viewportHeight) {
                _position = { ..._position, top: 0 };
              } else if (buttonRect.top - menuHeight >= 0) {
                _position = { ..._position, bottom: 0 };
              } else {
                _position = { ..._position, top: 0 };
              }
            } else {
              if (buttonRect.top - menuHeight >= 0) {
                _position = { ..._position, bottom: 0 };
              } else if (buttonRect.bottom + menuHeight <= viewportHeight) {
                _position = { ..._position, top: 0 };
              } else {
                _position = { ..._position, bottom: 0 };
              }
            }
            break;
        }

        setPosition(_position);
      }
    };

    getPosition();

    window.addEventListener("resize", getPosition);
    window.addEventListener("scroll", getPosition);

    return () => {
      window.removeEventListener("resize", getPosition);
      window.removeEventListener("scroll", getPosition);
    };
  }, [open]);

  return (
    <>
      {open && (
        <ul
          ref={menuRef}
          className={`absolute z-50 m-0 p-2 shadow-menu bg-background-100 rounded-xl text-sm overflow-x-hidden grow-0`}
          style={{ width, ...position }}
        >
          {React.Children.toArray(children).map((child) =>
            // @ts-ignore
            React.cloneElement(child as React.ReactElement, { onClose: rest?.onClick })
          )}
        </ul>
      )}
    </>
  );
};

const getMenuItemClasses = (type: "error" | "default", disabled: boolean) => {
  let classes = "flex items-center gap-2 cursor-pointer h-10 w-full px-2 rounded-md hover:bg-gray-alpha-100 active:bg-gray-alpha-100 font-sans";

  if (type === "error") {
    if (disabled) {
      classes += " text-red-600 fill-red-600 cursor-default pointer-events-none";
    } else {
      classes += " text-red-900 fill-red-900";
    }
  } else {
    if (disabled) {
      classes += " text-gray-700 fill-gray-700 cursor-default pointer-events-none";
    } else {
      classes += " text-gray-1000 fill-gray-1000";
    }
  }

  return classes;
};

export const MenuItem = ({
  children,
  onClick,
  type = "default",
  disabled = false,
  prefix,
  suffix,
  ...rest
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "error" | "default";
  disabled?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) => {
  const _onClick = () => {
    onClick && onClick();
    "onClose" in rest && (rest.onClose as (() => void))();
  };

  return (
    <li
      className={getMenuItemClasses(type, disabled)}
      onClick={_onClick}
    >
      {prefix}
      {children}
      {suffix && <span className="ml-auto">{suffix}</span>}
    </li>
  );
};

export const MenuLink = ({ children, href, ...rest }: {
  children: React.ReactNode;
  href: string;
}) => {
  return (
    <li className="flex items-center cursor-pointer h-10 w-full px-2 rounded-md hover:bg-gray-alpha-100 active:bg-gray-alpha-100 font-sans">
      <a
        className="text-gray-1000 h-full w-full flex items-center hover:no-underline"
        href={href}
        onClick={"onClose" in rest ? (rest.onClose as (() => void)) : undefined}
      >
        {children}
      </a>
    </li>
  );
};