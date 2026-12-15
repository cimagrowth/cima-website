import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  CONTACT_CIMA_MESSAGE,
  checkoutOutcome,
  contactCimaMailto,
  isFollowableCheckoutUrl,
} from "@/lib/checkout-contact-cima";

describe("create-checkout response handling", () => {
  it("shows Contact Cima for checkout.mode contact_cima", () => {
    const href = "mailto:brandon@cimagrowth.com?subject=Complete%20our%20GrowthOS%20Monthly%20sign-up";
    const out = checkoutOutcome({ url: null, checkout: { mode: "contact_cima", contact_href: href } }, "Monthly");
    expect(out).toMatchObject({ kind: "contact_cima", message: "To complete payment, contact your Cima account manager.", href });
  });

  it("never redirects to a Whop checkout from the old response shape", () => {
    for (const url of [
      "https://whop.com/checkout/plan_YTMn2yZ62W5Xt?email=a%40b.c",
      "https://WHOP.com/checkout/plan_gKhQsMZi7n1dB",
      "https://www.whop.com/x",
    ]) {
      const out = checkoutOutcome({ url }, "Annual");
      expect(out.kind).toBe("contact_cima");
      expect(JSON.stringify(out)).not.toMatch(/whop/i);
    }
  });

  it("never redirects to null, empty or malformed URLs", () => {
    for (const url of [null, undefined, "", "null", " ", "/x", "http://pay.example.com", "javascript:alert(1)"]) {
      expect(checkoutOutcome({ url }).kind).toBe("contact_cima");
    }
    expect(checkoutOutcome(null).kind).toBe("contact_cima");
  });

  it("follows a non-Whop https link unless the response says contact_cima", () => {
    expect(checkoutOutcome({ url: "https://pay.example.com/c/1" })).toEqual({ kind: "redirect", url: "https://pay.example.com/c/1" });
    expect(checkoutOutcome({ url: "https://pay.example.com/c/1", checkout: { mode: "contact_cima" } }).kind).toBe("contact_cima");
  });

  it("builds a mailto when the response has none", () => {
    const out = checkoutOutcome({ url: null }, "Monthly");
    expect(out.kind === "contact_cima" && out.href).toBe(contactCimaMailto("Monthly"));
    expect(isFollowableCheckoutUrl("https://whop.com")).toBe(false);
  });

  it("uses no em dash", () => {
    expect(CONTACT_CIMA_MESSAGE).not.toContain("\u2014");
    expect(JSON.stringify(checkoutOutcome({ url: null }))).not.toContain("\u2014");
  });
});

describe("create-checkout edge function source", () => {
  const src = readFileSync("supabase/functions/create-checkout/index.ts", "utf8");

  it("never reads the retired Whop checkout table", () => {
    expect((src.match(/WHOP_CHECKOUT\b/g) || []).length).toBe(1);
  });

  it("answers with url null and the contact_cima state", () => {
    expect(src).toMatch(/url: null/);
    expect(src).toMatch(/mode: "contact_cima"/);
    expect(src).toContain(CONTACT_CIMA_MESSAGE);
  });

  it("has no em dash", () => {
    expect(src).not.toContain("\u2014");
  });
});
