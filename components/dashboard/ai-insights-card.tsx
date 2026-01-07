import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { AIInsight } from "./types";

type AIInsightsCardProps = {
  insights: AIInsight[];
};

export function AIInsightsCard({ insights }: AIInsightsCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3 sm:pb-6">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
          AI Insights for Your Portfolio
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm">
          Personalized advice from Aiden & Lexa
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 sm:space-y-3">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={cn(
              "p-3 sm:p-4 rounded-lg border-l-4",
              insight.color === "cyan"
                ? "border-cyan-500 bg-cyan-500/5"
                : "border-orange-500 bg-orange-500/5"
            )}
          >
            <div className="flex items-start gap-2 sm:gap-3">
              <div
                className={cn(
                  "flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full text-xs font-bold shrink-0",
                  insight.color === "cyan"
                    ? "bg-cyan-500/20 text-cyan-700"
                    : "bg-orange-500/20 text-orange-700"
                )}
              >
                {insight.author === "Aiden" ? "A" : "L"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium mb-1">
                  {insight.author}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {insight.text}
                </p>
              </div>
            </div>
          </div>
        ))}
        <Button
          variant="outline"
          className="w-full mt-3 sm:mt-4 bg-transparent"
          asChild
        >
          <Link href="/dashboard/ai-insights">
            Ask Aiden & Lexa a Question
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
