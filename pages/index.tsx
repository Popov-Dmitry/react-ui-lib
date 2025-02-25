import { AwardBadge } from "@/components/ui/product-hunt-badge";

export default function Home() {
  return (
    <div className="h-[100vh] flex items-center justify-center">
      <AwardBadge
        type="golden-kitty"
        place={2}
        link="https://www.producthunt.com/golden-kitty-awards/hall-of-fame?year=2024#bootstrapped-small-teams-2"
      />
    </div>
  );
}
