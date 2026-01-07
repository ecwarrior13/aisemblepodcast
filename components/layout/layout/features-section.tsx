import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, TrendingUp, BarChart3, Users, Sparkles } from "lucide-react";

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-primary/10 text-primary border-primary/20">
            Platform Tools
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Turn Learning Into Action
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Practical, AI-assisted tools help you apply podcast lessons to your
            real portfolio—without drowning in data.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">AI Research Assistant</h3>
              <p className="text-muted-foreground leading-relaxed">
                Aiden helps screen dividend ideas and summarize the “why” behind
                a stock—cash flow, payout sustainability, and key fundamentals
                in plain English.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Forecasting & Scenarios</h3>
              <p className="text-muted-foreground leading-relaxed">
                Lexa helps you estimate dividend income and explore “what-if”
                scenarios—so you can understand how changes might affect your
                portfolio over time.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Visual Analytics</h3>
              <p className="text-muted-foreground leading-relaxed">
                Clear charts and dashboards make dividend data easier to
                follow—income, yield, growth, and diversification without the
                spreadsheet headache.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Chat with Aiden & Lexa</h3>
              <p className="text-muted-foreground leading-relaxed">
                Ask questions about your holdings and decisions with the same
                personalities from the podcast—two specialized AI agents
                designed to explain trade-offs clearly.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Portfolio Optimization</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get suggestions to improve balance—diversification, position
                sizing, and income focus—while keeping safety and long-term
                growth in view.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Monitoring & Alerts</h3>
              <p className="text-muted-foreground leading-relaxed">
                Stay informed about dividend announcements and notable changes
                related to your holdings—so nothing important sneaks up on you.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
