import React from "react";
import { Pagination } from "@/components/ui/pagination";

const prev = {
  title: 'Home',
  href: '#',
};

const next = {
  title: 'Introduction',
  href: '#',
};

export const PaginationDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-2 w-1/2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Pagination next={next} previous={prev} />
      </div>
    </div>
  );
};