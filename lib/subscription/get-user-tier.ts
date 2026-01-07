import { createClient } from "@/lib/supabase/server";
import type { Tier, UserLimits, Feature } from "./types";

/**
 * Default limits for free tier (fallback if database query fails)
 */
const DEFAULT_FREE_LIMITS: UserLimits = {
    tier: "free",
    limits: {
        maxPortfolios: 1,
        maxHoldings: 5,
        maxAiQueries: 3,
    },
    usage: {
        currentPortfolios: 0,
        currentHoldings: 0,
        aiQueriesUsed: 0,
    },
    features: {
        ai_chat: false,
        export: false,
        advanced_analytics: false,
        drip_simulation: false,
    },
};

/**
 * Get user's tier, limits, and current usage
 */
export async function getUserLimits(userId: string): Promise<UserLimits> {
    try {
        const supabase = await createClient();

        // Use the database function we created
        const { data, error } = await supabase.rpc("get_user_limits", {
            p_user_id: userId,
        });

        if (error || !data || data.length === 0) {
            console.error("Error fetching user limits:", error);
            return DEFAULT_FREE_LIMITS;
        }

        const row = data[0];

        return {
            tier: row.tier as Tier,
            limits: {
                maxPortfolios: row.max_portfolios,
                maxHoldings: row.max_holdings,
                maxAiQueries: row.agent_queries_monthly,
            },
            usage: {
                currentPortfolios: Number(row.current_portfolios),
                currentHoldings: Number(row.current_holdings),
                aiQueriesUsed: row.ai_queries_used,
            },
            features: row.features as Record<Feature, boolean>,
        };
    } catch (error) {
        console.error("Error in getUserLimits:", error);
        return DEFAULT_FREE_LIMITS;
    }
}

/**
 * Get just the user's tier (lightweight query)
 */
export async function getUserTier(userId: string): Promise<Tier> {
    try {
        const supabase = await createClient();

        const { data, error } = await supabase
            .from("profiles")
            .select("tier")
            .eq("id", userId)
            .single();

        if (error || !data) {
            console.error("Error fetching user tier:", error);
            return "free";
        }

        return data.tier as Tier;
    } catch (error) {
        console.error("Error in getUserTier:", error);
        return "free";
    }
}

/**
 * Check if user has an active subscription
 */
export async function hasActiveSubscription(userId: string): Promise<boolean> {
    try {
        const supabase = await createClient();

        const { data, error } = await supabase
            .from("subscriptions")
            .select("id, status")
            .eq("user_id", userId)
            .in("status", ["active", "trialing"])
            .limit(1)
            .single();

        if (error || !data) {
            return false;
        }

        return true;
    } catch (error) {
        console.error("Error checking subscription:", error);
        return false;
    }
}
