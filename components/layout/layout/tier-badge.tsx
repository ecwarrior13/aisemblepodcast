import { Badge } from "@/components/ui/badge";
import { Crown, Sparkles, Heart } from "lucide-react";

interface TierBadgeProps {
  tier: string;
  size?: "sm" | "md" | "lg";
}

export function TierBadge({ tier, size = "md" }: TierBadgeProps) {
  const iconSize =
    size === "sm" ? "h-3 w-3" : size === "lg" ? "h-5 w-5" : "h-4 w-4";
  const textSize =
    size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm";

  if (tier === "premium") {
    return (
      <Badge
        className={`bg-linear-to-r from-accent to-chart-2 text-white border-0 ${textSize}`}
      >
        <Crown className={`mr-1 ${iconSize}`} />
        Premium
      </Badge>
    );
  }

  if (tier === "pro") {
    return (
      <Badge
        className={`bg-primary text-primary-foreground border-0 ${textSize}`}
      >
        <Sparkles className={`mr-1 ${iconSize}`} />
        Pro
      </Badge>
    );
  }

  return (
    <Badge variant="secondary" className={textSize}>
      <Heart className={`mr-1 ${iconSize}`} />
      Free
    </Badge>
  );
}
