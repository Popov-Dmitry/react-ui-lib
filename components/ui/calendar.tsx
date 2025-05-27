import {
  addDays,
  addMonths, endOfDay,
  endOfMonth,
  endOfWeek,
  isSameDay,
  isSameMonth, isToday,
  isWithinInterval, parse, startOfDay,
  startOfMonth,
  startOfWeek,
  subMonths
} from "date-fns";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Material } from "@/components/ui/material";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { formatInTimeZone } from "date-fns-tz";
import { useClickOutside } from "@/hooks/use-click-outside";
import clsx from "clsx";

const ArrowLeft = () => (
  <svg
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.5 14.0607L9.96966 13.5303L5.14644 8.7071C4.75592 8.31658 4.75592 7.68341 5.14644 7.29289L9.96966 2.46966L10.5 1.93933L11.5607 2.99999L11.0303 3.53032L6.56065 7.99999L11.0303 12.4697L11.5607 13L10.5 14.0607Z"
      className="fill-gray-700"
    />
  </svg>
);

const ArrowRight = () => (
  <svg
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.50001 1.93933L6.03034 2.46966L10.8536 7.29288C11.2441 7.68341 11.2441 8.31657 10.8536 8.7071L6.03034 13.5303L5.50001 14.0607L4.43935 13L4.96968 12.4697L9.43935 7.99999L4.96968 3.53032L4.43935 2.99999L5.50001 1.93933Z"
      className="fill-gray-700"
    />
  </svg>
);

const CalendarIcon = () => (
  <svg
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.5 0.5V1.25V2H10.5V1.25V0.5H12V1.25V2H14H15.5V3.5V13.5C15.5 14.8807 14.3807 16 13 16H3C1.61929 16 0.5 14.8807 0.5 13.5V3.5V2H2H4V1.25V0.5H5.5ZM2 3.5H14V6H2V3.5ZM2 7.5V13.5C2 14.0523 2.44772 14.5 3 14.5H13C13.5523 14.5 14 14.0523 14 13.5V7.5H2Z"
    />
  </svg>
);

const ClearIcon = () => (
  <svg
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.4697 13.5303L13 14.0607L14.0607 13L13.5303 12.4697L9.06065 7.99999L13.5303 3.53032L14.0607 2.99999L13 1.93933L12.4697 2.46966L7.99999 6.93933L3.53032 2.46966L2.99999 1.93933L1.93933 2.99999L2.46966 3.53032L6.93933 7.99999L2.46966 12.4697L1.93933 13L2.99999 14.0607L3.53032 13.5303L7.99999 9.06065L12.4697 13.5303Z"
    />
  </svg>
);

export interface RangeValue {
  start: Date | null;
  end: Date | null;
}

interface CalendarProps {
  allowClear?: boolean;
  compact?: boolean;
  isDocsPage?: boolean;
  stacked?: boolean;
  horizontalLayout?: boolean;
  showTimeInput?: boolean;
  popoverAlignment?: "start" | "center" | "end";
  value: RangeValue | null;
  onChange: (date: RangeValue | null) => void;
  presets?: {
    [key: string]: {
      text: string;
      start: Date;
      end: Date;
    };
  };
  presetIndex?: number;
  minValue?: Date;
  maxValue?: Date;
}

