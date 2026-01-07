import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import type { Portfolio } from "./types";

type PortfolioSelectorProps = {
  portfolio: Portfolio;
  totalPortfolios: number;
};

export function PortfolioSelector({
  portfolio,
  totalPortfolios,
}: PortfolioSelectorProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <h2 className="text-lg sm:text-xl font-semibold">{portfolio.name}</h2>
        {portfolio.is_primary ? (
          <Badge variant="default" className="gap-1">
            <Star className="h-3 w-3" />
            Primary
          </Badge>
        ) : (
          <Badge variant="outline">Portfolio</Badge>
        )}
      </div>
      {totalPortfolios > 1 && (
        <Button
          variant="outline"
          size="sm"
          asChild
          className="w-full sm:w-auto"
        >
          <Link href="/dashboard/portfolio">
            View All Portfolios ({totalPortfolios})
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      )}
    </div>
  );
}
