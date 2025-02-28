import React from "react";
import { AwardBadge } from "@/components/ui/product-hunt-badge";

export const ProductHuntBadgeDemo = () => {
  return (
    <div className="h-[100vh] flex flex-col gap-[20px] items-center justify-center">
      <AwardBadge
        type="golden-kitty"
        link="https://www.producthunt.com/golden-kitty-awards/hall-of-fame?year=2024#bootstrapped-small-teams-2"
      />
      <AwardBadge
        type="product-of-the-day"
        place={1}
        link="https://www.producthunt.com/golden-kitty-awards/hall-of-fame?year=2024#bootstrapped-small-teams-2"
      />
      <AwardBadge
        type="product-of-the-month"
        place={2}
        link="https://www.producthunt.com/golden-kitty-awards/hall-of-fame?year=2024#bootstrapped-small-teams-2"
      />
      <AwardBadge
        type="product-of-the-week"
        place={3}
        link="https://www.producthunt.com/golden-kitty-awards/hall-of-fame?year=2024#bootstrapped-small-teams-2"
      />
    </div>
  );
};