import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import {
  DashboardHeader,
  EmptyPortfolioState,
  PortfolioSelector,
  PortfolioStatsCards,
  TopPerformers,
  LabPortfolioCard,
  AIInsightsCard,
  getTopPerformers,
  type Portfolio,
  type Holding,
  type AIInsight,
  type LabUpdate,
} from "@/components/dashboard";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    redirect("/auth/login");
  }

  // Fetch user profile
  const { data: userData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", authUser.id)
    .single();

  const userName =
    userData?.full_name || authUser?.user_metadata?.full_name || "there";
  const firstName = userName.split(" ")[0];
  const userTier = (userData?.tier || "free") as "free" | "pro" | "premium";
  const isFollowingLabPortfolio = userData?.following_lab_portfolio ?? true;

  // Fetch portfolios
  const { data: portfoliosData } = await supabase
    .from("podcast_portfolios")
    .select("*")
    .eq("user_id", authUser.id)
    .order("is_primary", { ascending: false })
    .order("created_at", { ascending: false });

  const portfolios = (portfoliosData as Portfolio[]) || [];

  // Get primary portfolio (first one marked as primary, or first created)
  const primaryPortfolio =
    portfolios.find((p) => p.is_primary) || portfolios[0];

  // Fetch holdings for primary portfolio
  let holdings: Holding[] = [];
  if (primaryPortfolio) {
    const { data: holdingsData } = await supabase
      .from("portfolio_holdings")
      .select("*")
      .eq("portfolio_id", primaryPortfolio.id)
      .order("cost_basis", { ascending: false });

    holdings = (holdingsData as Holding[]) || [];
  }

  // Calculate top performers from real data
  const topPerformers = getTopPerformers(holdings, 3);

  // Lab Portfolio update (could be fetched from a lab_updates table in the future)
  const labUpdate: LabUpdate = {
    episode: "Episode 47",
    title: "Diversifying Beyond Tech",
    date: "3 days ago",
    change: "+2.8%",
    description:
      "Michael, Aiden & Lexa discussed portfolio diversification strategies and added two new positions in the healthcare sector. The lab portfolio now holds 12 dividend-paying stocks.",
  };

  // AI insights generated dynamically based on portfolio analysis
  const aiInsights = generateAIInsights(primaryPortfolio, holdings.length);

  return (
    <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
      <DashboardHeader
        firstName={firstName}
        tier={userTier}
        portfolioCount={portfolios.length}
      />

      {!primaryPortfolio && <EmptyPortfolioState />}

      {primaryPortfolio && (
        <div className="space-y-6">
          <PortfolioSelector
            portfolio={primaryPortfolio}
            totalPortfolios={portfolios.length}
          />

          <PortfolioStatsCards portfolio={primaryPortfolio} />

          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            <TopPerformers
              performers={topPerformers}
              portfolioId={primaryPortfolio.id}
            />
            <AIInsightsCard insights={aiInsights} />
          </div>

          {isFollowingLabPortfolio && <LabPortfolioCard update={labUpdate} />}
        </div>
      )}
    </div>
  );
}

// Generate AI insights based on portfolio data
function generateAIInsights(
  portfolio: Portfolio | undefined,
  holdingsCount: number
): AIInsight[] {
  if (!portfolio) {
    return [
      {
        author: "Lexa",
        color: "orange",
        text: "Welcome! Create your first portfolio to start receiving personalized dividend insights.",
      },
    ];
  }

  const insights: AIInsight[] = [];
  const annualIncome = portfolio.annual_dividend_income || 0;
  const monthlyIncome = annualIncome / 12;

  // Diversification insight
  if (holdingsCount < 5) {
    insights.push({
      author: "Aiden",
      color: "cyan",
      text: `Your portfolio has ${holdingsCount} position${
        holdingsCount !== 1 ? "s" : ""
      }. Consider adding ${
        5 - holdingsCount
      } more stocks for better diversification across different sectors.`,
    });
  } else {
    insights.push({
      author: "Aiden",
      color: "cyan",
      text: `Great diversification! Your ${holdingsCount} positions provide good sector coverage. Keep monitoring for any concentration risks.`,
    });
  }

  // Income insight
  if (annualIncome > 0) {
    insights.push({
      author: "Lexa",
      color: "orange",
      text: `You're earning ${formatCurrencySimple(
        annualIncome
      )}/year (${formatCurrencySimple(
        monthlyIncome
      )}/month) in dividends. Consistent monthly contributions can accelerate your income growth.`,
    });
  } else {
    insights.push({
      author: "Lexa",
      color: "orange",
      text: "Start adding dividend-paying stocks to begin building your passive income stream. Focus on companies with consistent dividend history.",
    });
  }

  return insights;
}

// Simple currency formatter for inline use
function formatCurrencySimple(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
