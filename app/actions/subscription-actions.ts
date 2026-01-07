"use server";

import { requireAuth, AuthError } from "@/lib/auth/require-auth";
import {
    getUserLimits,
    type UserLimits,
    type Feature,
} from "@/lib/subscription";

export type SubscriptionData = UserLimits & {
    userId: string;
};

/**
 * Fetch the current user's subscription data for client-side use
 */
export async function getSubscriptionData(): Promise<{
    success: boolean;
    data?: SubscriptionData;
    error?: string;
}> {
    try {
        const { user } = await requireAuth();
        const limits = await getUserLimits(user.id);

        return {
            success: true,
            data: {
                userId: user.id,
                ...limits,
            },
        };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Error fetching subscription data:", error);
        return { success: false, error: "Failed to load subscription data" };
    }
}

/**
 * Check if a specific feature is available for the current user
 */
export async function checkFeature(feature: Feature): Promise<{
    allowed: boolean;
    reason?: string;
}> {
    try {
        const { user } = await requireAuth();
        const limits = await getUserLimits(user.id);

        const allowed = limits.features[feature] === true;

        if (allowed) {
            return { allowed: true };
        }

        const featureNames: Record<Feature, string> = {
            ai_chat: "AI Chat Agents",
            export: "Data Export",
            drip_simulation: "DRIP Simulation",
            advanced_analytics: "Advanced Analytics",
        };

        return {
            allowed: false,
            reason: `${featureNames[feature]} requires an upgraded subscription`,
        };
    } catch (error) {
        console.error("Error checking feature:", error);
        return { allowed: false, reason: "Unable to verify access" };
    }
}
