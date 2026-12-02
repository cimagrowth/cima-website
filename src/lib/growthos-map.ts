// Data layer for the GrowthOS Map and the live platform figures.
//
// Both come from public, anon-executable Supabase RPCs:
//   get_public_platform_map()   the same Map the product's Getting Started page uses
//   get_public_platform_stats() aggregate figures for live clinic accounts only
//
// Every read falls back to a committed snapshot (written only by
// scripts/snapshot-growthos-map.mjs) when the RPC errors, returns empty, or the
// Supabase env vars are missing, so a build never fails and no page renders blank.

import { unstable_cache } from "next/cache";
import mapSnapshot from "@/content/growthos-map.snapshot.json";
import statsSnapshot from "@/content/platform-stats.snapshot.json";
import {
  HIDDEN_FEATURES,
  HIDDEN_LEAKS,
  SITE_ALSO_USED,
  SITE_EXTRA_FEATURES,
  SITE_FEATURE_COPY,
  SITE_FOUNDATION_DESCRIPTIONS,
  SITE_FOUNDATION_NAMES,
  SITE_LEAK_COPY,
  SITE_PHRASES,
  SITE_STAGE_PHRASES,
  SITE_STAT_LABELS,
} from "@/content/map-site-copy";
import { LIVE_SOURCES, SITE_NUMBERS } from "@/lib/site-stats";

// ---------------------------------------------------------------------------
// Types (only what the site reads)
// ---------------------------------------------------------------------------

export type StageKey =
  | "get_found"
  | "first_response"
  | "nurture"
  | "book"
  | "commit"
  | "treatment"
  | "after_cycle"
  | "advocate";

export interface MapLeak {
  name: string;
  description: string;
}

export interface MapStat {
  label: string;
  value: string;
  source_key: string;
}

export interface MapFeature {
  name: string;
  description: string;
  addon_key: string | null;
  addon_name: string | null;
  status: string;
  module_key: string | null;
}

export interface MapStage {
  stage_key: StageKey;
  number: number;
  name: string;
  patient_says: string;
  ideal: string;
  leaks: MapLeak[];
  stats: MapStat[];
  nostat?: string | null;
  metrics?: string[];
  features: MapFeature[];
  /** One line under the grid naming modules not shown as cards (site copy). */
  also_used?: string;
}

export interface MapSource {
  url: string | null;
  citation: string;
}

export interface MapFoundationItem {
  name: string;
  description: string;
}

export interface StageOrderItem {
  stage_key: string;
  name: string;
  short_name: string;
  in_journey: boolean;
}

export interface GrowthosMap {
  stages: MapStage[];
  sources: Record<string, MapSource>;
  foundation: MapFoundationItem[];
  stage_order: StageOrderItem[];
  totals: { stages: number; leaks: number; features: number; foundation: number };
  version: string;
  updated_at: string;
}

export interface PlatformStats {
  /** Whole seconds from the live feed, or null when there is no usable live value. */
  median_first_reply_seconds: number | null;
  pct_first_reply_under_60s: number;
  patient_conversations: number;
  clinics_active: number;
  clinics_with_conversations: number;
  countries: number;
  measured_first_replies: number;
  window_days: number;
  window_start: string;
  window_end: string;
  generated_at: string;
}

// ---------------------------------------------------------------------------
// Fetching
// ---------------------------------------------------------------------------

const MAP_SNAPSHOT = mapSnapshot as unknown as GrowthosMap;
const STATS_SNAPSHOT = statsSnapshot as unknown as PlatformStats;

async function callRpc(fn: string): Promise<unknown | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return null;
  }
  try {
    const { supabaseServer } = await import("@/integrations/supabase/server");
    // The generated Database types do not list these RPCs, so call untyped.
    const rpc = supabaseServer.rpc as unknown as (
      name: string,
    ) => Promise<{ data: unknown; error: unknown }>;
    const { data, error } = await rpc.call(supabaseServer, fn);
    if (error || data == null) return null;
    return data;
  } catch {
    return null;
  }
}

function isUsableMap(data: unknown): data is GrowthosMap {
  const m = data as GrowthosMap | null;
  return !!m && Array.isArray(m.stages) && m.stages.length > 0 && !!m.sources;
}

