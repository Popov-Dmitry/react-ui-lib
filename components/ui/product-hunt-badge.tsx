import React, { useRef, useState, MouseEvent } from "react";
import { unslug } from "@/utils/unslug";

type AwardBadgeType = "golden-kitty" | "product-of-the-day" | "product-of-the-month" | "product-of-the-week";

interface AwardBadgeProps {
  type: AwardBadgeType;
  place?: number;
  link?: string;
}

const identityMatrix =
  "1, 0, 0, 0, " +
  "0, 1, 0, 0, " +
  "0, 0, 1, 0, " +
  "0, 0, 0, 1";

export const AwardBadge = ({ type, place, link }: AwardBadgeProps) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [firstOverlayPosition, setFirstOverlayPosition] = useState<number>(0);
  const [matrix, setMatrix] = useState<string>(identityMatrix);
  const [animationMatrix, setAnimationMatrix] = useState<string[]>([]);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [disableInOutOverlayAnimation, setDisableInOutOverlayAnimation] = useState<boolean>(true);
  const [disableOverlayAnimation, setDisableOverlayAnimation] = useState<boolean>(false);

  const onMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const left = ref?.current?.getBoundingClientRect()?.left || 0;
    const right = ref?.current?.getBoundingClientRect()?.right || 0;
    const top = ref?.current?.getBoundingClientRect()?.top || 0;
    const bottom = ref?.current?.getBoundingClientRect()?.bottom || 0;
    const xCenter = (left + right) / 2;
    const yCenter = (top + bottom) / 2;
    setTimeout(() => setFirstOverlayPosition((Math.abs(xCenter - e.clientX) + Math.abs(yCenter - e.clientY)) / 1.5), 150)

    const maxScale = 1;
    const minScale = 0.97;
    const scale = [
      maxScale - (maxScale - minScale) * Math.abs(xCenter - e.clientX) / (xCenter - left),
      maxScale - (maxScale - minScale) * Math.abs(yCenter - e.clientY) / (yCenter - top),
      maxScale - (maxScale - minScale) * (Math.abs(xCenter - e.clientX) + Math.abs(yCenter - e.clientY)) / (xCenter - left + yCenter - top)
    ];
    const maxRotate = 0.25;
    const minRotate = -0.25;
    const rotate = {
      x1: 0.25 * ((yCenter - e.clientY) / yCenter - (xCenter - e.clientX) / xCenter),
      x2: maxRotate - (maxRotate - minRotate) * Math.abs(right - e.clientX) / (right - left), // [-0.25; 0.25]
      x3: 0,
      y0: 0,
      y2: maxRotate - (maxRotate - minRotate) * (top - e.clientY) / (top - bottom), // [-0.25; 0.25]
      y3: 0,
      z0: -(maxRotate - (maxRotate - minRotate) * Math.abs(right - e.clientX) / (right - left)), // [0.25; -0.25]
      z1: (0.5 - (0.5 + 0.9) * (top - e.clientY) / (top - bottom)), // [0.25; -0.25]
      z3: 0
    };
    setMatrix(
      `${scale[0]}, ${rotate.y0}, ${rotate.z0}, 0, ` +
      `${rotate.x1}, ${scale[1]}, ${rotate.z1}, 0, ` +
      `${rotate.x2}, ${rotate.y2}, ${scale[2]}, 0, ` +
      `${rotate.x3}, ${rotate.y3}, ${rotate.z3}, 1`
    );
  };

  const onMouseLeave = (e: MouseEvent<HTMLAnchorElement>) => {
    // if (refG.current)
    //   refG.current.style.transitionDuration = "200ms";
    // console.log(e.clientY, e.clientX);
    // console.log(matrix);


    const left = ref?.current?.getBoundingClientRect()?.left || 0;
    const right = ref?.current?.getBoundingClientRect()?.right || 0;
    const top = ref?.current?.getBoundingClientRect()?.top || 0;
    const bottom = ref?.current?.getBoundingClientRect()?.bottom || 0;
    const xCenter = (left + right) / 2;
    const yCenter = (top + bottom) / 2;
    // setFirstOverlayPosition((Math.abs(xCenter - e.clientX) + Math.abs(yCenter - e.clientY)) / 1.5);

    const oppositeX = right - e.clientX + left;
    const oppositeY = bottom - e.clientY + top;

    // const diffs = [10, 20, 30];
    // const maxScale = 1;
    // const minScale = 0.97;
    const maxRotate = 0.25;
    const minRotate = -0.25;
    // const directionX = xCenter - e.clientX < 0 ? 1 : -1;
    // const directionY = xCenter - e.clientY < 0 ? 1 : -1;
    // const directionZ = -directionX;

    // const diffsMatrix = diffs.map((diff) => {
    //   const scale = [
    //     maxScale - (maxScale - minScale) * Math.abs(xCenter - oppositeX - diff / 10) / (xCenter - left),
    //     maxScale - (maxScale - minScale) * Math.abs(yCenter - oppositeY - diff / 10) / (yCenter - top),
    //     maxScale - (maxScale - minScale) * (Math.abs(xCenter - oppositeX - diff / 10) + Math.abs(yCenter - oppositeY - diff / 10)) / (xCenter - left + yCenter - top)
    //   ];
    //   const rotate = {
    //     x1: 0.06 * ((yCenter - oppositeY - diff / 100) / yCenter - (xCenter - oppositeX - diff / 100) / xCenter),
    //     x2: directionX * (maxRotate - (maxRotate - minRotate) * Math.abs(right - oppositeX - diff) / (right - left)), // [-0.25; 0.25]
    //     x3: 0,
    //     y0: 0,
    //     y2: directionY * (maxRotate - (maxRotate - minRotate) * Math.abs(top - oppositeY - diff) / (top - bottom)), // [-0.25; 0.25]
    //     y3: 0,
    //     z0: -directionZ * ((maxRotate - (maxRotate - minRotate) * Math.abs(right - oppositeX - diff) / (right - left))), // [0.25; -0.25]
    //     z1: -directionZ * ((maxRotate - (maxRotate - minRotate) * Math.abs(top - oppositeY - diff) / (top - bottom))), // [0.25; -0.25]
    //     z3: 0
    //   };
    //
    //   return `${scale[0]}, ${rotate.y0}, ${rotate.z0}, 0, ` +
    //     `${rotate.x1}, ${scale[1]}, ${rotate.z1}, 0, ` +
    //     `${rotate.x2}, ${rotate.y2}, ${scale[2]}, 0, ` +
    //     `${rotate.x3}, ${rotate.y3}, ${rotate.z3}, 1`;
    // });

    const newMatrix = matrix.split(", ").map((item, index) => {
      if (index === 2 || index === 4 || index === 8) {
        return -parseFloat(item);
      } else if (index === 0 || index === 5 || index === 10) {
        return "1";
      } else if (index === 6) {
        return maxRotate - (maxRotate - minRotate) * (top - oppositeY) / (top - bottom);
      } else if (index === 9) {
        return maxRotate - (maxRotate - minRotate) * (top - oppositeY) / (top - bottom)
      }
      return item;
    }).join(", ");
    console.log([matrix, identityMatrix, newMatrix, identityMatrix]);

    // console.log([matrix, ...diffsMatrix, identityMatrix]);
    setMatrix(newMatrix);
    setTimeout(() => setMatrix(identityMatrix), 200);

    // setAnimationMatrix([matrix, newMatrix, identityMatrix]);
    setAnimationMatrix([matrix, identityMatrix, newMatrix, identityMatrix]);
    setFirstOverlayPosition(0);
    // setMatrix(identityMatrix);
    setIsHovered(false);
    setDisableInOutOverlayAnimation(false);
    setTimeout(() => {
      setDisableOverlayAnimation(false);
      setDisableInOutOverlayAnimation(true);
    }, 200);
  };

  const overlayAnimations = [...Array(10).keys()].map((e) => (
    `
    @keyframes overlayAnimation${e + 1} {
            0% {
              transform: rotate(${(e - 1) * 10}deg);
            }
            50% {
              transform: rotate(${e * 10}deg);
            }
            100% {
              transform: rotate(${(e - 1) * 10}deg);
            }
          }
    `
  )).join(" ");

  return (
    <a
      ref={ref}
      href={link}
      target="_blank"
      className="block w-[180px] sm:w-[260px] h-auto cursor-pointer"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseEnter={(e) => {
        setDisableOverlayAnimation(true);
        // setIsHovered(true); // Включаем transform после 2-х кадров (гарантированно)
        // setDisableInOutOverlayAnimation(false);
        // setTimeout(() => setDisableInOutOverlayAnimation(true), 200);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsHovered(true); // Включаем transform после 2-х кадров (гарантированно)
            setDisableInOutOverlayAnimation(false);
            setTimeout(() => setDisableInOutOverlayAnimation(true), 200);
            const left = ref?.current?.getBoundingClientRect()?.left || 0;
            const right = ref?.current?.getBoundingClientRect()?.right || 0;
            const top = ref?.current?.getBoundingClientRect()?.top || 0;
            const bottom = ref?.current?.getBoundingClientRect()?.bottom || 0;
            const xCenter = (left + right) / 2;
            const yCenter = (top + bottom) / 2;
            setFirstOverlayPosition((Math.abs(xCenter - e.clientX) + Math.abs(yCenter - e.clientY)) / 1.5);
          });
        });
      }}
    >
      <style>
        {`
          @keyframes matrixAnimation {
            0% {
              transform: matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
            }
            33% {
              transform: matrix3d(0.9999, 0.002, -0.017, 0, -0.00017, 0.9998, 0.017, 0, 0.017, -0.017, 0.9998, 0, 0, 0, 0, 1);
            }
            66% {
              transform: matrix3d(0.9998, -0.002, 0.017, 0, 0.00017, 0.9999, -0.017, 0, -0.017, 0.017, 0.9999, 0, 0, 0, 0, 1);
            }
            100% {
              transform: matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
            }
          }
          
          @keyframes returnWithWobble {
            0% {
              transform: matrix3d(${animationMatrix[0]});
            }
            66% {
              transform: matrix3d(${animationMatrix[1]});
            }
            80% {
              transform: matrix3d(${animationMatrix[2]});
            }
            100% {
              transform: matrix3d(${animationMatrix[3]});
            }
          }
          
          ${overlayAnimations}
        `}
      </style>
      <div
        style={{
          transform: `perspective(500px) matrix3d(${matrix})`,
          transformOrigin: "center center",
          // transitionDuration: "200ms",
          // animation: !isHovered ? "returnWithWobble 500ms ease-in-out" : "none",
          // animation: !isHovered ? "matrixAnimation 3s ease-in-out infinite" : "linear 200ms"
          transition: "transform 200ms ease-out",
          // transform: transform,
          // animation: !isHovered ? "returnWithWobble 1000ms linear" : "none",
          // "--start-transform": `matrix3d(${matrix})`,
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 54" className="w-[180px] sm:w-[260px] h-auto">
          <defs>
            <filter id="blur1">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3"></feGaussianBlur>
            </filter>
            <mask id="badgeMask">
              <rect width="260" height="54" fill="white" rx="10"></rect>
            </mask>
          </defs>
          <rect width="260" height="54" rx="10" fill="#ddd"></rect>
          <rect x="4" y="4" width="252" height="46" rx="8" fill="transparent" stroke="#bbb" strokeWidth="1"></rect>
          <text fontFamily="Helvetica-Bold, Helvetica" fontSize="9" fontWeight="bold" fill="#666" x="53" y="20">
            PRODUCT HUNT
          </text>
          <text fontFamily="Helvetica-Bold, Helvetica" fontSize="16" fontWeight="bold" fill="#666" x="52" y="40">
            {unslug(type)} Awards {place && `#${place}`}
          </text>
          <g transform="translate(8, 9)">
            <path fill="#666"
                  d="M14.963 9.075c.787-3-.188-5.887-.188-5.887S12.488 5.175 11.7 8.175c-.787 3 .188 5.887.188 5.887s2.25-1.987 3.075-4.987m-4.5 1.987c.787 3-.188 5.888-.188 5.888S7.988 14.962 7.2 11.962c-.787-3 .188-5.887.188-5.887s2.287 1.987 3.075 4.987m.862 10.388s-.6-2.962-2.775-5.175C6.337 14.1 3.375 13.5 3.375 13.5s.6 2.962 2.775 5.175c2.213 2.175 5.175 2.775 5.175 2.775m3.3 3.413s-1.988-2.288-4.988-3.075-5.887.187-5.887.187 1.987 2.287 4.988 3.075c3 .787 5.887-.188 5.887-.188Zm6.75 0s1.988-2.288 4.988-3.075c3-.826 5.887.187 5.887.187s-1.988 2.287-4.988 3.075c-3 .787-5.887-.188-5.887-.188ZM32.625 13.5s-2.963.6-5.175 2.775c-2.213 2.213-2.775 5.175-2.775 5.175s2.962-.6 5.175-2.775c2.175-2.213 2.775-5.175 2.775-5.175M28.65 6.075s.975 2.887.188 5.887c-.826 3-3.076 4.988-3.076 4.988s-.974-2.888-.187-5.888c.788-3 3.075-4.987 3.075-4.987m-4.5 7.987s.975-2.887.188-5.887c-.788-3-3.076-4.988-3.076-4.988s-.974 2.888-.187 5.888c.788 3 3.075 4.988 3.075 4.988ZM18 26.1c.975-.225 3.113-.6 5.325 0 3 .788 5.063 3.038 5.063 3.038s-2.888.975-5.888.187a13 13 0 0 1-1.425-.525c.563.788 1.125 1.425 2.288 1.913l-.863 2.062c-2.063-.862-2.925-2.137-3.675-3.262-.262-.375-.525-.713-.787-1.05-.26.293-.465.586-.686.903l-.102.147-.048.068c-.775 1.108-1.643 2.35-3.627 3.194l-.862-2.062c1.162-.488 1.725-1.125 2.287-1.913-.45.225-.938.375-1.425.525-3 .788-5.887-.187-5.887-.187s1.987-2.288 4.987-3.075c2.212-.563 4.35-.188 5.325.037"></path>
          </g>
          <g style={{ mixBlendMode: "overlay" }} mask="url(#badgeMask)">
            <g style={{
              transform: `rotate(${firstOverlayPosition}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation1 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="hsl(358, 100%, 62%)" filter="url(#blur1)"
                       opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 10}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation2 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="hsl(30, 100%, 50%)" filter="url(#blur1)"
                       opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 20}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation3 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="hsl(60, 100%, 50%)" filter="url(#blur1)"
                       opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 30}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation4 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="hsl(96, 100%, 50%)" filter="url(#blur1)"
                       opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 40}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation5 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="hsl(233, 85%, 47%)" filter="url(#blur1)"
                       opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 50}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation6 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="hsl(271, 85%, 47%)" filter="url(#blur1)"
                       opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 60}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation7 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="hsl(300, 20%, 35%)" filter="url(#blur1)"
                       opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 70}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation8 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="transparent" filter="url(#blur1)" opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 80}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation9 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="transparent" filter="url(#blur1)" opacity="0.5"></polygon>
            </g>
            <g style={{
              transform: `rotate(${firstOverlayPosition + 90}deg)`,
              transformOrigin: "center center",
              transition: !disableInOutOverlayAnimation ? "transform 200ms ease-out" : "none",
              animation: disableOverlayAnimation ? "none" : "overlayAnimation10 5s infinite",
              willChange: "transform"
            }}>
              <polygon points="0,0 260,54 260,0 0,54" fill="white" filter="url(#blur1)" opacity="0.5"></polygon>
            </g>
          </g>
        </svg>
      </div>
    </a>
  );
};