import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Podcast, Check, Play, Users } from "lucide-react";

export function PodcastSection() {
  return (
    <section id="podcast" className="bg-muted/30 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 items-center lg:grid-cols-2">
          <div className="space-y-6">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              <Podcast className="h-4 w-4 mr-2" />
              The AIsemble Dividend Podcast
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              AI-Automated. Human-Centered. Always Learning.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The fully AI-automated dividend investing podcast. Michael asks
              the real questions investors have, while Aiden & Lexa provide
              AI-driven insights you can actually use.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Authentic Learning Journey</h4>
                  <p className="text-sm text-muted-foreground">
                    Real person learning alongside AI —not scripted, not fake
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Persistent AI Personalities</h4>
                  <p className="text-sm text-muted-foreground">
                    Aiden & Lexa evolve and remember across episodes—continuity
                    matters
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Direct Platform Integration</h4>
                  <p className="text-sm text-muted-foreground">
                    Insights from the podcast power the tools you use daily
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90">
                <Play className="mr-2 h-5 w-5" />
                Listen Now
              </Button>
              <Button size="lg" variant="outline">
                <Users className="mr-2 h-5 w-5" />
                Join Community
              </Button>
            </div>
          </div>

          <Card className="border-2">
            <CardContent className="p-8 space-y-6">
              <div className="aspect-video bg-linear-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-background/80 backdrop-blur mx-auto">
                    <Play className="h-10 w-10 text-primary" />
                  </div>
                  <p className="text-sm font-medium">Latest Episode</p>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">
                  Building Your First Dividend Portfolio
                </h3>
                <p className="text-sm text-muted-foreground">
                  Michael, Aiden & Lexa discuss the fundamentals of dividend
                  stock selection and portfolio construction for beginners.
                </p>
                <div className="flex items-center gap-2 pt-2">
                  <Badge variant="secondary">Episode 12</Badge>
                  <Badge variant="secondary">42 min</Badge>
                  <Badge variant="secondary">Beginner</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
