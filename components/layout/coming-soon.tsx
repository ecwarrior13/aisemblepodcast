"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { IMAGES, IMAGE_ALT } from "@/config/images/images";
import { ArrowLeft, Clock, Sparkles } from "lucide-react";

type ComingSoonProps = {
  title?: string;
  description?: string;
  showBackButton?: boolean;
  backUrl?: string;
};

export function ComingSoon({
  title = "Coming Soon",
  description = "We're working hard to bring you something amazing. Stay tuned!",
  showBackButton = true,
  backUrl,
}: ComingSoonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (backUrl) {
      router.push(backUrl);
    } else {
      router.back();
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center p-4">
      <Card className="w-full max-w-lg border-2 border-primary/10 bg-linear-to-br from-background to-muted/30">
        <CardContent className="flex flex-col items-center p-8 text-center">
          {/* Logo */}
          <div className="relative mb-6">
            <div className="absolute inset-0 animate-pulse rounded-full bg-primary/20 blur-xl" />
            <Image
              src={IMAGES.logo}
              alt={IMAGE_ALT.logo}
              width={120}
              height={120}
              className="relative z-10"
              priority
            />
          </div>

          {/* Clock Icon */}
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Clock className="h-8 w-8 text-primary" />
          </div>

          {/* Title */}
          <h1 className="mb-2 text-3xl font-bold tracking-tight">{title}</h1>

          {/* Description */}
          <p className="mb-6 max-w-md text-muted-foreground">{description}</p>

          {/* Decorative Element */}
          <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Something exciting is on the way</span>
            <Sparkles className="h-4 w-4 text-primary" />
          </div>

          {/* Back Button */}
          {showBackButton && (
            <Button variant="outline" onClick={handleBack} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
