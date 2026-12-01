// Shared validation for the consent section of sign-up and enrolment forms:
// date of birth, Terms/Refund acceptance, Privacy consent, and a separate
// parent/guardian consent for participants below 18.

export const ADULT_AGE = 18;

export function ageOn(dateOfBirth, today) {
  const [y, m, d] = dateOfBirth.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  return ty - y - (tm < m || (tm === m && td < d) ? 1 : 0);
}

const isDate = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && new Date(`${value}T00:00:00Z`).toISOString().startsWith(value);
const str = (value, max) => (typeof value === "string" && value.length <= max ? value.trim() : null);

export const guardianRelationships = ["Mother", "Father", "Legal guardian"];

export function validateConsents(input, today) {
  const errors = {};
  const dateOfBirth = typeof input.dateOfBirth === "string" ? input.dateOfBirth : "";
  let minor = false;
  if (!isDate(dateOfBirth) || dateOfBirth > today) errors.dateOfBirth = "Enter a valid date of birth.";
  else {
    const age = ageOn(dateOfBirth, today);
    if (age < 10 || age > 100) errors.dateOfBirth = "Check the date of birth.";
    minor = age < ADULT_AGE;
  }
  if (input.acceptTerms !== true) errors.acceptTerms = "Accept the Terms & Conditions and the Refund and Cancellation Policy to continue.";
  if (input.privacyConsent !== true) errors.privacyConsent = "Consent to the use of your data as described in the Privacy Policy to continue.";

  let guardian = null;
  if (minor) {
    const name = str(input.guardianName, 100) ?? "";
    const relationship = str(input.guardianRelationship, 40) ?? "";
    const email = (str(input.guardianEmail, 254) ?? "").toLowerCase();
    const phone = str(input.guardianPhone, 40) ?? "";
    if (name.length < 2) errors.guardianName = "Enter the parent or guardian’s full name.";
    if (!guardianRelationships.includes(relationship)) errors.guardianRelationship = "Choose the relationship to the participant.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.guardianEmail = "Enter the parent or guardian’s email address.";
    if (!/^[+()\d\s.-]{7,40}$/.test(phone) || phone.replace(/\D/g, "").length < 7) errors.guardianPhone = "Enter the parent or guardian’s phone number.";
    if (input.guardianConsent !== true) errors.guardianConsent = "The parent or guardian must give consent for a participant below 18.";
    guardian = { name, relationship, email, phone };
  }
  return { errors, fields: { dateOfBirth, minor, guardian } };
}

// Builds the consent record saved with a user or registration.
export function consentRecord(fields, policyVersion, at = new Date().toISOString()) {
  return {
    policyVersion: policyVersion ?? "unversioned",
    termsAndRefundAcceptedAt: at,
    privacyConsentAt: at,
    ...(fields.guardian ? { guardian: { ...fields.guardian, consentAt: at } } : {}),
  };
}
