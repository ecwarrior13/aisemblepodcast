import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Crown, ArrowRight, Check } from "lucide-react";
import Link from "next/link";

interface UpgradePromptProps {
  tier: string;
  context?: "dashboard" | "feature" | "inline";
}

export function UpgradePrompt({
  tier,
  context = "dashboard",
}: UpgradePromptProps) {
  // Don't show to premium users
  if (tier === "premium") return null;

  // For free users, promote Pro
  if (tier === "free") {
    if (context === "inline") {
      return (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="font-semibold">Unlock Full AI Analysis</h4>
              <p className="text-sm text-muted-foreground">
                Get unlimited AI insights, dividend sustainability scores, and
                chat with Aiden & Lexa anytime.
              </p>
              <Button asChild size="sm" className="mt-2">
                <Link href="/pricing">
                  Upgrade to Pro <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <Card className="border-2 border-primary/50 bg-linear-to-br from-primary/5 to-accent/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge className="bg-primary text-primary-foreground">
              <Sparkles className="mr-1 h-3 w-3" />
              Pro Plan
            </Badge>
            <span className="text-2xl font-bold">$14.99/mo</span>
          </div>
          <CardTitle className="text-2xl">
            Unlock Your AI Dividend Team
          </CardTitle>
          <CardDescription>
            Get unlimited access to Aiden & Lexa&apos;s AI-powered insights
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Check className="h-4 w-4 text-primary" />
            <span>Unlimited AI stock analysis</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Check className="h-4 w-4 text-primary" />
            <span>Dividend Sustainability Score</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Check className="h-4 w-4 text-primary" />
            <span>Free Cash Flow forecasting</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Check className="h-4 w-4 text-primary" />
            <span>Unlimited &quot;Ask Aiden&quot; queries</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Check className="h-4 w-4 text-primary" />
            <span>Mirror AIsemble Portfolio</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full" size="lg">
            <Link href="/pricing">
              Upgrade to Pro <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  // For pro users, promote Premium
  return (
    <Card className="border-2 border-accent/50 bg-linear-to-br from-accent/5 to-chart-2/5">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge className="bg-linear-to-r from-accent to-chart-2 text-white border-0">
            <Crown className="mr-1 h-3 w-3" />
            Premium
          </Badge>
          <span className="text-2xl font-bold">$29.99/mo</span>
        </div>
        <CardTitle className="text-2xl">Upgrade to Premium</CardTitle>
        <CardDescription>
          For serious dividend investors managing larger portfolios
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <Check className="h-4 w-4 text-accent" />
          <span>AI multi-agent 5-10 year forecasting</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Check className="h-4 w-4 text-accent" />
          <span>Advanced backtesting engine</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Check className="h-4 w-4 text-accent" />
          <span>Real-time valuation alerts</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Check className="h-4 w-4 text-accent" />
          <span>Monthly PDF reports</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Check className="h-4 w-4 text-accent" />
          <span>Exclusive strategy call episodes</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full" size="lg" variant="default">
          <Link href="/pricing">
            Upgrade to Premium <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
