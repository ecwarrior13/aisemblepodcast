import { getUserLimits } from "./get-user-tier";
import type { LimitCheckResult, LimitType, Tier } from "./types";

/**
 * Tier upgrade path
 */
const TIER_UPGRADE: Record<Tier, Tier | null> = {
    free: "pro",
    pro: "premium",
    premium: null,
};

/**
 * Human-readable limit names
 */
const LIMIT_NAMES: Record<LimitType, string> = {
    portfolios: "portfolios",
    holdings: "holdings per portfolio",
    ai_queries: "AI queries this month",
};

/**
 * Check if user can create another portfolio
 */
export async function checkPortfolioLimit(
    userId: string
): Promise<LimitCheckResult> {
    const userLimits = await getUserLimits(userId);

    const current = userLimits.usage.currentPortfolios;
    const limit = userLimits.limits.maxPortfolios;
    const remaining = Math.max(0, limit - current);

    if (current < limit) {
        return {
            allowed: true,
            current,
            limit,
            remaining,
        };
    }

    const nextTier = TIER_UPGRADE[userLimits.tier];

    return {
        allowed: false,
        current,
        limit,
        remaining: 0,
        reason: `You've reached your limit of ${limit} ${LIMIT_NAMES.portfolios}`,
        requiredTier: nextTier || undefined,
    };
}

/**
 * Check if user can add another holding to any portfolio
 */
export async function checkHoldingsLimit(
    userId: string
): Promise<LimitCheckResult> {
    const userLimits = await getUserLimits(userId);

    const current = userLimits.usage.currentHoldings;
    const limit = userLimits.limits.maxHoldings;
    const remaining = Math.max(0, limit - current);

    if (current < limit) {
        return {
            allowed: true,
            current,
            limit,
            remaining,
        };
    }

    const nextTier = TIER_UPGRADE[userLimits.tier];

    return {
        allowed: false,
        current,
        limit,
        remaining: 0,
        reason: `You've reached your limit of ${limit} total holdings`,
        requiredTier: nextTier || undefined,
    };
}

/**
 * Check if user can make another AI query
 */
export async function checkAiQueryLimit(
    userId: string
): Promise<LimitCheckResult> {
    const userLimits = await getUserLimits(userId);

    const current = userLimits.usage.aiQueriesUsed;
    const limit = userLimits.limits.maxAiQueries;
    const remaining = Math.max(0, limit - current);

    if (current < limit) {
        return {
            allowed: true,
            current,
            limit,
            remaining,
        };
    }

    const nextTier = TIER_UPGRADE[userLimits.tier];

    return {
        allowed: false,
        current,
        limit,
        remaining: 0,
        reason: `You've used all ${limit} ${LIMIT_NAMES.ai_queries}`,
        requiredTier: nextTier || undefined,
    };
}

/**
 * Check a specific limit type
 */
export async function checkLimit(
    userId: string,
    limitType: LimitType
): Promise<LimitCheckResult> {
    switch (limitType) {
        case "portfolios":
            return checkPortfolioLimit(userId);
        case "holdings":
            return checkHoldingsLimit(userId);
        case "ai_queries":
            return checkAiQueryLimit(userId);
        default:
            return {
                allowed: false,
                current: 0,
                limit: 0,
                remaining: 0,
                reason: "Unknown limit type",
            };
    }
}

/**
 * Get all limits for a user (for UI display)
 */
export async function getAllLimits(userId: string): Promise<{
    portfolios: LimitCheckResult;
    holdings: LimitCheckResult;
    aiQueries: LimitCheckResult;
}> {
    const userLimits = await getUserLimits(userId);

    return {
        portfolios: {
            allowed: userLimits.usage.currentPortfolios < userLimits.limits.maxPortfolios,
            current: userLimits.usage.currentPortfolios,
            limit: userLimits.limits.maxPortfolios,
            remaining: Math.max(0, userLimits.limits.maxPortfolios - userLimits.usage.currentPortfolios),
        },
        holdings: {
            allowed: userLimits.usage.currentHoldings < userLimits.limits.maxHoldings,
            current: userLimits.usage.currentHoldings,
            limit: userLimits.limits.maxHoldings,
            remaining: Math.max(0, userLimits.limits.maxHoldings - userLimits.usage.currentHoldings),
        },
        aiQueries: {
            allowed: userLimits.usage.aiQueriesUsed < userLimits.limits.maxAiQueries,
            current: userLimits.usage.aiQueriesUsed,
            limit: userLimits.limits.maxAiQueries,
            remaining: Math.max(0, userLimits.limits.maxAiQueries - userLimits.usage.aiQueriesUsed),
        },
    };
}

/**
 * Simple boolean check for limits (for UI convenience)
 */
export async function canCreate(
    userId: string,
    type: "portfolio" | "holding"
): Promise<boolean> {
    if (type === "portfolio") {
        const result = await checkPortfolioLimit(userId);
        return result.allowed;
    } else {
        const result = await checkHoldingsLimit(userId);
        return result.allowed;
    }
}
