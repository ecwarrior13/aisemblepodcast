import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp } from "lucide-react";
import Link from "next/link";

export function EmptyPortfolioState() {
  return (
    <Card className="border-2 border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <div className="max-w-md space-y-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto">
            <TrendingUp className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">Start Your Dividend Journey</h3>
          <p className="text-sm text-muted-foreground">
            Create your first portfolio to start tracking dividend investments
            and building passive income with AI-powered insights from Aiden &
            Lexa.
          </p>
          <Button asChild size="lg">
            <Link href="/dashboard/create-portfolio">
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Portfolio
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
