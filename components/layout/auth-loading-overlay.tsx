"use client";

import Image from "next/image";
import { Loader2 } from "lucide-react";
import { IMAGE_ALT, IMAGES } from "@/config/images/images";

export function AuthLoadingOverlay() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <Image
            src={IMAGES.logo}
            alt={IMAGE_ALT.logo}
            width={80}
            height={80}
            className="h-20 w-20 animate-pulse"
          />
        </div>
        <div className="flex items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <p className="text-lg font-medium text-foreground">
            Signing you in...
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          Please wait while we authenticate your account
        </p>
      </div>
    </div>
  );
}
