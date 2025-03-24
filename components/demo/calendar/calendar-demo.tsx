import React, { useState } from "react";
import { Calendar, RangeValue } from "@/components/ui/calendar";

export const CalendarDemo = () => {
  const [date, setDate] = useState<RangeValue | null>(null);

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Calendar value={date} onChange={setDate} />
      </div>
    </div>
  );
};