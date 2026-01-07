import { IMAGES, IMAGE_ALT } from "@/config/images/images";
import { AnimatedWordFlip } from "@/components/layout/animated-word-flip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { Podcast, Play, Headphones } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative mt-16 overflow-hidden bg-linear-to-b from-background to-muted/30 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <Badge className="inline-flex items-center gap-2 bg-primary/10 text-primary border-primary/20">
              <Podcast className="h-4 w-4" />
              Learn Through AI-Powered Podcasts
            </Badge>

            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Learn{" "}
              <AnimatedWordFlip
                words={[
                  { text: "Dividend", color: "oklch(0.55 0.15 200)" },
                  { text: "Growth", color: "oklch(0.65 0.18 45)" },
                  { text: "Income", color: "oklch(0.45 0.12 180)" },
                  { text: "Value", color: "oklch(0.75 0.15 80)" },
                  { text: "REIT", color: "oklch(0.5 0.2 25)" },
                ]}
                interval={3000}
              />{" "}
              Investing With{" "}
              <span className="text-primary">AI by your side</span>
            </h1>
            <h3>
              One human learning. Two AI agents guiding. Two real portfolios you
              can follow.
            </h3>

            <p className="text-pretty text-lg text-muted-foreground leading-relaxed max-w-2xl">
              The Dividend Lab documents Michael&apos;s dividend investing
              journey as it happens — using AI agents built specifically to
              analyze income, risk, and growth — and gives you clear, practical
              resources to help you build your own portfolio alongside him.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="bg-accent hover:bg-accent/90 text-lg"
              >
                <Link href="/auth/sign-up">
                  <Play className="mr-2 h-5 w-5" />
                  Join the Dividend Lab - Free
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg bg-transparent"
              >
                <Link href="#podcast">
                  <Headphones className="mr-2 h-5 w-5" />
                  Listen to Podcast
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold">Coming Soon</div>
                <div className="text-sm text-muted-foreground">Episodes</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-2xl font-bold">Coming Soon</div>
                <div className="text-sm text-muted-foreground">Listeners</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-2xl font-bold">Free</div>
                <div className="text-sm text-muted-foreground">Forever</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-accent/20 blur-3xl" />
            <Image
              src={IMAGES.logo}
              alt={IMAGE_ALT.logo}
              width={500}
              height={500}
              className="relative mx-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
