// Online enrolment and payment are temporarily switched off. While closed, every
// "enrol" link leads to the Register Interest form instead.
// To reopen, set NEXT_PUBLIC_ENROLMENT_OPEN=on in the environment.
export const enrolmentOpen = process.env.NEXT_PUBLIC_ENROLMENT_OPEN === "on";

export function registerInterestHref(course) {
  return `/contact?interest=${encodeURIComponent(course.interest ?? "Defence Preparation")}&programme=${encodeURIComponent(course.title)}&source=register-interest`;
}

export const enrolLabel = enrolmentOpen ? "Enrol and unlock course" : "Register Interest";
export const enrolNote = enrolmentOpen
  ? "Fill in the enrolment form and complete payment to unlock lessons, resources and tests."
  : "Online enrolment opens soon. Register your interest and our team will contact you with batch dates, fees and next steps.";
