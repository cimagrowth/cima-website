// EHR and practice systems that may be named publicly.
// Always follow the lists with ANY_EHR_LINE. Use exactly these names.

/** Live EHR connections. */
export const EHR_CONNECTED_TODAY = ["Artisan", "Bloomic", "wawa"] as const;

/** EHR connections in build, or built when a clinic asks. */
export const EHR_IN_BUILD_OR_ON_REQUEST = [
  "FertEHR",
  "ModMed",
  "VRepro",
  "SIGHA",
  "IMS",
  "nAble",
  "OptiMantra",
  "Solux",
] as const;

/** Combined public EHR names, connected today first. */
export const EHR_SYSTEMS = [...EHR_CONNECTED_TODAY, ...EHR_IN_BUILD_OR_ON_REQUEST] as const;

export const EHR_CONNECTED_TODAY_LABEL = "Connected today";
export const EHR_IN_BUILD_LABEL = "In build or built on request";

/** Two-tier EHR wording for FAQ answers and other prose lists. */
export const EHR_LIST_COPY = `${EHR_CONNECTED_TODAY_LABEL}: ${EHR_CONNECTED_TODAY.join(", ")}. ${EHR_IN_BUILD_LABEL}: ${EHR_IN_BUILD_OR_ON_REQUEST.join(", ")}.`;

export const ANY_EHR_LINE = "Don't see yours? We build the interface to any EHR.";

/** CRMs GrowthOS works with. The first three are emphasized wherever they are listed. */
export const PRIMARY_CRMS = ["Salesforce", "HubSpot", "GoHighLevel"] as const;
export const OTHER_CRMS = ["Zoho", "Keap"] as const;
