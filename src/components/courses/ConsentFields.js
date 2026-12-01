"use client";

import { useState } from "react";
import Link from "next/link";
import { ADULT_AGE, ageOn, guardianRelationships } from "@/lib/consent-validation";
import { policies } from "@/lib/policies";

const inputStyle = "mt-2 min-h-12 w-full rounded-lg border border-[#e3d5db] bg-white px-4 text-sm outline-none focus:border-[#780c24] focus:ring-2 focus:ring-[#780c24]/15 aria-invalid:border-[#780c24]";
const policyLink = "font-semibold text-[#780c24] underline";

function localToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function PolicyLink({ policy }) {
  return <Link href={policy.href} target="_blank" className={policyLink}>{policy.title}<span className="sr-only"> (opens in a new tab)</span></Link>;
}

function Error({ id, message }) {
  return message ? <p id={id} className="mt-2 text-xs text-[#780c24]">{message}</p> : null;
}

// Date of birth, separate parent/guardian consent for under-18s, and unticked
// Terms / Privacy consent boxes. Field names match consent-validation.js.
export function readConsentFields(form) {
  return {
    acceptTerms: form.get("acceptTerms") === "on",
    privacyConsent: form.get("privacyConsent") === "on",
    guardianConsent: form.get("guardianConsent") === "on",
  };
}

export default function ConsentFields({ prefix, errors = {}, purpose }) {
  const [minor, setMinor] = useState(false);
  const id = name => `${prefix}-${name}`;
  const described = name => (errors[name] ? id(`error-${name}`) : undefined);

  function updateAge(event) {
    const value = event.target.value;
    setMinor(/^\d{4}-\d{2}-\d{2}$/.test(value) && ageOn(value, localToday()) < ADULT_AGE);
  }

  return <>
    <div>
      <label htmlFor={id("dateOfBirth")} className="text-sm font-semibold text-[#40323a]">Participant’s date of birth</label>
      <input id={id("dateOfBirth")} name="dateOfBirth" type="date" required onChange={updateAge} aria-invalid={Boolean(errors.dateOfBirth)} aria-describedby={described("dateOfBirth") ?? id("dob-help")} className={inputStyle} />
      <p id={id("dob-help")} className="mt-2 text-xs text-[#59454e]">Participants below 18 need a parent or guardian’s consent.</p>
      <Error id={id("error-dateOfBirth")} message={errors.dateOfBirth} />
    </div>

    {minor && <fieldset className="space-y-5 rounded-xl border border-[#780c24]/30 bg-[#faf3f5] p-5">
      <legend className="px-1 text-sm font-semibold text-[#780c24]">Parent / guardian consent (participant below 18)</legend>
      <p className="text-xs leading-6 text-[#40323a]">This section must be completed by the participant’s parent or lawful guardian. We may contact them to confirm.</p>
      {[["guardianName", "Parent / guardian full name", "text", "off", 100], ["guardianEmail", "Parent / guardian email", "email", "off", 254], ["guardianPhone", "Parent / guardian phone", "tel", "off", 40]].map(([name, label, type, autoComplete, maxLength]) => <div key={name}>
        <label htmlFor={id(name)} className="text-sm font-semibold text-[#40323a]">{label}</label>
        <input id={id(name)} name={name} type={type} autoComplete={autoComplete} required maxLength={maxLength} aria-invalid={Boolean(errors[name])} aria-describedby={described(name)} className={inputStyle} />
        <Error id={id(`error-${name}`)} message={errors[name]} />
      </div>)}
      <div>
        <label htmlFor={id("guardianRelationship")} className="text-sm font-semibold text-[#40323a]">Relationship to participant</label>
        <select id={id("guardianRelationship")} name="guardianRelationship" required defaultValue="" aria-invalid={Boolean(errors.guardianRelationship)} aria-describedby={described("guardianRelationship")} className={inputStyle}>
          <option value="" disabled>Choose</option>
          {guardianRelationships.map(item => <option key={item}>{item}</option>)}
        </select>
        <Error id={id("error-guardianRelationship")} message={errors.guardianRelationship} />
      </div>
      <div>
        <label className="flex items-start gap-3 text-xs leading-6 text-[#171717]">
          <input type="checkbox" name="guardianConsent" required aria-invalid={Boolean(errors.guardianConsent)} aria-describedby={described("guardianConsent")} className="mt-1.5 size-4 shrink-0 accent-[#780c24]" />
          <span>I am the parent or lawful guardian of the participant. I consent to WAARR processing the participant’s personal data {purpose}, as described in the <PolicyLink policy={policies.privacy} />, and I accept the <PolicyLink policy={policies.terms} /> and the <PolicyLink policy={policies.refund} /> on the participant’s behalf.</span>
        </label>
        <Error id={id("error-guardianConsent")} message={errors.guardianConsent} />
      </div>
    </fieldset>}

    <div className="space-y-3 rounded-xl border border-[#e9e1e4] bg-[#fcfaf9] p-4">
      <div>
        <label className="flex items-start gap-3 text-xs leading-6 text-[#171717]">
          <input type="checkbox" name="acceptTerms" required aria-invalid={Boolean(errors.acceptTerms)} aria-describedby={described("acceptTerms")} className="mt-1.5 size-4 shrink-0 accent-[#780c24]" />
          <span>I have read and accept the <PolicyLink policy={policies.terms} /> and the <PolicyLink policy={policies.refund} />.</span>
        </label>
        <Error id={id("error-acceptTerms")} message={errors.acceptTerms} />
      </div>
      <div>
        <label className="flex items-start gap-3 text-xs leading-6 text-[#171717]">
          <input type="checkbox" name="privacyConsent" required aria-invalid={Boolean(errors.privacyConsent)} aria-describedby={described("privacyConsent")} className="mt-1.5 size-4 shrink-0 accent-[#780c24]" />
          <span>I consent to WAARR using my details {purpose}, as described in the <PolicyLink policy={policies.privacy} />.</span>
        </label>
        <Error id={id("error-privacyConsent")} message={errors.privacyConsent} />
      </div>
    </div>
  </>;
}
