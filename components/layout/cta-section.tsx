import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Headphones } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary to-accent p-12 text-center text-primary-foreground">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Start Your Dividend Journey?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-primary-foreground/90">
              Join Michael, Aiden & Lexa today. Listen to the podcast for
              free, then unlock powerful AI tools to build your dividend
              empire.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="text-lg"
              >
                <Link href="/auth/sign-up">
                  Start Learning Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10"
              >
                <Link href="#podcast">
                  <Headphones className="mr-2 h-5 w-5" />
                  Listen to Podcast
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
