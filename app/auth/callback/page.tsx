"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { AuthLoadingOverlay } from "@/components/layout/auth-loading-overlay";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      const supabase = createClient();

      // Get the code from the URL
      const { error } = await supabase.auth.exchangeCodeForSession(
        window.location.search
      );

      if (error) {
        console.error("Auth callback error:", error);
        router.push("/auth/error?message=" + encodeURIComponent(error.message));
      } else {
        router.push("/dashboard");
      }
    };

    handleCallback();
  }, [router]);

  return <AuthLoadingOverlay />;
}
