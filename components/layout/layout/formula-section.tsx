import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export function FormulaSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-primary/10 text-primary border-primary/20">
            The Formula
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            From Listener to Portfolio Builder in 4 Steps
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple path that turns podcast lessons into a repeatable investing
            process—without drowning in data.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-linear-to-b from-primary via-accent to-chart-2 hidden lg:block" />

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="relative flex flex-col lg:flex-row gap-6 items-start">
              <div className="shrink-0 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground z-10">
                1
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-2xl font-semibold">
                  Listen to the Free Podcast
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-2xl">
                  Join Michael, Aiden, and Lexa as they break down dividend
                  investing concepts, walk through real examples, and explain
                  trade-offs in plain English. Zero cost, maximum clarity.
                </p>
                <div className="flex gap-2 pt-2">
                  <Badge variant="secondary">Spotify</Badge>
                  <Badge variant="secondary">Apple Podcasts</Badge>
                  <Badge variant="secondary">YouTube</Badge>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col lg:flex-row gap-6 items-start">
              <div className="shrink-0 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl font-bold text-accent-foreground z-10">
                2
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-2xl font-semibold">
                  Sign Up for the Free Tier
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-2xl">
                  Create your account and start tracking your portfolio. Use the
                  same structure from the show to stay organized and learn by
                  doing—at your own pace.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Basic portfolio tracking</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Dividend income</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Simple, beginner-friendly insights</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col lg:flex-row gap-6 items-start">
              <div className="shrink-0 flex h-16 w-16 items-center justify-center rounded-full bg-chart-2 text-2xl font-bold text-chart-2-foreground z-10">
                3
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-2xl font-semibold">
                  Go Deeper (Pro/Premium)
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-2xl">
                  Unlock deeper analysis, forecasting tools, monitoring, and
                  chat-based help from Aiden & Lexa—two specialized AI agents
                  designed to focus on dividend safety and dividend growth.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    <span>AI-assisted portfolio breakdowns</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Income & growth forecasting</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Ask Aiden & Lexa questions</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative flex flex-col lg:flex-row gap-6 items-start">
              <div className="shrink-0 flex h-16 w-16 items-center justify-center rounded-full bg-chart-4 text-2xl font-bold text-chart-4-foreground z-10">
                4
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-2xl font-semibold">
                  Build a Repeatable Income-Focused Process
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-2xl">
                  Track dividends, understand what you own, and make decisions
                  with a clearer framework over time. AI helps you stay informed
                  and organized—so the process feels manageable, not chaotic.
                </p>
                <div className="pt-2">
                  <Badge className="bg-chart-4/10 text-chart-4 border-chart-4/20">
                    Stop working for money—let money work for you
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
