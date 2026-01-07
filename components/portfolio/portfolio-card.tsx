"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Lock,
  Star,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { setPrimaryPortfolio } from "@/app/actions/portfolio-actions";

interface PortfolioCardProps {
  id: string;
  name: string;
  portfolioValue: number;
  totalCost: number;
  annualDividend: number;
  holdingsCount: number;
  isPrimary?: boolean;
  isBlurred?: boolean;
}

export function PortfolioCard({
  id,
  name,
  portfolioValue,
  totalCost,
  annualDividend,
  holdingsCount,
  isPrimary = false,
  isBlurred = false,
}: PortfolioCardProps) {
  const [isSettingPrimary, setIsSettingPrimary] = useState(false);

  const handleMakePrimary = async () => {
    setIsSettingPrimary(true);
    try {
      await setPrimaryPortfolio(id);
    } finally {
      setIsSettingPrimary(false);
    }
  };

  // Calculate gain/loss
  const gainLoss = portfolioValue - totalCost;
  const gainLossPercent = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;
  const isPositive = gainLoss >= 0;

  // Calculate dividend yield
  const dividendYield =
    portfolioValue > 0 ? (annualDividend / portfolioValue) * 100 : 0;

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  // Format percentage
  const formatPercent = (value: number) => {
    return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
  };

  return (
    <Card
      className={`hover:shadow-lg transition-shadow ${
        isBlurred ? "relative" : ""
      }`}
    >
      {isBlurred && (
        <>
          <div className="absolute inset-0 bg-background/80 backdrop-blur-md rounded-lg z-10 flex flex-col items-center justify-center gap-4 p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-semibold text-lg">Upgrade to Access</h3>
              <p className="text-sm text-muted-foreground max-w-62.5">
                Unlock unlimited portfolios with Pro or Premium membership
              </p>
            </div>
            <Button asChild size="lg" className="mt-2">
              <Link href="/pricing">View Plans</Link>
            </Button>
          </div>
        </>
      )}
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-xl">{name}</CardTitle>
          {isPrimary ? (
            <Badge variant="default" className="shrink-0 gap-1">
              <Star className="h-3 w-3 fill-current" />
              Primary
            </Badge>
          ) : !isBlurred ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMakePrimary}
              disabled={isSettingPrimary}
              className="shrink-0 h-7 text-xs text-muted-foreground hover:text-foreground"
            >
              {isSettingPrimary ? (
                <Loader2 className="h-3 w-3 animate-spin mr-1" />
              ) : (
                <Star className="h-3 w-3 mr-1" />
              )}
              Make Primary
            </Button>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Portfolio Value */}
        <div>
          <p className="text-sm text-muted-foreground">Portfolio Value</p>
          <p className="text-3xl font-bold">{formatCurrency(portfolioValue)}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Cost Basis</p>
            <p className="font-semibold">{formatCurrency(totalCost)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Holdings</p>
            <p className="font-semibold">{holdingsCount} stocks</p>
          </div>
        </div>

        {/* Gain/Loss */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Gain/Loss ($)</p>
            <div className="flex items-center gap-1">
              {isPositive ? (
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
              <p
                className={`font-semibold ${
                  isPositive ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {formatCurrency(Math.abs(gainLoss))}
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Gain/Loss (%)</p>
            <p
              className={`font-semibold ${
                isPositive ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {formatPercent(gainLossPercent)}
            </p>
          </div>
        </div>

        {/* Dividend Info */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <p className="text-xs text-muted-foreground mb-1">
              Annual Dividend
            </p>
            <p className="font-semibold text-primary">
              {formatCurrency(annualDividend)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Dividend Yield</p>
            <p className="font-semibold text-primary">
              {dividendYield.toFixed(2)}%
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full" disabled={isBlurred}>
          <Link href={`/dashboard/portfolio/${id}`}>
            View Portfolio <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
