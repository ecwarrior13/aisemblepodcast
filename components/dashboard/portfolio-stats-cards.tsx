"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Calendar, TrendingUp, TrendingDown, Lock, Info } from "lucide-react";
import { useSubscription } from "@/components/providers/subscription-provider";
import type { Portfolio } from "./types";
import { formatCurrency, calculateGainLoss } from "./types";

type PortfolioStatsCardsProps = {
  portfolio: Portfolio;
  nextPayoutAmount?: number;
  nextPayoutDate?: string;
};

export function PortfolioStatsCards({
  portfolio,
  nextPayoutAmount = 0,
  nextPayoutDate = "No upcoming",
}: PortfolioStatsCardsProps) {
  const { tier } = useSubscription();
  const isFreeUser = tier === "free";

  // Placeholder grade - will be calculated based on portfolio metrics
  const portfolioGrade = "A-";

  const { gain, gainPercent, isPositive } = calculateGainLoss(
    portfolio.total_value,
    portfolio.total_cost_basis
  );

  const monthlyIncome = portfolio.annual_dividend_income / 12;

  // Calculate dividend yield (annual income / portfolio value * 100)
  const dividendYield =
    portfolio.total_value > 0
      ? (portfolio.annual_dividend_income / portfolio.total_value) * 100
      : 0;

  return (
    <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
      {/* Portfolio Health Card - Takes 2/3 width on large screens */}
      <Card className="lg:col-span-2 border-2 border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">
                Portfolio Health
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Your financial vital signs
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Grade explanation - left of badge */}
              <div className="text-right hidden sm:block">
                <div className="flex items-center justify-end gap-1">
                  <span className="text-xs text-muted-foreground">
                    Aiden & Lexa&apos;s
                  </span>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent side="left" className="max-w-70">
                        <p className="text-sm">
                          Your AI advisors Aiden and Lexa analyze your portfolio
                          based on diversification, dividend yield, growth
                          potential, and risk factors to calculate this grade.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  Portfolio Grade
                </p>
              </div>

              {/* Grade badge */}
              <div className="text-right">
                {isFreeUser ? (
                  <Badge
                    variant="secondary"
                    className="text-2xl sm:text-3xl px-3 py-1 blur-sm select-none"
                  >
                    A+
                  </Badge>
                ) : (
                  <Badge
                    className={`text-2xl sm:text-3xl px-3 py-1 ${portfolioGrade}`}
                  >
                    {portfolioGrade}
                  </Badge>
                )}
                <p className="text-[10px] text-muted-foreground mt-1">
                  {isFreeUser ? (
                    <span className="flex items-center justify-end gap-1">
                      <Lock className="h-3 w-3" />
                      Upgrade to unlock
                    </span>
                  ) : (
                    "AI-Insight Grade"
                  )}
                </p>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Portfolio Value Section */}
          <div>
            <p className="text-sm text-muted-foreground mb-1">
              Portfolio Value
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-bold">
                {formatCurrency(portfolio.total_value)}
              </span>
              <span
                className={`flex items-center gap-1 text-sm font-medium ${
                  isPositive ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                {isPositive ? "+" : ""}
                {formatCurrency(gain)} ({gainPercent.toFixed(1)}%)
              </span>
            </div>
          </div>

          <Separator />

          {/* Dividend Income Section */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Dividend Yield
              </p>
              <div className="text-xl sm:text-2xl font-semibold text-primary">
                {dividendYield.toFixed(2)}%
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Monthly Income
              </p>
              <div className="text-xl sm:text-2xl font-semibold">
                {formatCurrency(monthlyIncome)}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-sm text-muted-foreground mb-1">
                Annual Income
              </p>
              <div className="text-xl sm:text-2xl font-semibold text-primary">
                {formatCurrency(portfolio.annual_dividend_income)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Payment Card - Takes 1/3 width on large screens */}
      <Card className="flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            Next Payment
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-center">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
              {nextPayoutAmount > 0 ? formatCurrency(nextPayoutAmount) : "—"}
            </div>
            <p className="text-sm text-muted-foreground">{nextPayoutDate}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
