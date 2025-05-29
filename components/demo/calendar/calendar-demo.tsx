import React, { useState } from "react";
import { Calendar, RangeValue } from "@/components/ui/calendar";
import { addDays, endOfDay, startOfDay, subDays, subMonths, subWeeks } from "date-fns";

const presets = {
  "last-3-days": {
    text: "Last 3 Days",
    start: startOfDay(subDays(new Date(), 3)),
    end: endOfDay(new Date())
  },
  "last-7-days": {
    text: "Last 7 Days",
    start: startOfDay(subWeeks(new Date(), 1)),
    end: endOfDay(new Date())
  },
  "last-14-days": {
    text: "Last 14 Days",
    start: startOfDay(subWeeks(new Date(), 2)),
    end: endOfDay(new Date())
  },
  "last-month": {
    text: "Last Month",
    start: startOfDay(subMonths(new Date(), 1)),
    end: endOfDay(new Date())
  }
};

export const CalendarDemo = () => {
  const [date, setDate] = useState<RangeValue | null>(null);
  const [date2, setDate2] = useState<RangeValue | null>(null);
  const [date3, setDate3] = useState<RangeValue | null>(null);
  const [date4, setDate4] = useState<RangeValue | null>(null);
  const [date5, setDate5] = useState<RangeValue | null>(null);
  const [date6, setDate6] = useState<RangeValue | null>(null);
  const [date7, setDate7] = useState<RangeValue | null>(null);
  const minValue = subDays(new Date().setHours(5), 1); // 2 days ago
  const maxValue = addDays(new Date(), 1); // 2 days from now

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Calendar allowClear isDocsPage onChange={setDate} value={date} />
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Horizontal Layout</div>
        <Calendar
          allowClear
          isDocsPage
          onChange={setDate2}
          value={date2}
          horizontalLayout
          showTimeInput={false}
          popoverAlignment="center"
        />
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Presets</div>
        <Calendar isDocsPage onChange={setDate3} presets={presets} value={date3} />
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Compact</div>
        <Calendar
          compact
          isDocsPage
          onChange={setDate4}
          presets={presets}
          value={date4}
        />
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Stacked</div>
        <Calendar
          isDocsPage
          onChange={setDate5}
          presets={presets}
          stacked
          value={date5}
        />
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Presets with default value</div>
        <Calendar
          isDocsPage
          onChange={setDate6}
          presetIndex={2}
          presets={presets}
          stacked
          value={date6}
        />
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Min and max dates</div>
        <Calendar
          isDocsPage
          maxValue={maxValue}
          minValue={minValue}
          onChange={setDate7}
          value={date7}
        />
      </div>
    </div>
  );
};