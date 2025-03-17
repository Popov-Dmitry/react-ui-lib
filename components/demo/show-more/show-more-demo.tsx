import React, { useState } from "react";
import { ShowMore } from "@/components/ui/show-more";

export const ShowMoreDemo = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="min-h-[100vh] flex items-center justify-center">
      <ShowMore expanded={expanded} onClick={setExpanded} />
    </div>
  );
};