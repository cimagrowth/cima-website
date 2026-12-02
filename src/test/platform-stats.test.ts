import { describe, expect, it } from "vitest";
import {
  FIRST_REPLY_FALLBACK,
  firstReplyCommitment,
  formatConversations,
  formatFirstReplyShort,
  hasLiveFirstReply,
  platformDisplayStat,
  wholeSeconds,
  type PlatformStats,
} from "@/lib/growthos-map";
import snapshot from "@/content/platform-stats.snapshot.json";

const stats = (median: number | null, conversations = 47215) =>
  ({ ...(snapshot as unknown as PlatformStats), median_first_reply_seconds: median, patient_conversations: conversations });

describe("live platform stats", () => {
  it("rounds conversations down to the thousand", () => {
    expect(formatConversations(47215)).toBe("47,000+");
    expect(formatConversations(47999)).toBe("47,000+");
    expect(formatConversations(48000)).toBe("48,000+");
  });

  it("falls back to 47,000+ from the snapshot", () => {
    expect(formatConversations((snapshot as { patient_conversations: number }).patient_conversations)).toBe("47,000+");
  });

  it("never keeps a first-reply number in the snapshot", () => {
    expect((snapshot as { median_first_reply_seconds: unknown }).median_first_reply_seconds).toBeNull();
  });

  it("accepts only a usable first-reply value, in whole seconds", () => {
    expect(wholeSeconds(17.2)).toBe(17);
    expect(wholeSeconds(0)).toBeNull();
    expect(wholeSeconds(null)).toBeNull();
    expect(wholeSeconds(undefined)).toBeNull();
    expect(wholeSeconds("17")).toBeNull();
    expect(wholeSeconds(Number.NaN)).toBeNull();
  });

  it("shows the live figure when there is one", () => {
    expect(formatFirstReplyShort(stats(17))).toBe("17 sec");
    expect(firstReplyCommitment(stats(17))).toBe("Median first reply: 17 seconds.");
    expect(hasLiveFirstReply(stats(17))).toBe(true);
    expect(platformDisplayStat(stats(17))?.value).toBe("17 sec");
  });

  it("drops the number when there is no live value", () => {
    expect(formatFirstReplyShort(stats(null))).toBeNull();
    expect(firstReplyCommitment(stats(null))).toBe(FIRST_REPLY_FALLBACK);
    expect(FIRST_REPLY_FALLBACK).toBe("Patients get a first reply in seconds, day or night.");
    expect(hasLiveFirstReply(stats(null))).toBe(false);
    expect(platformDisplayStat(stats(null))).toBeNull();
  });
});