function isUsableStats(data: unknown): data is PlatformStats {
  const s = data as PlatformStats | null;
  return (
    !!s &&
    typeof s.patient_conversations === "number" &&
    Number.isFinite(s.patient_conversations) &&
    s.patient_conversations > 0
  );
}

/**
 * The map with the website's wording applied (content/map-site-copy.ts):
 * hidden features dropped, a few module names and descriptions rewritten.
 * Returns a new object; the input is never mutated.
 */
export function applySiteCopy(map: GrowthosMap): GrowthosMap {
  const phrase = (key: StageKey, text: string) =>
    [...(SITE_STAGE_PHRASES[key] ?? []), ...SITE_PHRASES].reduce((t, [from, to]) => t.split(from).join(to), text);
  const stages = map.stages.map((stage) => {
    const key = stage.stage_key;
    const also = SITE_ALSO_USED[key];
    const extra: MapFeature[] = (SITE_EXTRA_FEATURES[key] ?? []).map((f) => ({
      ...f,
      addon_key: null,
      addon_name: null,
      status: "live",
      module_key: null,
    }));
    return {
      ...stage,
      ideal: phrase(key, stage.ideal),
      nostat: stage.nostat ? phrase(key, stage.nostat) : stage.nostat,
      metrics: stage.metrics?.map((m) => phrase(key, m)),
      stats: stage.stats.map((st) => ({ ...st, label: SITE_STAT_LABELS[`${key}:${st.source_key}`] ?? st.label })),
      leaks: stage.leaks
        .filter((l) => !HIDDEN_LEAKS.has(l.name))
        .map((l) => ({ ...l, description: phrase(key, SITE_LEAK_COPY[l.name] ?? l.description) })),
      features: [...stage.features, ...extra]
        .filter((f) => !HIDDEN_FEATURES.has(f.name) && !also?.hide.includes(f.name))
        .map((f) => {
          const copy = SITE_FEATURE_COPY[f.name];
          const named = copy ? { ...f, name: copy.name ?? f.name, description: copy.description ?? f.description } : { ...f };
          return { ...named, description: phrase(key, named.description) };
        })
        .reduce<MapFeature[]>((out, f) => {
          const same = out.find((o) => o.name === f.name);
          if (!same) out.push(f);
          else if (same.description !== f.description) same.description = `${same.description} ${f.description}`;
          return out;
        }, []),
      ...(also ? { also_used: also.line } : {}),
    };
  });
  const features = stages.reduce((n, s) => n + s.features.length, 0);
  const leaks = stages.reduce((n, s) => n + s.leaks.length, 0);
  const foundation = map.foundation.map((f) => ({
    ...f,
    name: SITE_FOUNDATION_NAMES[f.name] ?? f.name,
    description: SITE_FOUNDATION_DESCRIPTIONS[f.name] ?? f.description,
  }));
  // Measure is stage 9: it sits in stage_order, not in stages. Counting it here
  // keeps the total right even when the bundled snapshot predates nine stages.
  const stageCount = stages.length + (map.stage_order.some((o) => o.stage_key === "measure") ? 1 : 0);
  return { ...map, stages, foundation, totals: { ...map.totals, stages: stageCount, features, leaks } };
}

export const getGrowthosMap = unstable_cache(
  async (): Promise<GrowthosMap> => {
    const data = await callRpc("get_public_platform_map");
    return applySiteCopy(isUsableMap(data) ? data : MAP_SNAPSHOT);
  },
  ["growthos-map"],
  { revalidate: 3600 },
);

/** A usable first-reply value in whole seconds, or null (missing, zero or not a number). */
export function wholeSeconds(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const n = Math.round(value);
  return n > 0 ? n : null;
}

/**
 * The live stats, cached 24 hours. A failed or unusable read THROWS, and
 * unstable_cache never stores a thrown result, so one bad call (a build firing
 * many requests at once can hit the anon statement timeout) cannot pin the
 * fallback in the data cache for a day: the next request simply tries again.
 */
