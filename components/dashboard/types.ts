export type Portfolio = {
    id: string;
    user_id: string;
    name: string;
    description?: string | null;
    goal_text?: string | null;
    monthly_income_goal?: number | null;
    total_cost_basis: number;
    total_value: number;
    annual_dividend_income: number;
    holdings_count: number;
    is_primary: boolean;
    is_public: boolean;
    created_at?: string;
    updated_at?: string;
};

export type Holding = {
    id: string;
    portfolio_id: string;
    symbol: string;
    shares: number;
    cost_basis: number;
    avg_cost_per_share: number;
    drip_enabled: boolean;
    drip_shares_accumulated: number;
    current_value: number | null;
    unrealized_gain_loss: number | null;
    unrealized_gain_loss_pct: number | null;
    annual_dividend_income: number | null;
    yield_on_cost: number | null;
    notes: string | null;
    first_purchased_at: string | null;
    updated_at: string | null;
};

export type TopPerformer = {
    symbol: string;
    name: string;
    gain: number;
    gainPercent: number;
    value: number;
    isPositive: boolean;
};

export type UserProfile = {
    id: string;
    full_name?: string | null;
    tier: "free" | "pro" | "premium";
    following_lab_portfolio?: boolean;
};

export type AIInsight = {
    author: "Aiden" | "Lexa";
    color: "cyan" | "orange";
    text: string;
};

export type LabUpdate = {
    episode: string;
    title: string;
    date: string;
    change: string;
    description: string;
};

export function formatCurrency(value: number, decimals = 0): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(value);
}

export function calculateGainLoss(currentValue: number, costBasis: number) {
    const gain = currentValue - costBasis;
    const gainPercent = costBasis > 0 ? (gain / costBasis) * 100 : 0;
    return {
        gain,
        gainPercent,
        isPositive: gain >= 0,
    };
}

export function getTopPerformers(holdings: Holding[], limit = 3): TopPerformer[] {
    return holdings
        .map((holding) => {
            const value = holding.shares * holding.avg_cost_per_share;
            const { gain, gainPercent, isPositive } = calculateGainLoss(
                holding.current_value ?? value,
                holding.cost_basis
            );
            return {
                symbol: holding.symbol,
                name: holding.notes || holding.symbol,
                gain,
                gainPercent,
                value: holding.current_value ?? value,
                isPositive,
            };
        })
        .sort((a, b) => b.gainPercent - a.gainPercent)
        .slice(0, limit);
}
