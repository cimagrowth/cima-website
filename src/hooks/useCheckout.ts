'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import { checkoutOutcome, type ContactCimaState } from "@/lib/checkout-contact-cima";

type PlanType = "monthly" | "annual";

export interface CheckoutCustomerInfo {
  fullName: string;
  clinicName: string;
  address: string;
  phone: string;
  email: string;
}

export function useCheckout() {
  const [isLoading, setIsLoading] = useState<PlanType | null>(null);
  const [pendingPlan, setPendingPlan] = useState<PlanType | null>(null);
  const [contactCima, setContactCima] = useState<ContactCimaState | null>(null);
  const { session } = useAuth();
  const subscription = { subscribed: false };
  const router = useRouter();

  const initiateCheckout = (plan: PlanType) => {
    if (subscription.subscribed) {
      toast({
        title: "Already subscribed",
        description: "You already have an active subscription. Manage it from the customer portal.",
        variant: "default",
      });
      return;
    }
    setContactCima(null);
    setPendingPlan(plan);
  };

  const cancelCheckout = () => {
    setContactCima(null);
    setPendingPlan(null);
  };

  const handleCheckout = async (plan: PlanType, customerInfo: CheckoutCustomerInfo) => {
    setIsLoading(plan);
    // Stays open on the Contact Cima state; closes after a redirect or an error.
    let keepOpen = false;

    try {
      const headers: Record<string, string> = {};
      
      if (session?.access_token) {
        headers.Authorization = `Bearer ${session.access_token}`;
      }

      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: { plan, customerInfo },
        headers,
      });

      if (error) throw error;

      // Never follow a Whop or null url (see src/lib/checkout-contact-cima.ts).
      const outcome = checkoutOutcome(data, plan === "annual" ? "GrowthOS Annual" : "GrowthOS Monthly");
      if (outcome.kind === "redirect") {
        window.location.href = outcome.url;
      } else {
        setContactCima(outcome);
        keepOpen = true;
      }
    } catch (err) {
      console.error("Checkout error:", err);
      toast({
        title: "Checkout failed",
        description: err instanceof Error ? err.message : "Failed to start checkout. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(null);
      if (!keepOpen) setPendingPlan(null);
    }
  };

  const handleManageSubscription = async () => {
    if (!session) {
      toast({
        title: "Sign in required",
        description: "Please sign in to manage your subscription.",
        variant: "default",
      });
      router.push("/admin/login?redirect=/demo");
      return;
    }

    setIsLoading("monthly");

    try {
      const { data, error } = await supabase.functions.invoke("customer-portal", {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (error) throw error;

      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No portal URL returned");
      }
    } catch (err) {
      console.error("Portal error:", err);
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to open subscription management.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(null);
    }
  };

  return {
    isLoading,
    pendingPlan,
    contactCima,
    initiateCheckout,
    cancelCheckout,
    handleCheckout,
    handleManageSubscription,
  };
}
