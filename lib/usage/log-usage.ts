import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * System user UUID for logging operations not tied to a specific user.
 * Set via SYSTEM_USER_ID environment variable.
 *
 * To query system logs: SELECT * FROM usage_log WHERE metadata->>'isSystemOperation' = 'true'
 */
function getSystemUserId(): string {
    const id = process.env.SYSTEM_USER_ID;
    if (!id) {
        throw new Error("SYSTEM_USER_ID environment variable is not set");
    }
    return id;
}

export type FeatureKey =
    | "buy_stock"
    | "sell_stock"
    | "time_series_fetch"
    | "stock_metadata_fetch"
    | "dividend_fetch"
    | "ai_query"
    | "portfolio_create"
    | "portfolio_set_primary"
    | "system_job"; // For scheduled/background jobs

export type UsageMetadata = Record<string, unknown>;

/**
 * Logs a feature usage event to the usage_log table.
 * Uses admin client to bypass RLS (insert policy requires service role).
 *
 * @param userId - The user's UUID
 * @param featureKey - The feature identifier
 * @param metadata - Optional JSON metadata about the usage
 */
export async function logUsage(
    userId: string,
    featureKey: FeatureKey,
    metadata: UsageMetadata = {}
): Promise<void> {
    try {
        const supabase = createAdminClient();

        const { error } = await supabase.from("usage_log").insert({
            user_id: userId,
            feature_key: featureKey,
            metadata,
        });

        if (error) {
            // Log error but don't throw - usage logging should not break main functionality
            console.error(`Failed to log usage for ${featureKey}:`, error.message);
        }
    } catch (error) {
        // Silently fail - usage logging is non-critical
        console.error("Usage logging error:", error);
    }
}

/**
 * Logs a feature usage event for system-level operations (not tied to a user).
 * Uses SYSTEM_USER_ID as the user identifier.
 *
 * @param featureKey - The feature identifier
 * @param metadata - Optional JSON metadata about the usage
 */
export async function logSystemUsage(
    featureKey: FeatureKey,
    metadata: UsageMetadata = {}
): Promise<void> {
    try {
        const supabase = createAdminClient();

        const { error } = await supabase.from("usage_log").insert({
            user_id: getSystemUserId(),
            feature_key: featureKey,
            metadata: {
                ...metadata,
                isSystemOperation: true,
            },
        });

        if (error) {
            console.error(`Failed to log system usage for ${featureKey}:`, error.message);
        }
    } catch (error) {
        console.error("System usage logging error:", error);
    }
}
