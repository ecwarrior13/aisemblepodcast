import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { Card, CardContent } from "@/components/ui/card";

export default async function PortfolioPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Fetch user profile to get tier
  const { data: userData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const userTier = userData?.tier || "free";

  // Determine portfolio limit based on tier
  const portfolioLimits = {
    free: 1,
    pro: 4,
    premium: 999, // Unlimited
  };

  const portfolioLimit =
    portfolioLimits[userTier as keyof typeof portfolioLimits] || 1;

  // Fetch all user portfolios (primary first, then by creation date)
  const { data: portfolios } = await supabase
    .from("podcast_portfolios")
    .select("*")
    .eq("user_id", user.id)
    .order("is_primary", { ascending: false })
    .order("created_at", { ascending: false });

  const hasPortfolios = portfolios && portfolios.length > 0;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Your Portfolios</h1>
          <p className="text-muted-foreground">
            Manage your dividend portfolios ({portfolios?.length || 0} /{" "}
            {portfolioLimit === 999 ? "∞" : portfolioLimit})
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/dashboard/create-portfolio">
            <Plus className="mr-2 h-4 w-4" />
            Create Portfolio
          </Link>
        </Button>
      </div>

      {!hasPortfolios ? (
        <Card className="border-2 border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="max-w-md space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto">
                <Plus className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">
                Create Your First Portfolio
              </h3>
              <p className="text-sm text-muted-foreground">
                Start tracking your dividend investments with AI-powered
                insights from Aiden & Lexa. Build a portfolio that grows your
                income automatically.
              </p>
              <Button asChild size="lg">
                <Link href="/dashboard/create-portfolio">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Portfolio
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolios.map((portfolio, index) => {
            const isBlurred = index >= portfolioLimit;

            return (
              <PortfolioCard
                key={portfolio.id}
                id={portfolio.id}
                name={portfolio.name}
                portfolioValue={Number(portfolio.total_value || 0)}
                totalCost={Number(portfolio.total_cost_basis || 0)}
                annualDividend={Number(portfolio.annual_dividend_income || 0)}
                holdingsCount={portfolio.holdings_count || 0}
                isPrimary={portfolio.is_primary}
                isBlurred={isBlurred}
              />
            );
          })}

          {userTier === "free" && portfolios.length === 1 && (
            <Card className="border-2 border-dashed bg-muted/30 relative overflow-hidden">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center h-full min-h-70">
                <div className="space-y-4 max-w-xs">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mx-auto">
                    <Plus className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">Add More Portfolios</h3>
                  <p className="text-sm text-muted-foreground">
                    Upgrade to Pro to manage up to 4 portfolios and unlock AI
                    insights.
                  </p>
                  <Button asChild variant="default">
                    <Link href="/pricing">Upgrade to Pro</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
