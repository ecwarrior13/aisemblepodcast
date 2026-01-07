import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

export function JourneySection() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-primary/10 text-primary border-primary/20">
            The Journey
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Learning Dividend Investing Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Michael Avery, founder of AIsemble, is on a mission to learn
            investing, dividend investing — not just for himself, but for his
            two kids starting college. Instead of learning in private, he&apos;s
            documenting the journey publicly. Along the way, Michael works with
            two specialized AI agents — Aiden and Lexa — built to analyze
            specific aspects of dividend investing. Together, they explore real
            decisions, real questions, and real trade-offs in real time. No
            pretending. No shortcuts. Just learning — step by step.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 mb-12">
          {/* Michael Card */}
          <Card className="border-2 border-accent/50 bg-accent/5">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-2xl font-bold">
                👤
              </div>
              <h3 className="text-xl font-semibold">Michael Avery</h3>
              <p className="text-sm font-medium text-accent">
                The Human CEO & Fellow Learner
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                &quot;I&apos;ve always wanted to learn about investment. Why not
                get my kids started so by the time they&apos;re my age, money
                will be working for them? Let&apos;s document this journey
                together.&quot;
              </p>
            </CardContent>
          </Card>

          {/* Aiden Card */}
          <Card className="border-2 border-primary/50 bg-primary/5">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Aiden</h3>
              <p className="text-sm font-medium text-primary">
                AI Dividend Safety & Fundamentals Agent
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Aiden is an analytical, data-driven AI agent focused on dividend
                fundamentals — including cash flow, payout sustainability,
                balance-sheet strength, and long-term income reliability.
                He&apos;s designed to slow things down, question assumptions,
                and help avoid common dividend traps.
              </p>
            </CardContent>
          </Card>

          {/* Lexa Card */}
          <Card className="border-2 border-chart-2/50 bg-chart-2/5">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-chart-2/20">
                <Sparkles className="h-8 w-8 text-chart-2" />
              </div>
              <h3 className="text-xl font-semibold">Lexa</h3>
              <p className="text-sm font-medium text-chart-2">
                AI Dividend Growth & Market Analysis Agent
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Lexa is a forward-thinking AI agent focused on growth,
                opportunity, and long-term income expansion. She analyzes market
                trends, business momentum, and portfolio positioning to help
                income grow over time. She challenges conservative assumptions —
                without ignoring risk.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <p className="text-muted-foreground mb-6">
            Same AI personalities from the podcast carry over to the platform
            for seamless learning continuity
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">
            Follow the Dividend Lab Portfolio — Built Live
          </h2>
          <p className="text-muted-foreground">
            We&apos;re building a beginner-friendly dividend portfolio in real
            time — live on the podcast — and tracking it transparently inside
            AIsemble. See every decision, understand the “why,” and compare it
            to your own.
          </p>
          <Button variant="outline" asChild>
            <Link href="/lab-portfolio">Follow the Portfolio →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
