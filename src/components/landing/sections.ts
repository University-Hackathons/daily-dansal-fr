/** Anchor ids for the landing page sections (used by the nav and footer). */
export const landingSectionIds = {
  overview: "overview",
  howItWorks: "how-it-works",
  roles: "roles",
} as const;

/** The guided demo walks reviewers through one donation end to end. */
export const GUIDED_DEMO_HREF = "/test";

/** Demo sign-in / register (frontend only). */
export const SIGN_IN_HREF = "/auth";

/** What the recipient's shared basic phone receives (SMS only, no account). */
export const SMS_INBOX_HREF = "/sms";

/** Public list of tonight's Dansal Points (no login, no location request). */
export const POINTS_HREF = "/points";
