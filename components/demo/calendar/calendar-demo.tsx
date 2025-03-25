import React, { useState } from "react";
import { Calendar, RangeValue } from "@/components/ui/calendar";
import { addDays, subDays } from "date-fns";

export const CalendarDemo = () => {
  const [date, setDate] = useState<RangeValue | null>(null);
  const [date2, setDate2] = useState<RangeValue | null>(null);
  const minValue = subDays(new Date().setHours(5), 1); // 2 days ago
  const maxValue = addDays(new Date(), 1); // 2 days from now

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Calendar allowClear isDocsPage onChange={setDate} value={date} />
      </div>
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Min and max dates</div>
        <Calendar
          isDocsPage
          maxValue={maxValue}
          minValue={minValue}
          onChange={setDate2}
          value={date2}
        />
      </div>
    </div>
  );
};