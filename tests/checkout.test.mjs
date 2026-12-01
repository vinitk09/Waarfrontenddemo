import test from "node:test";
import assert from "node:assert/strict";
import { ageOn, validateConsents } from "../src/lib/consent-validation.js";
import { validateEnrolment } from "../src/lib/enrolment-validation.js";
import { orderSummary } from "../src/lib/pricing.js";

const today = "2026-11-25";
const adult = { dateOfBirth: "2000-01-01", acceptTerms: true, privacyConsent: true };
const guardian = { guardianName: "Parent Name", guardianRelationship: "Mother", guardianEmail: "parent@example.invalid", guardianPhone: "+91 90000 00000", guardianConsent: true };

test("age is calculated on the birthday boundary", () => {
  assert.equal(ageOn("2008-11-25", today), 18);
  assert.equal(ageOn("2008-11-26", today), 17);
});

test("terms and privacy consent are separate and both required", () => {
  assert.deepEqual(validateConsents(adult, today).errors, {});
  assert.ok(validateConsents({ ...adult, acceptTerms: false }, today).errors.acceptTerms);
  assert.ok(validateConsents({ ...adult, privacyConsent: undefined }, today).errors.privacyConsent);
  assert.ok(validateConsents({ ...adult, dateOfBirth: "2030-01-01" }, today).errors.dateOfBirth);
});

test("participants below 18 need a separate parent/guardian consent", () => {
  const minor = { ...adult, dateOfBirth: "2009-06-01" };
  const errors = validateConsents(minor, today).errors;
  for (const key of ["guardianName", "guardianRelationship", "guardianEmail", "guardianPhone", "guardianConsent"]) assert.ok(errors[key], key);
  const result = validateConsents({ ...minor, ...guardian }, today);
  assert.deepEqual(result.errors, {});
  assert.equal(result.fields.minor, true);
  assert.equal(result.fields.guardian.email, "parent@example.invalid");
  assert.ok(validateConsents({ ...minor, ...guardian, guardianConsent: false }, today).errors.guardianConsent);
});

test("enrolment carries consent fields", () => {
  const form = { courseId: "nda", name: "Learner", email: "a@example.invalid", phone: "9000000000", location: "Jamshedpur", password: "long-password", ...adult };
  assert.equal(validateEnrolment(form, false, today).fields.dateOfBirth, "2000-01-01");
  assert.ok(validateEnrolment({ ...form, acceptTerms: false }, false, today).errors.acceptTerms);
});

test("order summary shows fee, GST and every compulsory charge, or blocks payment", () => {
  assert.equal(orderSummary(undefined).ready, false);
  const batch = { name: "Batch", startDate: "2027-01-10", schedule: "Mon–Sat", duration: "6 months", accessUntil: "2027-07-31", mode: "Online" };
  const summary = orderSummary({ batch, fee: 10000, gstRate: 18, charges: [{ label: "Material", amount: 500 }] });
  assert.equal(summary.ready, true);
  assert.equal(summary.subtotal, 10500);
  assert.equal(summary.gst, 1890);
  assert.equal(summary.total, 12390);
  assert.equal(orderSummary({ batch, fee: 10000, gstRate: 18, charges: [{ label: "", amount: 5 }] }).ready, false);
});
