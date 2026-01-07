import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import type { LabUpdate } from "./types";

type LabPortfolioCardProps = {
  update: LabUpdate;
};

export function LabPortfolioCard({ update }: LabPortfolioCardProps) {
  const isPositive = update.change.startsWith("+");

  return (
    <Card className="border-primary/50 bg-linear-to-br from-primary/5 to-accent/5">
      <CardHeader className="pb-3 sm:pb-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base sm:text-lg flex flex-wrap items-center gap-2">
              🧪 Lab Portfolio Update
              <Badge
                variant="secondary"
                className={
                  isPositive
                    ? "bg-green-500/10 text-green-700 border-green-500/20"
                    : "bg-red-500/10 text-red-700 border-red-500/20"
                }
              >
                {update.change}
              </Badge>
            </CardTitle>
            <CardDescription className="mt-1 text-xs sm:text-sm">
              {update.episode}: {update.title}
            </CardDescription>
          </div>
          <Badge variant="outline" className="w-fit">
            {update.date}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-xs sm:text-sm text-muted-foreground">
          {update.description}
        </p>
        <Button variant="default" className="w-full" asChild>
          <Link href="/dashboard/lab-portfolio">
            See Full Update & Holdings
            <ExternalLink className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
