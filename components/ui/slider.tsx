import React from "react";

interface SliderProps {
  onValueChange: React.Dispatch<React.SetStateAction<number>>;
  value: number;
}

export const Slider = ({ onValueChange, value }: SliderProps) => {
  return (
    <div className="max-w-sm mx-auto p-4">
      <div className="relative flex justify-center items-center mb-4">
        <style jsx>
          {`
              .slider::-webkit-slider-thumb {
                  -webkit-appearance: none;
                  appearance: none;
                  width: 6px;
                  height: 14px;
                  background: white;
                  cursor: pointer;
                  border-radius: 1px;
                  box-shadow: 0 0 0 1px rgba(0, 0, 0, .21), 0 1px 2px rgba(0, 0, 0, .04);
                  transition: box-shadow .2s, background .2s, transform .2s;
              }
          `}
        </style>
        <input
          type="range"
          min="1"
          max="100"
          value={value}
          onChange={(event) => onValueChange(parseInt(event.target.value, 10))}
          className="slider w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer focus:outline-none"
          style={{
            background: `linear-gradient(to right, #006bff ${value}%, #ddd ${value}%)`
          }}
        />
      </div>
    </div>
  );
};