import { describe, expect, it } from "vitest";
import {
  CONTACT_CIMA_MESSAGE,
  contactCimaHref,
  isAllowedCheckoutUrl,
  signupOutcome,
} from "@/lib/signup-checkout";

const contactResponse = {
  success: true,
  signup_id: "s1",
  checkout_url: null,
  checkout: {
    mode: "contact_cima",
    contact_email: "brandon@cimagrowth.com",
    contact_href: "mailto:brandon@cimagrowth.com?subject=Complete%20our%20Cima%20Ads%20System%20Monthly%20sign-up",
    title: "Contact your account manager",
    message: CONTACT_CIMA_MESSAGE,
  },
  plan_type: "ads_monthly",
};

describe("growthos-signup response handling", () => {
  it("shows Contact Cima for checkout.mode contact_cima", () => {
    const out = signupOutcome(contactResponse, "Ads Monthly");
    expect(out.kind).toBe("contact_cima");
    if (out.kind !== "contact_cima") return;
    expect(out.message).toBe("To complete payment, contact your Cima account manager.");
    expect(out.href).toBe(contactResponse.checkout.contact_href);
  });

  it("shows Contact Cima even if contact_cima arrives with a URL", () => {
    expect(signupOutcome({ ...contactResponse, checkout_url: "https://pay.example.com/x" }).kind).toBe("contact_cima");
  });

  it("never redirects to a Whop checkout from the old response shape", () => {
    for (const url of [
      "https://whop.com/checkout/plan_gjMCgjWoTuJrk?email=a%40b.c",
      "https://WHOP.com/checkout/plan_x",
      "https://www.whop.com/checkout/plan_x",
      "https://api.whop.com/x",
    ]) {
      const out = signupOutcome({ success: true, checkout_url: url }, "Ads Annual");
      expect(out.kind).toBe("contact_cima");
      expect(JSON.stringify(out)).not.toMatch(/whop/i);
    }
  });

  it("never redirects to null, empty or malformed URLs", () => {
    for (const url of [null, undefined, "", "null", "   ", "/relative", "http://pay.example.com", "javascript:alert(1)"]) {
      expect(signupOutcome({ success: true, checkout_url: url }).kind).toBe("contact_cima");
    }
    expect(signupOutcome(null).kind).toBe("contact_cima");
  });

  it("still follows a non-Whop https checkout link", () => {
    expect(signupOutcome({ success: true, checkout_url: "https://pay.example.com/c/1" })).toEqual({
      kind: "redirect",
      url: "https://pay.example.com/c/1",
    });
  });

  it("builds a mailto when the response has none", () => {
    const out = signupOutcome({ success: true, checkout_url: null }, "Ads Monthly");
    expect(out.kind === "contact_cima" && out.href).toBe(contactCimaHref("Ads Monthly"));
    expect(contactCimaHref("Ads Monthly")).toMatch(/^mailto:brandon@cimagrowth\.com\?subject=/);
  });

  it("only accepts https non-Whop URLs", () => {
    expect(isAllowedCheckoutUrl("https://pay.example.com")).toBe(true);
    expect(isAllowedCheckoutUrl("https://notwhop.com")).toBe(true);
    expect(isAllowedCheckoutUrl("https://whop.com")).toBe(false);
    expect(isAllowedCheckoutUrl(null)).toBe(false);
  });

  it("uses no em dash", () => {
    expect(JSON.stringify(signupOutcome(contactResponse))).not.toContain("\u2014");
  });
});
