/**
 * Subscription tier types and feature definitions
 */

export type Tier = "free" | "pro" | "premium";

export type SubscriptionStatus =
    | "active"
    | "canceled"
    | "past_due"
    | "trialing"
    | "incomplete"
    | "paused";

/**
 * Features that can be enabled/disabled per tier
 */
export type Feature =
    | "ai_chat"
    | "export"
    | "advanced_analytics"
    | "drip_simulation";

/**
 * Limits that are enforced per tier
 */
export type LimitType = "portfolios" | "holdings" | "ai_queries";

/**
 * Tier feature configuration from database
 */
export type TierFeatures = {
    tier: Tier;
    max_portfolios: number;
    max_holdings: number;
    agent_queries_monthly: number;
    features: Record<Feature, boolean>;
};

/**
 * User's current usage and limits
 */
export type UserLimits = {
    tier: Tier;
    limits: {
        maxPortfolios: number;
        maxHoldings: number;
        maxAiQueries: number;
    };
    usage: {
        currentPortfolios: number;
        currentHoldings: number;
        aiQueriesUsed: number;
    };
    features: Record<Feature, boolean>;
};

/**
 * Result of a feature access check
 */
export type FeatureAccessResult = {
    allowed: boolean;
    reason?: string;
    requiredTier?: Tier;
};

/**
 * Result of a limit check
 */
export type LimitCheckResult = {
    allowed: boolean;
    current: number;
    limit: number;
    remaining: number;
    reason?: string;
    requiredTier?: Tier;
};

/**
 * Upgrade prompt information
 */
export type UpgradePrompt = {
    feature: Feature | LimitType;
    currentTier: Tier;
    requiredTier: Tier;
    message: string;
};
