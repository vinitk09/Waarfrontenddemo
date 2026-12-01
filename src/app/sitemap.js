import { siteUrl } from "@/lib/site";
import { courses } from "@/data/courses";
import { defenceProgrammes } from "@/data/defence-programmes";
import { faculty } from "@/data/faculty";
import { policyList } from "@/lib/policies";

// Bump when page content is meaningfully updated so crawlers re-fetch it.
const lastModified = new Date("2026-11-24");

const staticPages = [
  ["/", 1, "weekly"],
  ["/courses", 0.9, "weekly"],
  ["/defence", 0.9, "monthly"],
  ["/defence/calendar", 0.9, "weekly"],
  ["/results", 0.8, "monthly"],
  ["/about", 0.7, "yearly"],
  ["/contact", 0.7, "yearly"],
  ["/sports", 0.6, "monthly"],
  ["/solutions", 0.5, "monthly"],
  ["/solutions/education", 0.5, "monthly"],
  ["/solutions/performance-intelligence", 0.5, "monthly"],
  ["/solutions/workforce", 0.5, "monthly"],
  ["/sitemap", 0.2, "monthly"],
];

export default function sitemap() {
  const entry = (path, priority, changeFrequency) => ({ url: `${siteUrl}${path === "/" ? "" : path}`, lastModified, changeFrequency, priority });
  return [
    ...staticPages.map(([path, priority, frequency]) => entry(path, priority, frequency)),
    ...courses.map(course => entry(`/courses/${course.slug}`, 0.9, "weekly")),
    ...defenceProgrammes.map(programme => entry(`/defence/programmes/${programme.slug}`, 0.7, "monthly")),
    ...faculty.map(member => entry(`/faculty/${member.slug}`, 0.6, "monthly")),
    ...policyList.map(policy => entry(policy.href, 0.3, "yearly")),
  ];
}
