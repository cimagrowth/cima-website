// The public stats, each with the source line rendered directly under it.
// Every page and component reads display values from here (fixed values) or
// from getPlatformStats() in lib/growthos-map.ts (live values), so a figure
// never differs between pages.
//
// Fixed, approved values: clinics (100+), countries (8) and the 120 to 32 day
// figure. They never come from the live feed.
//
// Live values: patient conversations and median first reply, read from
// get_public_platform_stats() and cached 24 hours. Conversations round down to
// the thousand and fall back to "47,000+" when the RPC fails. First reply shows
// whole seconds and, with no usable live value, drops the number for
// "Patients get a first reply in seconds, day or night." It never falls back
// to a hard-coded number.

export interface SiteStat {
  /** Exact display value. */
  value: string;
  /** Source line, shown directly under the stat. */
  source: string;
}

/** Fixed numbers behind the platform figures. Clinics and countries never read from the live feed. */
export const SITE_NUMBERS = {
  clinicsActive: 100,
  countries: 8,
  windowDays: 90,
} as const;

/** The countries GrowthOS is live in, in display order. */
export const COUNTRY_LIST = "the US, Mexico, Argentina, Greece, Malaysia, the UK, Spain and Taiwan";

/** Short values for stat bars ("100+"). Conversations are live: see formatConversations. */
export const SITE_SHORT = {
  clinics: "100+",
} as const;

/** Source lines for the two live figures. */
export const LIVE_SOURCES = {
  firstReply:
    "Live GrowthOS data, active clinic accounts, last 90 days. Measured on text, WhatsApp, web chat and social messages.",
  conversations: "Live GrowthOS data, active clinic accounts, last 90 days.",
} as const;

export const SITE_STATS = {
  /**
   * Fertility pages only. An average across the network; the source clinic
   * is never named or described.
   */
  daysToPaidTreatment: {
    value: "120 to 32 days",
    source: "Across the network, average days from first contact to treatment sold.",
  },
  clinicsLive: {
    value: `100+ in ${SITE_NUMBERS.countries} countries`,
    source: `Live in 100+ clinics, in ${COUNTRY_LIST}.`,
  },
  missedAppointments: {
    value: "34% relative drop with reminders",
    source: "Hasvold and Wootton, J Telemed Telecare, 2011.",
  },
  stopPostponement: {
    value: "39% of reasons",
    source: "Gameiro et al., Hum Reprod Update, 2012.",
  },
  stopClinicProblems: {
    value: "19% of reasons",
    source: "Gameiro et al., Hum Reprod Update, 2012.",
  },
  noLaterFrozenTransfer: {
    value: "52.5%",
    source: "Christianson et al., F&S Reports, 2020.",
  },
  eggFreezersReturning: {
    value: "5.7% within 5 to 7 years",
    source: "Lee et al., Am J Obstet Gynecol, 2025.",
  },
  storedEmbryoConflict: {
    value: "39% report high conflict",
    source: "Lyerly et al., Human Reproduction, 2011.",
  },
} as const satisfies Record<string, SiteStat>;
