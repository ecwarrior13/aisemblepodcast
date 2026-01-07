"use server";

import { revalidatePath } from "next/cache";
import { requireAuth, AuthError } from "@/lib/auth/require-auth";
//import { fetchAndStoreStockMetadata } from "@/lib/services/stock/stock-metadata-service";
//import { fetchAndStoreDividends } from "@/lib/services/stock/dividend-service";
//import { recalculatePortfolioTotals } from "@/lib/services/portfolio/portfolio-calculator";
//import { upsertHolding, updateHoldingCurrentValue } from "@/lib/services/portfolio/holding-service";
//import { recordBuyTransaction } from "@/lib/services/transaction/transaction-service";
import { checkPortfolioLimit, checkHoldingsLimit } from "@/lib/subscription";
import { logUsage } from "@/lib/usage";

// ============================================
// Types
// ============================================

export type ActionResult = {
    success: boolean;
    error?: string;
    message?: string;
    data?: Record<string, unknown>;
};

export type CreatePortfolioInput = {
    name: string;
    description?: string;
    goalText?: string;
    monthlyIncomeGoal?: number;
    startingCash?: number;
    isPrimary?: boolean;
};

export type BuyStockInput = {
    portfolioId: string;
    ticker: string;
    shares: number;
    pricePerShare: number;
    dripEnabled: boolean;
    notes?: string;
    purchaseDate?: string;
    existingHoldingId?: string;
    existingShares?: number;
    existingCostBasis?: number;
    existingNotes?: string;
    currentHoldingsCount?: number;
};

// ============================================
// Helper: Delay between API calls
// ============================================

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ============================================
// Create Portfolio
// ============================================

export async function createPortfolio(input: CreatePortfolioInput): Promise<ActionResult> {
    try {
        const { supabase, user } = await requireAuth();

        // Check portfolio limit
        const limitCheck = await checkPortfolioLimit(user.id);
        if (!limitCheck.allowed) {
            return {
                success: false,
                error: limitCheck.reason,
                data: { limitReached: true, requiredTier: limitCheck.requiredTier },
            };
        }

        // Server-side validation
        if (!input.name || input.name.trim() === "") {
            return { success: false, error: "Portfolio name is required" };
        }

        if (input.name.trim().length > 100) {
            return { success: false, error: "Portfolio name must be less than 100 characters" };
        }

        // If setting as primary, unset other primary portfolios first
        if (input.isPrimary) {
            await supabase
                .from("podcast_portfolios")
                .update({ is_primary: false })
                .eq("user_id", user.id)
                .eq("is_primary", true);
        }

        const startingAmount = input.startingCash ? Number(input.startingCash) : 0;

        const { data, error } = await supabase
            .from("podcast_portfolios")
            .insert({
                user_id: user.id,
                name: input.name.trim(),
                description: input.description?.trim() || null,
                goal_text: input.goalText || null,
                monthly_income_goal: input.monthlyIncomeGoal || null,
                total_cost_basis: startingAmount,
                total_value: startingAmount,
                annual_dividend_income: 0,
                holdings_count: 0,
                is_primary: input.isPrimary ?? false,
                is_public: false,
            })
            .select("id")
            .single();

        if (error) {
            console.error("Error creating portfolio:", error);
            return { success: false, error: "Failed to create portfolio" };
        }

        revalidatePath("/dashboard");

        return {
            success: true,
            message: "Portfolio created successfully!",
            data: { portfolioId: data.id },
        };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Error in createPortfolio action:", error);
        return { success: false, error: "An unexpected error occurred" };
    }
}

