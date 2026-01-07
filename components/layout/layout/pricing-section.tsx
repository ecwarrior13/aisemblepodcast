import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Check, Heart, Sparkles, Crown } from "lucide-react";

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-primary/10 text-primary border-primary/20">
            Simple Pricing
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Choose Your AI Dividend Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start free, upgrade when you&apos;re ready. Cancel anytime.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto">
          {/* Free Tier */}
          <Card className="border-2 relative">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">
                  <Heart className="mr-1 h-3 w-3" />
                  Free
                </Badge>
              </div>
              <CardTitle className="text-2xl">Free Plan</CardTitle>
              <CardDescription>
                Convert podcast listeners into users
              </CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">/forever</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Basic portfolio tracking (up to 5 holdings)</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Dividend annual Income payments</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Key metrics (Yield, Payout Ratio, DGR)</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>AI Portfolio analysis</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>&quot;Ask Aiden&quot; (3 queries/month)</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Follow and view AIsemble Dividend Lab Portfolio</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Access to all podcast show notes</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Newsletter emailed weekly</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                asChild
                variant="outline"
                className="w-full bg-transparent"
                size="lg"
              >
                <Link href="/auth/sign-up">Get Started Free</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Pro Tier */}
          <Card className="border-2 border-primary shadow-lg relative scale-105">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge className="bg-primary text-primary-foreground text-sm px-4 py-1">
                Most Popular
              </Badge>
            </div>
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-primary text-primary-foreground">
                  <Sparkles className="mr-1 h-3 w-3" />
                  Pro
                </Badge>
              </div>
              <CardTitle className="text-2xl">Pro Plan</CardTitle>
              <CardDescription>Primary revenue driver</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$14.99</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-xs text-muted-foreground">
                or $149/year (save $30)
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm font-semibold text-primary">
                Everything in Free, plus:
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Individual Portfolio AI stock analysis</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>AI Dividend Sustainability Score</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Free Cash Flow & EPS forecasting</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Full Aiden + Lexa portfolio builder</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Dividend Calendar to see upcoming payouts</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Mirror the AIsemble Portfolio</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>&quot;Ask Aiden&quot; or &quot;Ask Lexa&quot;</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Ad-free podcast feed</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" size="lg">
                <Link href="/auth/sign-up">Start Pro Trial</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Premium Tier */}
          <Card className="border-2 border-accent relative">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-linear-to-r from-accent to-chart-2 text-white border-0">
                  <Crown className="mr-1 h-3 w-3" />
                  Premium
                </Badge>
              </div>
              <CardTitle className="text-2xl">Premium Plan</CardTitle>
              <CardDescription>For serious dividend investors</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$29.99</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-xs text-muted-foreground">
                or $299/year (save $60)
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm font-semibold text-accent">
                Everything in Pro, plus:
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>AI multi-agent 5-10 year forecasting</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>Deep-dive company research (AI)</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>Access to Dividend Analysis Tools</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>Chat with both podcast personality Aiden & Lexa</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>Personalized buy/sell signals</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>Unlimited Portfolios</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>
                    AI driven insights with Aiden & Lexa per portfolio
                  </span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>Exclusive AI deep-dive company episodes</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>AI analysis of individual stock</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>
                    Newsletter customization - add your primary portfolio for
                    analysis
                  </span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="default" className="w-full" size="lg">
                <Link href="/auth/sign-up">Start Premium Trial</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Target Audience */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Free:</span> New investors learning
            dividend basics • <span className="font-medium">Pro ($14.99):</span>{" "}
            Active investors using AI insights and analysis •{" "}
            <span className="font-medium">Premium ($29.99):</span> Serious
            investors
          </p>
        </div>
      </div>
    </section>
  );
}