const getLiveStats = unstable_cache(
  async (): Promise<PlatformStats> => {
    for (let attempt = 0; attempt < 2; attempt++) {
      const data = await callRpc("get_public_platform_stats");
      if (isUsableStats(data)) return data;
      if (attempt === 0) await new Promise((r) => setTimeout(r, 750));
    }
    throw new Error("get_public_platform_stats unavailable");
  },
  ["platform-stats-live"],
  { revalidate: 86400 },
);

// One read in flight per server process, so a build rendering many pages at
// once sends one request instead of dozens.
let liveStatsInFlight: Promise<PlatformStats | null> | null = null;

function readLiveStats(): Promise<PlatformStats | null> {
  if (!liveStatsInFlight) {
    liveStatsInFlight = getLiveStats()
      .catch(() => null)
      .finally(() => {
        liveStatsInFlight = null;
      });
  }
  return liveStatsInFlight;
}

export async function getPlatformStats(): Promise<PlatformStats> {
  const live = await readLiveStats();
  // Conversations and first reply are live. Clinics, countries and the
  // window are the fixed values in site-stats.ts. The snapshot supplies the
  // conversations fallback only: its first reply is never shown, so a stale
  // number cannot appear.
  return {
    ...(live ?? STATS_SNAPSHOT),
    median_first_reply_seconds: wholeSeconds(live?.median_first_reply_seconds),
    patient_conversations: live ? live.patient_conversations : STATS_SNAPSHOT.patient_conversations,
    clinics_active: SITE_NUMBERS.clinicsActive,
    countries: SITE_NUMBERS.countries,
    window_days: SITE_NUMBERS.windowDays,
  };
}

// ---------------------------------------------------------------------------
// Stage slugs
// ---------------------------------------------------------------------------

export const STAGE_SLUGS: Record<StageKey, string> = {
  get_found: "get-found",
  first_response: "first-response",
  nurture: "nurture-and-qualify",
  book: "book-and-show-up",
  commit: "consult-to-commitment",
  treatment: "in-treatment",
  after_cycle: "after-the-cycle",
  advocate: "advocate-and-return",
};

export const stageSlug = (key: StageKey) => STAGE_SLUGS[key];

export const stageKeyFromSlug = (slug: string): StageKey | undefined =>
  (Object.keys(STAGE_SLUGS) as StageKey[]).find((k) => STAGE_SLUGS[k] === slug);

export const stageHref = (key: StageKey) => `/map/${STAGE_SLUGS[key]}`;

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------

/** The internal playbook, not peer reviewed. Never shown on the public site. */
const INTERNAL_SOURCE_KEY = "leak";

export const publicStatsForStage = (stage: MapStage): MapStat[] =>
  stage.stats.filter((s) => s.source_key !== INTERNAL_SOURCE_KEY);

/** A stat as rendered, with its source resolved to a citation. */
export interface DisplayStat {
  value: string;
  label: string;
  subline?: string;
  sourceKey: string | null;
  sourceLabel: string;
}

export const PLATFORM_SOURCE_KEY = "platform";

/** Short in-card citations, keyed by `sources{}` key. Full citations come from the RPC. */
const SHORT_CITATIONS: Record<string, string> = {
  hasvold: "Hasvold and Wootton, J Telemed Telecare, 2011.",
  gameiro: "Gameiro et al., Hum Reprod Update, 2012.",
  christianson: "Christianson et al., F&S Reports, 2020.",
  lee: "Lee et al., Am J Obstet Gynecol, 2025.",
  lyerly: "Lyerly et al., Human Reproduction, 2011.",
};

export function shortCitation(map: GrowthosMap, key: string): string {
  if (SHORT_CITATIONS[key]) return SHORT_CITATIONS[key];
  const full = map.sources[key]?.citation ?? "";
  // Fall back to the author list and year from the full citation.
  const author = full.split(".")[0];
  const year = full.match(/(19|20)\d{2}/)?.[0];
  return [author, year].filter(Boolean).join(", ") + ".";
}

/** The live first-reply stat, or null when there is no usable live value. */
export function platformDisplayStat(stats: PlatformStats): DisplayStat | null {
  const value = formatFirstReplyShort(stats);
  if (!value) return null;
  return {
    value,
    label: "median GrowthOS first reply to a patient message",
    sourceKey: PLATFORM_SOURCE_KEY,
    sourceLabel: LIVE_SOURCES.firstReply,
  };
}

