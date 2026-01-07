"use client";

import type React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Bot, Sparkles, Send, Lock, TrendingUp, Lightbulb } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

interface AIAssistantSplitProps {
  tier: string;
  queriesUsed: number;
  maxQueries: number;
  portfolios: Array<{ id: string; name: string }>;
}

export function AIAssistantSplit({
  tier,
  queriesUsed,
  maxQueries,
  portfolios,
}: AIAssistantSplitProps) {
  const [question, setQuestion] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<"aiden" | "lexa" | "both">(
    "both"
  );
  const [selectedPortfolio, setSelectedPortfolio] = useState<string>("all");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [response, setResponse] = useState<string>("");

  const queriesRemaining = maxQueries - queriesUsed;
  const canAsk = queriesRemaining > 0 || tier === "pro" || tier === "premium";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAsk || !question.trim()) return;

    setIsSubmitting(true);
    console.log("AI Query:", {
      question,
      selectedAgent,
      selectedPortfolio,
      tier,
    });

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const mockResponse = `Based on your question about "${question}", here's what ${
      selectedAgent === "both"
        ? "Aiden and Lexa"
        : selectedAgent === "aiden"
        ? "Aiden"
        : "Lexa"
    } ${selectedAgent === "both" ? "think" : "thinks"}:\n\n${
      selectedAgent === "aiden" || selectedAgent === "both"
        ? "📊 Aiden (Analytical): Looking at the data, I recommend focusing on companies with consistent dividend growth over the past 5-10 years. Consider the payout ratio - ideally below 60% for sustainability.\n\n"
        : ""
    }${
      selectedAgent === "lexa" || selectedAgent === "both"
        ? "💡 Lexa (Strategic): From a strategic perspective, diversification across sectors is key. I'd suggest balancing high-yield REITs with dividend aristocrats for both income and growth potential."
        : ""
    }`;

    setResponse(mockResponse);
    setIsSubmitting(false);
    setQuestion("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <Card className="lg:col-span-2 border-2 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Query Settings</CardTitle>
            {tier === "free" && (
              <Badge variant="outline">
                {queriesRemaining} / {maxQueries}
              </Badge>
            )}
            {tier !== "free" && (
              <Badge variant="default" className="bg-primary">
                Unlimited
              </Badge>
            )}
          </div>
          <CardDescription>Configure your AI query</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Portfolio Selection */}
            <div className="space-y-2">
              <Label htmlFor="portfolio">Portfolio Context</Label>
              <Select
                value={selectedPortfolio}
                onValueChange={setSelectedPortfolio}
              >
                <SelectTrigger id="portfolio">
                  <SelectValue placeholder="Select portfolio" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Portfolios</SelectItem>
                  {portfolios.map((portfolio) => (
                    <SelectItem key={portfolio.id} value={portfolio.id}>
                      {portfolio.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Agent Selection */}
            <div className="space-y-2">
              <Label>AI Advisor</Label>
              <RadioGroup
                value={selectedAgent}
                onValueChange={(value: "aiden" | "lexa" | "both") =>
                  setSelectedAgent(value)
                }
              >
                <div className="flex items-center space-x-2 p-2 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="aiden" id="aiden" />
                  <Label
                    htmlFor="aiden"
                    className="flex-1 cursor-pointer flex items-center gap-2"
                  >
                    <Bot className="h-4 w-4 text-cyan-600" />
                    <div className="text-sm">
                      <div className="font-medium">Aiden</div>
                      <div className="text-xs text-muted-foreground">
                        Analytical
                      </div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-2 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="lexa" id="lexa" />
                  <Label
                    htmlFor="lexa"
                    className="flex-1 cursor-pointer flex items-center gap-2"
                  >
                    <Bot className="h-4 w-4 text-orange-600" />
                    <div className="text-sm">
                      <div className="font-medium">Lexa</div>
                      <div className="text-xs text-muted-foreground">
                        Strategic
                      </div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-2 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="both" id="both" />
                  <Label
                    htmlFor="both"
                    className="flex-1 cursor-pointer flex items-center gap-2"
                  >
                    <Sparkles className="h-4 w-4 text-primary" />
                    <div className="text-sm">
                      <div className="font-medium">Both</div>
                      <div className="text-xs text-muted-foreground">
                        Complete view
                      </div>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Question Input */}
            <div className="space-y-2">
              <Label htmlFor="question">Your Question</Label>
              <Textarea
                id="question"
                placeholder="e.g., Should I focus on dividend growth or high yield?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={5}
                disabled={!canAsk || isSubmitting}
                className="resize-none"
              />
            </div>

            {/* Submit Button or Lock */}
            {canAsk ? (
              <Button
                type="submit"
                disabled={!question.trim() || isSubmitting}
                className="w-full"
              >
                <Send className="mr-2 h-4 w-4" />
                {isSubmitting ? "Asking..." : "Ask Question"}
              </Button>
            ) : (
              <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-muted/50 text-sm text-muted-foreground">
                <Lock className="h-4 w-4" />
                <span>Monthly limit reached</span>
              </div>
            )}

            {/* Example Questions */}
            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Try asking:
              </p>
              <div className="flex flex-col gap-1">
                {[
                  "Best dividend stocks?",
                  "Is my portfolio diversified?",
                  "REITs vs stocks?",
                ].map((example) => (
                  <Button
                    key={example}
                    variant="ghost"
                    size="sm"
                    onClick={() => canAsk && setQuestion(example)}
                    disabled={!canAsk}
                    className="text-xs justify-start h-auto py-1 px-2"
                  >
                    {example}
                  </Button>
                ))}
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="lg:col-span-3 space-y-4">
        {/* Response Card */}
        <Card className="min-h-100 flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Response
            </CardTitle>
            <CardDescription>
              Get personalized dividend advice from your AI team
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {response ? (
              <div className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="whitespace-pre-line text-sm">{response}</p>
                </div>
                <div className="flex gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setResponse("")}
                  >
                    Clear
                  </Button>
                  <Button variant="outline" size="sm">
                    Save Response
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="space-y-4 max-w-md">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto">
                    {selectedAgent === "aiden" && (
                      <Bot className="h-8 w-8 text-cyan-600" />
                    )}
                    {selectedAgent === "lexa" && (
                      <Bot className="h-8 w-8 text-orange-600" />
                    )}
                    {selectedAgent === "both" && (
                      <Sparkles className="h-8 w-8 text-primary" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      {selectedAgent === "aiden" && "Aiden is ready to analyze"}
                      {selectedAgent === "lexa" && "Lexa is ready to advise"}
                      {selectedAgent === "both" && "Your AI team is ready"}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedAgent === "aiden" &&
                        "Get data-driven insights on dividend metrics and financial health"}
                      {selectedAgent === "lexa" &&
                        "Receive strategic guidance on portfolio growth and diversification"}
                      {selectedAgent === "both" &&
                        "Get comprehensive insights from both analytical and strategic perspectives"}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {!canAsk && (
          <Card className="border-primary/50 bg-linear-to-r from-primary/5 to-accent/5">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 shrink-0">
                  <Lock className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="font-semibold text-lg">
                    Monthly Query Limit Reached
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Upgrade to Pro for unlimited AI queries and unlock advanced
                    portfolio features
                  </p>
                </div>
                <Button asChild size="lg" className="shrink-0">
                  <Link href="/pricing">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Upgrade Plan
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {tier === "free" && canAsk && (
          <Card className="border-primary/30 bg-muted/30">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Lightbulb className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div className="flex-1 space-y-1">
                  <h4 className="font-semibold text-sm">
                    Get More from Your AI Team
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Upgrade to Pro for unlimited queries, portfolio health
                    scores, and priority AI responses
                  </p>
                  <Button
                    asChild
                    variant="link"
                    className="h-auto p-0 text-primary"
                  >
                    <Link href="/pricing">View pricing plans →</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