export const Calendar = ({
                           allowClear = false,
                           compact = false,
                           isDocsPage = false,
                           stacked = false,
                           horizontalLayout = false,
                           showTimeInput = true,
                           popoverAlignment = "start",
                           value,
                           onChange,
                           presets,
                           presetIndex,
                           minValue,
                           maxValue
                         }: CalendarProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [isSelecting, setIsSelecting] = useState<boolean>(false);
  const [startDate, setStartDate] = useState<Date>(value?.start || new Date());
  const [startTime, setStartTime] = useState<Date>(startOfDay(value?.start || new Date()));
  const [endDate, setEndDate] = useState<Date>(value?.end || new Date());
  const [endTime, setEndTime] = useState<Date>(endOfDay(value?.end || new Date()));
  const timezones = useMemo(() => ([
    {
      value: "UTC",
      label: "UTC"
    },
    {
      value: Intl.DateTimeFormat().resolvedOptions().timeZone,
      label: `Local (${Intl.DateTimeFormat().resolvedOptions().timeZone})`
    }

  ]), []);
  const [selectedTimezone, setSelectedTimezone] = useState(timezones[1].value);
  const calendarRef = useRef<HTMLDivElement | null>(null);

  useClickOutside(calendarRef, () => setIsOpen(false));

  useEffect(() => {
    window.addEventListener("resize", () => setIsOpen(false));
    window.addEventListener("scroll", () => setIsOpen(false));

    return () => {
      window.removeEventListener("resize", () => setIsOpen(false));
      window.removeEventListener("scroll", () => setIsOpen(false));
    };
  }, []);

  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));

  const daysArray = [];
  let day = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 });
  while (day <= endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 })) {
    daysArray.push(day);
    day = addDays(day, 1);
  }

  const handleDateClick = (day: Date) => {
    if (!value?.start || (value.start && value.end)) {
      onChange({ start: startOfDay(day), end: null });
      setHoverDate(day);
      setIsSelecting(true);
    } else if (isSelecting) {
      if (day > value.start) {
        onChange({ ...value, end: endOfDay(day) });
      } else {
        onChange({ start: startOfDay(day), end: endOfDay(value.start) });
      }
      setIsSelecting(false);
      setHoverDate(null);
      setIsOpen(false);
    }
  };

  const handleMouseEnter = (day: Date) => {
    if (value?.start && !value.end) {
      setHoverDate(day);
    }
  };

  useEffect(() => {
    setStartDate(value?.start || new Date());
    setStartTime(value?.start || startOfDay(new Date()));
    setEndDate(value?.end || new Date());
    setEndTime(value?.end || endOfDay(new Date()));
  }, [isOpen, value]);

  return (
    <div className="relative">
      <div className="flex justify-between items-center">
        <div className="relative">
          <Button
            className="w-[250px] !justify-start"
            prefix={<CalendarIcon />}
            type="secondary"
            onClick={() => setIsOpen((prevState) => !prevState)}
          >
            {value?.start && value?.end ?
              `${formatInTimeZone(value.start, selectedTimezone, "MMM d")} - ${formatInTimeZone(value.end, selectedTimezone, "d")}`
              : "Select Date Range"
            }
          </Button>
          {value?.start && value?.end && (
            <Button
              aria-label="Clear input value"
              svgOnly
              variant="unstyled"
              className="absolute right-0 top-1/2 -translate-y-1/2 fill-gray-700 hover:fill-gray-1000"
              onClick={() => onChange(null)}
            >
              <ClearIcon />
            </Button>
          )}
        </div>
      </div>
      {isOpen && (
        <Material
          ref={calendarRef}
          type="menu"
          className={clsx(
            "p-3 font-sans absolute top-12 z-10",
            horizontalLayout ? "w-[462px]" : "w-[280px]",
            popoverAlignment === "center" && "left-[125px] -translate-x-1/2",
            popoverAlignment === "end" && "left-[250px] -translate-x-full"
          )}
        >
          <div className={clsx(horizontalLayout && "flex gap-5")}>
            <div>
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-sm text-gray-1000 font-medium">
                  {formatInTimeZone(currentDate, selectedTimezone, "MMMM yyyy")}
                </h2>
                <div className="flex gap-0.5">
                  <Button variant="unstyled" onClick={prevMonth}><ArrowLeft /></Button>
                  <Button variant="unstyled" onClick={nextMonth}><ArrowRight /></Button>
                </div>
              </div>
              <div className="grid grid-cols-7 text-center text-xs text-gray-900 uppercase mb-2">
                <div>M</div>
                <div>T</div>
                <div>W</div>
                <div>T</div>
                <div>F</div>
                <div>S</div>
                <div>S</div>
              </div>
              <div className="grid grid-cols-7 items-center gap-y-2">
                {daysArray.map((day) => {
                  const isStart = value?.start && isSameDay(day, value.start);
                  const isEnd = value?.end && isSameDay(day, value.end);
                  const currentHover = hoverDate && isSelecting && isSameDay(day, hoverDate);
                  const isInRange =
                    value?.start &&
                    ((value.end && isWithinInterval(day, { start: value.start, end: value.end })) ||
                      (hoverDate && isWithinInterval(day, { start: value.start, end: hoverDate })));
                  const isAllowedDate = (minValue ? day >= minValue : true) && (maxValue ? day <= maxValue : true);

                  return (
                    <div
                      key={day.toString()}
                      className={`flex items-center justify-center text-sm text-center rounded transition ${
                        isSameMonth(day, currentDate) && isAllowedDate ? "bg-white text-gray-1000" : "bg-white text-gray-700"
                      } ${
                        isInRange && !isStart && !isEnd && !currentHover ? "!bg-accents-2 rounded-none" : ""
                      } ${
                        isAllowedDate ? "cursor-pointer" : "cursor-not-allowed"
                      }`}
                      onMouseEnter={() => isAllowedDate && handleMouseEnter(day)}
                      onClick={() => isAllowedDate && handleDateClick(day)}
                    >
                      <div className={`h-8 w-8 flex items-center justify-center rounded ${
                        (isStart || isEnd || currentHover) && isAllowedDate ? " !bg-gray-1000 !text-background-100" : ""
                      } ${
                        !isStart && !isEnd && !currentHover && !isToday(day) && isAllowedDate ? "hover:text-gray-1000 hover:border hover:border-gray-alpha-500" : ""
                      }${
                        currentHover && isAllowedDate ? " !shadow-focus-calendar-date" : ""
                      }${
                        isToday(day) ? " !bg-blue-900 !text-background-100" : ""
                      }`}>
                        {formatInTimeZone(day, selectedTimezone, "d")}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className={clsx(
              "flex flex-col gap-2",
              horizontalLayout ? "justify-between" : "mt-3 -mx-3 px-3 pt-2.5 border-t border-gray-alpha-100"
            )}>
              <div className="flex flex-col gap-2">
                <div>
                  <div className="text-[13px] text-gray-900 capitalize">Start</div>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    <div className={showTimeInput ? "col-span-2" : "col-span-3"}>
                      <Input
                        size="small"
                        value={formatInTimeZone(startDate, selectedTimezone, "MMM dd, yyyy")}
                        onChange={(value) => setStartDate(parse(value || "", "MMM dd, yyyy", new Date()))}
                      />
                    </div>
                    {showTimeInput && (
                      <Input
                        size="small"
                        value={formatInTimeZone(startTime, selectedTimezone, "HH:mm")}
                        onChange={(value) => setStartTime(parse(value || "", "HH:mm", new Date()))}
                      />
                    )}
                  </div>
                </div>
                <div>
                  <div className="text-[13px] text-gray-900 capitalize">End</div>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    <div className={showTimeInput ? "col-span-2" : "col-span-3"}>
                      <Input
                        size="small"
                        value={formatInTimeZone(endDate, selectedTimezone, "MMM dd, yyyy")}
                        onChange={(value) => setEndDate(parse(value || "", "MMM dd, yyyy", new Date()))}
                      />
                    </div>
                    {showTimeInput && (
                      <Input
                        size="small"
                        value={formatInTimeZone(endTime, selectedTimezone, "HH:mm")}
                        onChange={(value) => setEndTime(parse(value || "", "HH:mm", new Date()))}
                      />
                    )}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="font-medium flex flex-col">
                  <Button
                    type="secondary"
                    size="small"
                    suffix={<span className="mt-1 text-xs">↵</span>}
                    onClick={() => onChange({ start: startTime, end: endTime })}
                  >
                    Apply
                  </Button>
                </div>
                <div className="w-fit self-center">
                  <Select
                    size="xsmall"
                    variant="ghost"
                    options={timezones}
                    value={selectedTimezone}
                    onChange={(event) => setSelectedTimezone(event.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </Material>
      )}
    </div>
  );
};