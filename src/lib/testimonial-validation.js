// Validation and publishing rules for admin-managed testimonials.
// Pure functions only, so they can be unit-tested without Next.js.

export const PHOTO_MAX_BYTES = 2 * 1024 * 1024;
export const QUOTE_MAX = 1200;

const text = (value, max) => (typeof value === "string" ? value.trim().slice(0, max + 1) : "");
const isMonth = value => /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
const isDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) && new Date(`${value}T00:00:00Z`).toISOString().startsWith(value);

export function todayIso(now = new Date()) {
  // Dates are recorded in Indian Standard Time.
  return new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10);
}

// Returns { kind: "youtube", id } for YouTube links, { kind: "link", url } for other https links, or null.
export function videoEmbed(value) {
  if (!value) return null;
  let url;
  try { url = new URL(value); } catch { return null; }
  if (url.protocol !== "https:") return null;
  const host = url.hostname.replace(/^www\.|^m\./, "");
  let id = null;
  if (host === "youtu.be") id = url.pathname.slice(1);
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = url.searchParams.get("v") ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] ?? null;
  }
  if (id !== null) return /^[\w-]{11}$/.test(id) ? { kind: "youtube", id } : null;
  return { kind: "link", url: url.toString() };
}

export function detectImageType(bytes) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b.length > 12 && String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") return "image/webp";
  return null;
}

// Normalises admin form input. `courseTitles` is the list of selectable courses.
export function validateTestimonial(input, { courseTitles, today = todayIso() }) {
  const errors = {};
  const fields = {
    name: text(input.name, 100),
    course: text(input.course, 120),
    duration: text(input.duration, 60),
    entryDetails: text(input.entryDetails, 200),
    result: text(input.result, 160),
    resultMonth: text(input.resultMonth, 7),
    courseType: text(input.courseType, 4),
    quote: text(input.quote, QUOTE_MAX),
    videoUrl: text(input.videoUrl, 500),
    consentObtained: input.consentObtained === true || input.consentObtained === "on",
    consentDate: text(input.consentDate, 10),
    consentReference: text(input.consentReference, 200),
    minorAtConsent: input.minorAtConsent === true || input.minorAtConsent === "on",
    guardianConsentObtained: input.guardianConsentObtained === true || input.guardianConsentObtained === "on",
    resultVerified: input.resultVerified === true || input.resultVerified === "on",
    notes: text(input.notes, 1000),
  };
  if (fields.name.length < 2 || fields.name.length > 100) errors.name = "Enter the candidate’s name (2–100 characters).";
  if (!courseTitles.includes(fields.course)) errors.course = "Choose the course the candidate took.";
  if (!fields.duration || fields.duration.length > 60) errors.duration = "Enter the course duration, e.g. “6 months”.";
  if (fields.entryDetails.length < 2 || fields.entryDetails.length > 200) errors.entryDetails = "Enter the entry, examination and SSB details.";
  if (fields.result.length < 2 || fields.result.length > 160) errors.result = "Enter the result, rank or recommendation.";
  if (!isMonth(fields.resultMonth)) errors.resultMonth = "Choose the month and year of the result.";
  else if (fields.resultMonth > today.slice(0, 7)) errors.resultMonth = "The result month cannot be in the future.";
  if (!["paid", "free"].includes(fields.courseType)) errors.courseType = "Choose whether the course was paid or free.";
  if (fields.quote.length > QUOTE_MAX) errors.quote = `Keep the testimonial under ${QUOTE_MAX} characters.`;
  if (fields.videoUrl && !videoEmbed(fields.videoUrl)) errors.videoUrl = "Enter a valid https video link (YouTube links are embedded).";
  if (!fields.quote && !fields.videoUrl) errors.quote = "Add the testimonial text, a video link, or both.";
  if (fields.consentDate && !isDate(fields.consentDate)) errors.consentDate = "Enter a valid consent date.";
  if (fields.consentObtained && !fields.consentDate) errors.consentDate = "Enter the date written consent was signed.";
  if (fields.consentReference.length > 200) errors.consentReference = "Keep the reference under 200 characters.";
  if (fields.notes.length > 1000) errors.notes = "Keep notes under 1000 characters.";
  return Object.keys(errors).length ? { errors } : { fields };
}

// Reasons a testimonial cannot be published. Empty array means it may be published.
export function publishBlockers(item, today = todayIso()) {
  const reasons = [];
  if (!item.resultVerified) reasons.push("The result has not been marked as verified against official documents.");
  if (!item.consentObtained) reasons.push("Written consent has not been recorded.");
  if (!item.consentDate) reasons.push("The consent date is missing.");
  else {
    if (item.resultMonth && item.consentDate < `${item.resultMonth}-01`) reasons.push("Written consent must be dated after the result or selection.");
    if (item.consentDate > today) reasons.push("The consent date is in the future.");
  }
  if (item.minorAtConsent && !item.guardianConsentObtained) reasons.push("The candidate was below 18 when consenting; parent/guardian written consent is also required.");
  if (!item.quote && !item.videoUrl) reasons.push("Add testimonial text or a video.");
  return reasons;
}

export function formatMonth(month) {
  if (!isMonth(month ?? "")) return "";
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
}
