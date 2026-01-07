import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { TopPerformer } from "./types";
import { formatCurrency } from "./types";

type TopPerformersProps = {
  performers: TopPerformer[];
  portfolioId: string;
};

export function TopPerformers({ performers, portfolioId }: TopPerformersProps) {
  if (performers.length === 0) {
    return (
      <Card>
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-base sm:text-lg">Top Performers</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Your best dividend stocks by gain
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-sm text-muted-foreground">No holdings yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Add stocks to your portfolio to see top performers
            </p>
          </div>
          <Button
            variant="outline"
            className="w-full mt-3 sm:mt-4 bg-transparent"
            asChild
          >
            <Link href={`/dashboard/portfolio/${portfolioId}`}>
              Add Your First Stock
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3 sm:pb-6">
        <CardTitle className="text-base sm:text-lg">Top Performers</CardTitle>
        <CardDescription className="text-xs sm:text-sm">
          Your best dividend stocks by gain
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 sm:space-y-3">
          {performers.map((stock, index) => (
            <div
              key={stock.symbol}
              className="flex items-center justify-between p-2 sm:p-3 rounded-lg bg-muted/50"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs sm:text-sm">
                  {index + 1}
                </div>
                <div>
                  <p className="font-semibold text-sm sm:text-base">
                    {stock.symbol}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1">
                    {stock.name}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p
                  className={`font-semibold text-sm sm:text-base ${
                    stock.isPositive ? "text-emerald-600" : "text-red-600"
                  }`}
                >
                  {stock.isPositive ? "+" : ""}
                  {stock.gainPercent.toFixed(1)}%
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {formatCurrency(stock.value, 2)}
                </p>
              </div>
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          className="w-full mt-3 sm:mt-4 bg-transparent"
          asChild
        >
          <Link href={`/dashboard/portfolio/${portfolioId}`}>
            View Full Portfolio
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
