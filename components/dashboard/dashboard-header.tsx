import { Button } from "@/components/ui/button";
import { Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { TierBadge } from "@/components/layout/tier-badge";

type DashboardHeaderProps = {
  firstName: string;
  tier: "free" | "pro" | "premium";
  portfolioCount?: number;
};

export function DashboardHeader({
  firstName,
  tier,
  portfolioCount = 0,
}: DashboardHeaderProps) {
  const tierDescriptions = {
    free: "Track your portfolio and discover dividend investing",
    pro: "Manage up to 4 portfolios with AI-powered insights",
    premium: "Advanced portfolio management with elite AI features",
  };

  // Portfolio limits by tier
  const portfolioLimits = {
    free: 1,
    pro: 4,
    premium: Infinity, // Unlimited
  };

  const limit = portfolioLimits[tier];
  const hasReachedLimit = portfolioCount >= limit;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Welcome back, {firstName}!
          </h1>
          <TierBadge tier={tier} />
        </div>
        <p className="text-muted-foreground">{tierDescriptions[tier]}</p>
      </div>
      {hasReachedLimit ? (
        <Button asChild size="lg" variant="default">
          <Link href="/pricing">
            <Sparkles className="mr-2 h-4 w-4" />
            Upgrade Plan
          </Link>
        </Button>
      ) : (
        <Button asChild size="lg">
          <Link href="/dashboard/create-portfolio">
            <Plus className="mr-2 h-4 w-4" />
            Create Portfolio
          </Link>
        </Button>
      )}
    </div>
  );
}