// ============================================
// Buy Stock
// ============================================
/*
export async function buyStock(input: BuyStockInput): Promise<ActionResult> {
    try {
        const { supabase, user } = await requireAuth();

        // Verify user owns this portfolio
        const { data: portfolio, error: portfolioError } = await supabase
            .from("podcast_portfolios")
            .select("id, user_id")
            .eq("id", input.portfolioId)
            .single();

        if (portfolioError || !portfolio) {
            return { success: false, error: "Portfolio not found" };
        }

        if (portfolio.user_id !== user.id) {
            return { success: false, error: "You don't have permission to modify this portfolio" };
        }

        // Validate input
        if (!input.ticker || input.ticker.trim() === "") {
            return { success: false, error: "Stock ticker is required" };
        }

        if (input.shares <= 0) {
            return { success: false, error: "Number of shares must be greater than 0" };
        }

        if (input.pricePerShare <= 0) {
            return { success: false, error: "Price per share must be greater than 0" };
        }

        const symbol = input.ticker.toUpperCase().trim();
        const totalCost = input.shares * input.pricePerShare;

        // Check holdings limit (only for new holdings, not adding to existing)
        if (!input.existingHoldingId) {
            const limitCheck = await checkHoldingsLimit(user.id);
            if (!limitCheck.allowed) {
                return {
                    success: false,
                    error: limitCheck.reason,
                    data: { limitReached: true, requiredTier: limitCheck.requiredTier },
                };
            }
        }

        // 1. Upsert holding
        const holdingResult = await upsertHolding(supabase, {
            portfolioId: input.portfolioId,
            symbol,
            shares: input.shares,
            pricePerShare: input.pricePerShare,
            dripEnabled: input.dripEnabled,
            notes: input.notes,
            purchaseDate: input.purchaseDate,
            existingHoldingId: input.existingHoldingId,
            existingShares: input.existingShares,
            existingCostBasis: input.existingCostBasis,
            existingNotes: input.existingNotes,
        });

        if (!holdingResult.success) {
            return { success: false, error: holdingResult.error };
        }

        // 2. Record transaction (don't fail if this errors)
        await recordBuyTransaction(supabase, {
            userId: user.id,
            portfolioId: input.portfolioId,
            symbol,
            shares: input.shares,
            pricePerShare: input.pricePerShare,
            transactionDate: input.purchaseDate,
            notes: input.notes,
        });

        // 3. Fetch stock metadata
        await fetchAndStoreStockMetadata(symbol, { mode: "live", userId: user.id });

        // 4. Wait between Alpha Vantage API calls
        await delay(2000);

        // 5. Fetch and store dividend history
        await fetchAndStoreDividends(symbol, { mode: "live" });

        // 6. Wait between Alpha Vantage API calls
        await delay(2000);

        // 7. Update holding with current market value and dividend income
        await updateHoldingCurrentValue(supabase, {
            portfolioId: input.portfolioId,
            symbol,
            holdingId: input.existingHoldingId,
            totalShares: holdingResult.totalShares,
            totalCostBasis: holdingResult.totalCostBasis,
            userId: user.id,
        });

        // 8. Recalculate portfolio totals
        await recalculatePortfolioTotals(supabase, input.portfolioId);

        // 9. Log usage
        logUsage(user.id, "buy_stock", {
            portfolioId: input.portfolioId,
            symbol,
            shares: input.shares,
            pricePerShare: input.pricePerShare,
            totalCost,
            isAddToExisting: holdingResult.isUpdate,
        });

        // 10. Revalidate pages
        revalidatePath(`/dashboard/portfolio/${input.portfolioId}`);
        revalidatePath("/dashboard");

        const message = holdingResult.isUpdate
            ? `Added ${input.shares} shares to ${symbol}`
            : `Purchased ${input.shares} shares of ${symbol}`;

        return { success: true, message };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Error in buyStock action:", error);
        return { success: false, error: "An unexpected error occurred" };
    }
}
*/
// ============================================
// Set Primary Portfolio
// ============================================

export async function setPrimaryPortfolio(portfolioId: string): Promise<ActionResult> {
    try {
        const { supabase, user } = await requireAuth();

        // Verify user owns this portfolio
        const { data: portfolio, error: portfolioError } = await supabase
            .from("podcast_portfolios")
            .select("id, user_id, name")
            .eq("id", portfolioId)
            .single();

        if (portfolioError || !portfolio) {
            return { success: false, error: "Portfolio not found" };
        }

        if (portfolio.user_id !== user.id) {
            return { success: false, error: "You don't have permission to modify this portfolio" };
        }

        // Unset any existing primary portfolio
        await supabase
            .from("podcast_portfolios")
            .update({ is_primary: false })
            .eq("user_id", user.id)
            .eq("is_primary", true);

        // Set this portfolio as primary
        const { error } = await supabase
            .from("podcast_portfolios")
            .update({ is_primary: true })
            .eq("id", portfolioId);

        if (error) {
            console.error("Error setting primary portfolio:", error);
            return { success: false, error: "Failed to set primary portfolio" };
        }
        // Log usage
        logUsage(user.id, "portfolio_set_primary", {
            portfolioId,
            portfolioName: portfolio.name,
        });

        revalidatePath("/dashboard");
        revalidatePath("/dashboard/portfolio");

        return {
            success: true,
            message: `${portfolio.name} is now your primary portfolio`,
        };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Error in setPrimaryPortfolio action:", error);
        return { success: false, error: "An unexpected error occurred" };
    }
}
