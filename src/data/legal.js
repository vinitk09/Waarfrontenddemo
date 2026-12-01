// Company particulars shown on every policy page, the footer and checkout.
//
// Any value left as `null` renders on the site as a highlighted
// "[To be provided: …]" marker, and `npm run check:launch` fails until it is
// filled in. Do not invent values — use only particulars supplied by WAARR.

export const company = {
  legalName: "WAARR Defence Academy",
  brandName: "WAARR Defence Academy",
  cin: null, // Corporate Identification Number, e.g. "U85499JH2024PTC000000"
  gstin: null,
  registeredAddress: null,
  correspondenceAddress: null, // Leave null to reuse the registered address.
  website: "waarr.com",
};

export const customerCare = {
  email: null,
  phone: null,
  hours: null, // e.g. "Monday to Saturday, 10:00 am to 6:00 pm IST (except public holidays)"
};

export const grievanceOfficer = {
  name: null,
  designation: "Grievance Officer",
  email: null,
  phone: null,
  hours: null, // Leave null to reuse customer-care hours.
};

export const paymentDetails = {
  gateway: null, // Name of the payment gateway / aggregator, e.g. the provider's legal name.
  modes: null, // e.g. ["UPI", "Debit cards", "Credit cards", "Net banking"] — as enabled on the gateway account.
};

// ISO dates (YYYY-MM-DD). Update `lastUpdated` whenever any policy text changes.
export const policyDates = {
  effective: null,
  lastUpdated: null,
};

// City whose courts have jurisdiction under the Terms, e.g. "Jamshedpur, Jharkhand".
export const jurisdiction = null;

export const correspondenceAddress = () => company.correspondenceAddress ?? company.registeredAddress;

// Every particular the policy pages depend on, for the launch check.
export function missingLegalParticulars() {
  const required = {
    "Registered office address": company.registeredAddress,
    "Corporate Identification Number (CIN)": company.cin,
    "GSTIN": company.gstin,
    "Customer-care email": customerCare.email,
    "Customer-care phone": customerCare.phone,
    "Customer-care hours": customerCare.hours,
    "Grievance Officer name": grievanceOfficer.name,
    "Grievance Officer email": grievanceOfficer.email,
    "Grievance Officer phone": grievanceOfficer.phone,
    "Payment gateway name": paymentDetails.gateway,
    "Accepted payment modes": paymentDetails.modes?.length ? paymentDetails.modes : null,
    "Policy effective date": policyDates.effective,
    "Policy last-updated date": policyDates.lastUpdated,
    "Jurisdiction (city)": jurisdiction,
  };
  return Object.entries(required).filter(([, value]) => !value).map(([label]) => label);
}
