import React, { useEffect, useState } from "react";
import { Property } from "csstype";

const BREAKPOINTS = {
  SM: 0,
  MD: 600,
  LG: 960,
  XL: 1200
}

interface ResponsiveProp<T> {
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
}

interface StackProps {
  flex?: Property.Flex;
  direction?: Property.FlexDirection | ResponsiveProp<Property.FlexDirection>;
  align?: Property.AlignItems;
  justify?: Property.JustifyContent;
  gap?: Property.Gap | number | ResponsiveProp<Property.Gap | number>;
  padding?: Property.Padding | number;
  children?: React.ReactNode;
}

export const Stack = ({
  flex = "initial",
  direction = "column",
  align = "stretch",
  justify = "flex-start",
  gap = "0px",
  padding = "0px",
  children
}: StackProps) => {
  const [_direction, set_direction] = useState<any>();
  const [_gap, set_gap] = useState<any>();

  useEffect(() => {
    const getResponsive = (styles: any) => {
      let currentDirection;
      if (typeof styles === "object") {
        if (styles.sm && window.innerWidth >= BREAKPOINTS.SM) {
          currentDirection = (styles.sm);
        } if (styles.md && window.innerWidth >= BREAKPOINTS.MD) {
          currentDirection = (styles.md);
        } if (styles.lg && window.innerWidth >= BREAKPOINTS.LG) {
          currentDirection = (styles.lg);
        } if (styles.xl && window.innerWidth >= BREAKPOINTS.XL) {
          currentDirection = (styles.xl);
        }
      } else {
        currentDirection = (styles);
      }
      return currentDirection;
    };

    const listener = () => {
      set_direction(getResponsive(direction));
      set_gap(getResponsive(gap));
    };

    listener();

    window.addEventListener("resize", listener);

    return () => {
      window.removeEventListener("resize", listener);
    };
  }, [direction, gap]);

  return (
    <div
      className="flex"
      style={{
        flex,
        flexDirection: _direction,
        justifyContent: justify,
        alignItems: align,
        gap: typeof _gap === "number" ? 4 * _gap : _gap,
        padding: typeof padding === "number" ? 4 * padding : padding
    }}
    >
      {children}
    </div>
  );
};