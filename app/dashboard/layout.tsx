import type React from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { SubscriptionProvider } from "@/components/providers/subscription-provider";
import { getUserLimits } from "@/lib/subscription";
import type { SubscriptionData } from "@/app/actions/subscription-actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    redirect("/auth/login");
  }

  // Fetch user data from public.profiles table
  const { data: userData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", authUser.id)
    .single();

  // Fetch subscription data server-side for initial render
  const userLimits = await getUserLimits(authUser.id);
  const subscriptionData: SubscriptionData = {
    userId: authUser.id,
    ...userLimits,
  };

  const user = {
    full_name: userData?.full_name || authUser.user_metadata?.full_name || null,
    email: authUser.email || null,
  };

  return (
    <SubscriptionProvider initialData={subscriptionData}>
      <div className="flex min-h-screen">
        <DashboardSidebar user={user} />
        <main className="flex-1 ml-0 md:ml-64">{children}</main>
      </div>
    </SubscriptionProvider>
  );
}
