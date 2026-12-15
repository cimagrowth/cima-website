/**
 * What the GrowthOS plan sign-up (PreCheckoutForm + useCheckout) does with a
 * create-checkout response.
 *
 * Whop is retired and Paddle is not wired to this sign-up yet, so
 * create-checkout now answers with url null and checkout.mode 'contact_cima'.
 * The form then shows the Contact Cima message with a mailto link.
 *
 * A url is followed only when it is an https URL that is not on whop.com.
 * Null, empty, malformed and Whop URLs show the Contact Cima state, so the
 * page never redirects to "null" or to a dead Whop checkout, even while an
 * older create-checkout is still deployed.
 *
 * Overlap: src/lib/signup-checkout.ts (cima-website#121, the Ads sign-up
 * modal) holds the same rules for growthos-signup. This file is standalone so
 * the two PRs merge in any order; fold them together once both are on main.
 */

export const CIMA_ACCOUNT_CONTACT_EMAIL = "brandon@cimagrowth.com";
export const CONTACT_CIMA_TITLE = "Contact your account manager";
export const CONTACT_CIMA_MESSAGE = "To complete payment, contact your Cima account manager.";

export interface ContactCimaState {
  kind: "contact_cima";
  title: string;
  message: string;
  href: string;
  email: string;
}

export type CheckoutOutcome = { kind: "redirect"; url: string } | ContactCimaState;

export function contactCimaMailto(planName?: string): string {
  const subject = planName ? `Complete our ${planName} sign-up` : "Complete our sign-up";
  return `mailto:${CIMA_ACCOUNT_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

/** True for an https URL whose host is not whop.com or a subdomain of it. */
export function isFollowableCheckoutUrl(value: unknown): value is string {
  if (typeof value !== "string" || !value.trim()) return false;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;
  const host = url.hostname.toLowerCase();
  return host !== "whop.com" && !host.endsWith(".whop.com");
}

export function checkoutOutcome(data: unknown, planName?: string): CheckoutOutcome {
  const body = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  const checkout =
    body.checkout && typeof body.checkout === "object" ? (body.checkout as Record<string, unknown>) : undefined;
  if (checkout?.mode !== "contact_cima" && isFollowableCheckoutUrl(body.url)) {
    return { kind: "redirect", url: body.url };
  }
  const href =
    typeof checkout?.contact_href === "string" && checkout.contact_href.startsWith("mailto:")
      ? checkout.contact_href
      : contactCimaMailto(planName);
  return {
    kind: "contact_cima",
    title: CONTACT_CIMA_TITLE,
    message: CONTACT_CIMA_MESSAGE,
    href,
    email: CIMA_ACCOUNT_CONTACT_EMAIL,
  };
}
