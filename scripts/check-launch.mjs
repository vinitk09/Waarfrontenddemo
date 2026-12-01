// Pre-launch check: run `npm run check:launch`. Exits with code 1 while any
// company particular, policy page or (when enrolment is open) course price is missing.
import { existsSync } from "node:fs";
import { missingLegalParticulars } from "../src/data/legal.js";
import { policyList } from "../src/lib/policies.js";
import { coursePricing } from "../src/data/course-pricing.js";
import { orderSummary } from "../src/lib/pricing.js";

const problems = [];
for (const label of missingLegalParticulars()) problems.push(`Company particular missing in src/data/legal.js: ${label}`);
for (const policy of policyList) {
  if (!existsSync(`src/app${policy.href}/page.js`)) problems.push(`Policy page missing: ${policy.href}`);
}
const entries = Object.entries(coursePricing);
for (const [slug, pricing] of entries) {
  const summary = orderSummary(pricing);
  if (!summary.ready) problems.push(`Pricing for "${slug}" is incomplete: ${summary.missing.join(", ")}`);
}
if (process.env.NEXT_PUBLIC_ENROLMENT_OPEN === "on" && !entries.length) problems.push("Enrolment is open but no course has fee and batch details in src/data/course-pricing.js");
const adminVars = ["ADMIN_USERNAME", "ADMIN_PASSWORD_HASH", "ADMIN_SESSION_SECRET"].filter(name => !process.env[name]);
if (adminVars.length) console.warn(`Note: admin panel disabled in this environment (missing ${adminVars.join(", ")}).`);

if (problems.length) {
  console.error(`Launch check failed (${problems.length}):\n${problems.map(item => `  - ${item}`).join("\n")}`);
  process.exit(1);
}
console.log("Launch check passed.");