/** All public stats for a stage, in display form. First response uses live platform data. */
export function displayStatsForStage(
  map: GrowthosMap,
  stage: MapStage,
  stats: PlatformStats,
): DisplayStat[] {
  if (stage.stage_key === "first_response") {
    // The live figure when there is one; otherwise the stage's research stats.
    const platform = platformDisplayStat(stats);
    if (platform) return [platform];
  }
  return publicStatsForStage(stage)
    .filter((s) => !!map.sources[s.source_key])
    .map((s) => ({
      value: s.value,
      label: s.label,
      sourceKey: s.source_key,
      sourceLabel: shortCitation(map, s.source_key),
    }));
}

/** The first stat a stage shows, or null when it has none. */
export const primaryStatForStage = (
  map: GrowthosMap,
  stage: MapStage,
  stats: PlatformStats,
): DisplayStat | null => displayStatsForStage(map, stage, stats)[0] ?? null;

export const findStage = (map: GrowthosMap, key: StageKey) =>
  map.stages.find((s) => s.stage_key === key);

/** Pick one public stat of a stage by its source key (used by the research cards). */
export function statFromStage(
  map: GrowthosMap,
  key: StageKey,
  sourceKey: string,
): DisplayStat | null {
  const stage = findStage(map, key);
  const stat = stage && publicStatsForStage(stage).find((s) => s.source_key === sourceKey);
  if (!stat || !map.sources[sourceKey]) return null;
  return {
    value: stat.value,
    label: stat.label,
    sourceKey,
    sourceLabel: shortCitation(map, sourceKey),
  };
}

// ---------------------------------------------------------------------------
// Number formatting
// ---------------------------------------------------------------------------

const fmt = new Intl.NumberFormat("en-US");

/** Rounded down to the thousand: 47,215 displays as "47,000+". */
export const formatConversations = (n: number) => `${fmt.format(Math.floor(n / 1000) * 1000)}+`;

/** "17 sec" for stat tiles, or null when there is no live value. */
export const formatFirstReplyShort = (stats: PlatformStats) =>
  stats.median_first_reply_seconds ? `${stats.median_first_reply_seconds} sec` : null;

/** True when a live first-reply figure can be shown. */
export const hasLiveFirstReply = (stats: PlatformStats) => !!stats.median_first_reply_seconds;

/** Shown in place of the first-reply figure when there is no live value. */
export const FIRST_REPLY_FALLBACK = "Patients get a first reply in seconds, day or night.";

/** 92 displays as "90+". */
export const formatClinics = (n: number) => `${fmt.format(Math.floor(n / 10) * 10)}+`;

export const formatPct = (n: number) => `${Math.floor(n)}%`;

export const leakNames = (stage: MapStage) => stage.leaks.map((l) => l.name).join(" and ");

/** RPC source keys behind every stat the given stages display (platform figures excluded). */
export const sourceKeysForStages = (map: GrowthosMap, stages: MapStage[], stats: PlatformStats) =>
  stages
    .flatMap((s) => displayStatsForStage(map, s, stats))
    .map((d) => d.sourceKey)
    .filter((k): k is string => !!k && k !== PLATFORM_SOURCE_KEY);

/**
 * The pre-footer and closing line: the live first-reply figure, or the
 * no-number wording when there is no live value.
 */
export const firstReplyCommitment = (stats: PlatformStats) =>
  stats.median_first_reply_seconds
    ? `Median first reply: ${stats.median_first_reply_seconds} seconds.`
    : FIRST_REPLY_FALLBACK;

/**
 * Source line rendered directly under firstReplyCommitment, in caption style.
 * Render it only when hasLiveFirstReply(stats): the fallback wording has no source.
 */
export const FIRST_REPLY_SOURCE_SHORT = LIVE_SOURCES.conversations;

/** The closing band line after the first-reply figure and its source. */
export const FORMS_CONNECT_LINE =
  "Your existing website forms connect from the first day, so every inquiry lands in one inbox.";
