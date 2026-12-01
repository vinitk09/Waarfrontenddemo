import { defenceProgrammes } from "./defence-programmes";
import { courseAcademics } from "./course-academics";

// Illustrative images are generated artwork; the rest are academy photographs.
const courseImages = {
  nda: { image: "/images/nda/nda2.jpeg" },
  cds: { image: "/images/ima/ima1.jpeg" },
  ssb: { image: "/images/nda/leadership.jpg" },
  afcat: { image: "/images/afa/afa1.jpeg" },
  acc: { image: "/images/ima/ima2.jpeg" },
  "ncc-entry": { image: "/images/army-preparation-hero-v3.png", illustrative: true },
  "communication-soft-skills": { image: "/images/defence-learning-hero.png", illustrative: true },
  "ssb-mock-assessments": { image: "/images/soldier-training.png", illustrative: true },
  "in-service-guidance": { image: "/images/nda/military.jpg" },
};

export const courses = [
  ...defenceProgrammes.map(programme => ({
    ...programme,
    category: "Defence",
    ...courseImages[programme.slug],
    availability: "Confirm upcoming batch",
  })),
  {
    slug: "cscs-preparation", title: "CSCS Preparation", short: "CSCS", category: "Professional Education",
    ...courseAcademics["cscs-preparation"],
    description: "Explore preparation for the external CSCS credential. Confirm the teaching scope and current availability with the WAARR team.",
    audience: "Coaches and aspiring strength and conditioning practitioners seeking credential preparation.",
    focus: ["Strength & conditioning preparation", "Professional study planning", "Applied performance learning"],
    interest: "Coach Education", image: "/images/sports-gym.png", illustrative: true, availability: "Confirm upcoming batch",
  },
];

export const learningJourney = [
  { name: "Explore course details", detail: "Review the course overview and learning focus. Lessons, resources and tests stay locked." },
  { name: "Register your interest", detail: "Register your interest and our team will contact you with batch dates, fees and how to enrol." },
  { name: "Follow your timetable", detail: "Use your assigned class schedule, session topics and learning resources." },
  { name: "Practise and review", detail: "Take your course test series, review answer explanations and track your saved results in the learning portal." },
];

export function courseEnquiry(course) {
  return `/contact?interest=${encodeURIComponent(course.interest)}&programme=${encodeURIComponent(course.title)}&source=courses`;
}
