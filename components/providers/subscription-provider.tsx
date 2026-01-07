"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import {
  getSubscriptionData,
  type SubscriptionData,
} from "@/app/actions/subscription-actions";
import type { Feature, LimitType, Tier } from "@/lib/subscription/types";

type SubscriptionContextType = {
  // Data
  tier: Tier;
  isLoading: boolean;
  error: string | null;

  // Limits
  limits: {
    maxPortfolios: number;
    maxHoldings: number;
    maxAiQueries: number;
  };

  // Current usage
  usage: {
    currentPortfolios: number;
    currentHoldings: number;
    aiQueriesUsed: number;
  };

  // Features
  features: Record<Feature, boolean>;

  // Helper methods
  canAccessFeature: (feature: Feature) => boolean;
  canCreate: (type: "portfolio" | "holding") => boolean;
  getRemainingLimit: (type: LimitType) => number;
  getRequiredTierFor: (feature: Feature) => Tier;

  // Refresh data
  refresh: () => Promise<void>;
};

const SubscriptionContext = createContext<SubscriptionContextType | null>(null);

const DEFAULT_LIMITS = {
  maxPortfolios: 1,
  maxHoldings: 5,
  maxAiQueries: 3,
};

const DEFAULT_USAGE = {
  currentPortfolios: 0,
  currentHoldings: 0,
  aiQueriesUsed: 0,
};

const DEFAULT_FEATURES: Record<Feature, boolean> = {
  ai_chat: false,
  export: false,
  advanced_analytics: false,
  drip_simulation: false,
};

const FEATURE_TIERS: Record<Feature, Tier> = {
  ai_chat: "pro",
  export: "pro",
  drip_simulation: "pro",
  advanced_analytics: "premium",
};

type SubscriptionProviderProps = {
  children: ReactNode;
  initialData?: SubscriptionData;
};

export function SubscriptionProvider({
  children,
  initialData,
}: SubscriptionProviderProps) {
  const [data, setData] = useState<SubscriptionData | null>(
    initialData ?? null
  );
  const [isLoading, setIsLoading] = useState(!initialData);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const result = await getSubscriptionData();

    if (result.success && result.data) {
      setData(result.data);
    } else {
      setError(result.error || "Failed to load subscription");
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!initialData) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Intentional: fetch on mount when no SSR data
      void fetchData();
    }
  }, [initialData, fetchData]);

  const canAccessFeature = useCallback(
    (feature: Feature): boolean => {
      if (!data) return false;
      return data.features[feature] === true;
    },
    [data]
  );

  const canCreate = useCallback(
    (type: "portfolio" | "holding"): boolean => {
      if (!data) return false;

      if (type === "portfolio") {
        return data.usage.currentPortfolios < data.limits.maxPortfolios;
      } else {
        return data.usage.currentHoldings < data.limits.maxHoldings;
      }
    },
    [data]
  );

  const getRemainingLimit = useCallback(
    (type: LimitType): number => {
      if (!data) return 0;

      switch (type) {
        case "portfolios":
          return Math.max(
            0,
            data.limits.maxPortfolios - data.usage.currentPortfolios
          );
        case "holdings":
          return Math.max(
            0,
            data.limits.maxHoldings - data.usage.currentHoldings
          );
        case "ai_queries":
          return Math.max(
            0,
            data.limits.maxAiQueries - data.usage.aiQueriesUsed
          );
        default:
          return 0;
      }
    },
    [data]
  );

  const getRequiredTierFor = useCallback((feature: Feature): Tier => {
    return FEATURE_TIERS[feature];
  }, []);

  const value: SubscriptionContextType = {
    tier: data?.tier ?? "free",
    isLoading,
    error,
    limits: data?.limits ?? DEFAULT_LIMITS,
    usage: data?.usage ?? DEFAULT_USAGE,
    features: data?.features ?? DEFAULT_FEATURES,
    canAccessFeature,
    canCreate,
    getRemainingLimit,
    getRequiredTierFor,
    refresh: fetchData,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription(): SubscriptionContextType {
  const context = useContext(SubscriptionContext);

  if (!context) {
    throw new Error(
      "useSubscription must be used within a SubscriptionProvider"
    );
  }

  return context;
}
