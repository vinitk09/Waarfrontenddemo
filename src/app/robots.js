import { allowIndexing, siteUrl } from "@/lib/site";

export default function robots() {
  if (!allowIndexing) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Logged-in learning area, enrolment flow and API endpoints are not public content.
      disallow: ["/portal", "/admin", "/api/", "/courses/*/enrol"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
