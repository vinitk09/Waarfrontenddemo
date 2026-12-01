import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { policyList } from "../src/lib/policies.js";
import { breadcrumbsForPath } from "../src/lib/breadcrumbs.js";
import { missingLegalParticulars } from "../src/data/legal.js";

test("every policy link resolves to a page with a breadcrumb", () => {
  assert.equal(policyList.length, 5);
  for (const policy of policyList) {
    assert.ok(existsSync(`src/app${policy.href}/page.js`), `${policy.href} has no page`);
    assert.equal(breadcrumbsForPath(policy.href).at(-1)?.label, policy.title);
  }
});

test("footer, sitemaps and checkout use the shared policy list", () => {
  for (const file of ["src/components/layout/Footer.js", "src/app/sitemap.js", "src/app/sitemap/page.js"]) {
    assert.match(readFileSync(file, "utf8"), /policyList/, file);
  }
  const consent = readFileSync("src/components/courses/ConsentFields.js", "utf8");
  for (const key of ["policies.terms", "policies.refund", "policies.privacy"]) assert.ok(consent.includes(key), key);
});

test("consent checkboxes are never pre-ticked", () => {
  for (const file of ["src/components/courses/ConsentFields.js", "src/components/courses/EnrolmentForm.js", "src/components/courses/PortalSignup.js", "src/components/contact/EnquiryForm.js"]) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /type="checkbox"[^>]*(defaultChecked|checked=\{true\}|\schecked[\s/>])/, file);
  }
});

test("missing company particulars are reported", () => {
  assert.ok(Array.isArray(missingLegalParticulars()));
});
