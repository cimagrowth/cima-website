/**
 * What the sign-up modal does with a growthos-signup response.
 *
 * Whop is retired and Paddle is not wired to the website sign-up yet, so the
 * function now answers with checkout.mode 'contact_cima' and checkout_url null
 * (cimagrowth/growthos#2567). The modal then shows the Contact Cima message
 * with a mailto link instead of sending the visitor anywhere.
 *
 * Rules:
 * - checkout.mode 'contact_cima' always shows the contact state.
 * - A checkout_url is followed only when it is an https URL that is not on
 *   whop.com. A null, empty, malformed or Whop URL shows the contact state, so
 *   the page can never redirect to "null" or to a dead Whop checkout, even if
 *   an older version of the function is still deployed.
 */

export const CIMA_ACCOUNT_CONTACT_EMAIL = "brandon@cimagrowth.com";
export const CONTACT_CIMA_TITLE = "Contact your account manager";
export const CONTACT_CIMA_MESSAGE = "To complete payment, contact your Cima account manager.";

export type SignupOutcome =
  | { kind: "redirect"; url: string }
  | { kind: "contact_cima"; title: string; message: string; href: string; email: string };

export function contactCimaHref(planLabel?: string): string {
  const subject = planLabel ? `Complete our ${planLabel} sign-up` : "Complete our sign-up";
  return `mailto:${CIMA_ACCOUNT_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

/** True for an https URL whose host is not whop.com or a subdomain of it. */
export function isAllowedCheckoutUrl(value: unknown): value is string {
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

function contactState(planLabel?: string, checkout?: Record<string, unknown>): SignupOutcome {
  const href =
    typeof checkout?.contact_href === "string" && checkout.contact_href.startsWith("mailto:")
      ? checkout.contact_href
      : contactCimaHref(planLabel);
  return {
    kind: "contact_cima",
    title: CONTACT_CIMA_TITLE,
    message: CONTACT_CIMA_MESSAGE,
    href,
    email: CIMA_ACCOUNT_CONTACT_EMAIL,
  };
}

export function signupOutcome(data: unknown, planLabel?: string): SignupOutcome {
  const body = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  const checkout =
    body.checkout && typeof body.checkout === "object" ? (body.checkout as Record<string, unknown>) : undefined;
  if (checkout?.mode === "contact_cima") return contactState(planLabel, checkout);
  if (isAllowedCheckoutUrl(body.checkout_url)) return { kind: "redirect", url: body.checkout_url };
  return contactState(planLabel, checkout);
}
