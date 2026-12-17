import "server-only";
import { isDatabaseConfigured } from "@/lib/db";
import type { CommerceStatus } from "./types";

export function checkoutEnvironmentReady(
  env: Record<string, string | undefined> = process.env,
): boolean {
  try {
    const origin = new URL(env.APP_URL || "");
    return (
      env.COMMERCE_CHECKOUT_ENABLED === "true" &&
      (env.VERCEL_ENV !== "production" ||
        env.STRIPE_SECRET_KEY?.startsWith("sk_live_") === true) &&
      origin.protocol === "https:" &&
      !origin.username &&
      !origin.password &&
      Boolean(
        env.CHECKOUT_ACCESS_SECRET && env.CHECKOUT_ACCESS_SECRET.length >= 32,
      ) &&
      /^sk_(test|live)_[A-Za-z0-9]+$/.test(env.STRIPE_SECRET_KEY || "") &&
      /^whsec_[A-Za-z0-9]+$/.test(env.STRIPE_WEBHOOK_SECRET || "")
    );
  } catch {
    return false;
  }
}
/** Configuration summary only. Native checkout also checks database settings and stock per request. */
export function getCommerceStatus(): CommerceStatus {
  const configured = isDatabaseConfigured();
  return {
    configured,
    checkoutEnabled: configured && checkoutEnvironmentReady(),
    provider: "native",
  };
}
