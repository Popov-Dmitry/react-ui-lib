import { useEffect, useState } from "react";

const BREAKPOINTS = {
  SM: 0,
  MD: 600,
  LG: 960,
  XL: 1200
}

export const useResponsive = (styles: any) => {
  const [responsiveStyles, setResponsiveStyles] = useState();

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
      setResponsiveStyles(getResponsive(styles));
    };

    listener();

    window.addEventListener("resize", listener);

    return () => {
      window.removeEventListener("resize", listener);
    };
  }, [JSON.stringify(styles)]);

  return responsiveStyles;
};