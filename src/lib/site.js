// Public origin used for canonical URLs, the XML sitemap, robots.txt and
// social-sharing tags. Set NEXT_PUBLIC_SITE_URL in each environment
// (e.g. https://www.waarr.com) — no trailing slash.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://waarr.com").replace(/\/+$/, "");

export const siteName = "WAARR Defence Academy";

export const siteDescription = "WAARR Defence Academy prepares aspirants for NDA, CDS, AFCAT and SSB with experienced subject faculty, retired SSB assessors, mock tests and physical readiness training.";

// Only production should be indexed; preview/staging deployments set this to anything else.
export const allowIndexing = (process.env.NEXT_PUBLIC_SITE_INDEXING ?? "on") !== "off";
