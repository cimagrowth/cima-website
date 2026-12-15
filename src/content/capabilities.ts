// Switches for copy that depends on what is live in GrowthOS.
// Flip a value only when the GrowthOS Weekly Changelog says so.
export const RECORDS_AI_LIVE = false;      // medical records AI + Full patient summary, on for all clinics
export const ANDROID_APP_LIVE = false;     // a public Google Play listing exists
export const FOLLOWUP_NAME = "Pipeline follow-ups"; // public name of the stalled-patient follow-up system

/** Add-ons shown beside the one plan, in this order. No prices. */
export const ADD_ONS: { name: string }[] = [
  { name: "Voice AI" },
  { name: "AI Scribe" },
  { name: "Insurance and Payments" },
  { name: "Virtual Visits" },
  { name: "Patient Waiting Room" },
  { name: "Consent & Education" },
  { name: "Custom AI Agent" },
  { name: "AI Video Ads" },
  { name: "Training & Education" },
];

/**
 * Eyebrow on /app. When ANDROID_APP_LIVE is flipped, also add the Google Play
 * listing URL to apps.ts and a Google Play button beside the App Store one on /app.
 */
export const APP_EYEBROW = ANDROID_APP_LIVE ? "GrowthOS for iPhone and Android" : "GrowthOS for iPhone";
