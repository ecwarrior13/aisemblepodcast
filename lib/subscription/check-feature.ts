import { getUserLimits } from "./get-user-tier";
import type { Feature, FeatureAccessResult, Tier } from "./types";

/**
 * Map features to their minimum required tier
 */
const FEATURE_TIERS: Record<Feature, Tier> = {
    ai_chat: "pro",
    export: "pro",
    drip_simulation: "pro",
    advanced_analytics: "premium",
};

/**
 * Human-readable feature names for error messages
 */
const FEATURE_NAMES: Record<Feature, string> = {
    ai_chat: "AI Chat Agents",
    export: "Data Export",
    drip_simulation: "DRIP Simulation",
    advanced_analytics: "Advanced Analytics",
};

/**
 * Check if a user can access a specific feature
 */
export async function checkFeatureAccess(
    userId: string,
    feature: Feature
): Promise<FeatureAccessResult> {
    const userLimits = await getUserLimits(userId);

    const hasAccess = userLimits.features[feature] === true;

    if (hasAccess) {
        return { allowed: true };
    }

    const requiredTier = FEATURE_TIERS[feature];
    const featureName = FEATURE_NAMES[feature];

    return {
        allowed: false,
        reason: `${featureName} requires a ${requiredTier} subscription`,
        requiredTier,
    };
}

/**
 * Check multiple features at once
 */
export async function checkFeaturesAccess(
    userId: string,
    features: Feature[]
): Promise<Record<Feature, FeatureAccessResult>> {
    const userLimits = await getUserLimits(userId);

    const results: Record<string, FeatureAccessResult> = {};

    for (const feature of features) {
        const hasAccess = userLimits.features[feature] === true;

        if (hasAccess) {
            results[feature] = { allowed: true };
        } else {
            const requiredTier = FEATURE_TIERS[feature];
            const featureName = FEATURE_NAMES[feature];

            results[feature] = {
                allowed: false,
                reason: `${featureName} requires a ${requiredTier} subscription`,
                requiredTier,
            };
        }
    }

    return results as Record<Feature, FeatureAccessResult>;
}

/**
 * Simple boolean check for feature access (for UI convenience)
 */
export async function canAccessFeature(
    userId: string,
    feature: Feature
): Promise<boolean> {
    const result = await checkFeatureAccess(userId, feature);
    return result.allowed;
}

/**
 * Get the required tier for a feature
 */
export function getRequiredTier(feature: Feature): Tier {
    return FEATURE_TIERS[feature];
}

/**
 * Get all features available for a tier
 */
export function getFeaturesForTier(tier: Tier): Feature[] {
    const tierOrder: Tier[] = ["free", "pro", "premium"];
    const tierIndex = tierOrder.indexOf(tier);

    const features: Feature[] = [];

    for (const [feature, requiredTier] of Object.entries(FEATURE_TIERS)) {
        const requiredIndex = tierOrder.indexOf(requiredTier);
        if (tierIndex >= requiredIndex) {
            features.push(feature as Feature);
        }
    }

    return features;
}
