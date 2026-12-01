// Learning areas follow the official exam patterns. Course teachers come from
// the real faculty list in ./faculty.js — never add placeholder names here.
import { faculty } from "./faculty";

const module = (title, topics) => ({ title, topics });

export const courseAcademics = {
  nda: {
    syllabus: [
      module("Mathematics foundations", ["Algebra and equations", "Geometry and trigonometry practice", "Percentages and numerical problem solving"]),
      module("General learning and awareness", ["English comprehension and vocabulary", "Science and general awareness practice", "Reading and revision activities"]),
      module("Physical preparation and study planning", ["Foundational conditioning and movement", "Preparation goals and weekly study habits", "Practice tests and review"]),
    ],
  },
  cds: {
    syllabus: [
      module("Written preparation", ["English language practice", "General knowledge", "Elementary mathematics (IMA, INA and AFA papers; OTA has no mathematics paper)"]),
      module("Selection preparation", ["Communication and self-reflection", "Group discussion practice", "Interview preparation activities"]),
      module("Revision and testing", ["Topic-based revision", "Practice tests", "Reviewing mistakes and planning improvements"]),
    ],
  },
  ssb: {
    syllabus: [
      module("Stage I screening", ["Officer Intelligence Rating (OIR) practice", "Picture perception and story writing", "PPDT group discussion"]),
      module("Psychological tests", ["Thematic Apperception Test (TAT)", "Word Association Test (WAT)", "Situation Reaction Test (SRT) and Self-Description"]),
      module("GTO tasks", ["Group discussion and group planning", "Outdoor and command task orientation", "Lecturette and constructive participation"]),
      module("Personal interview and conference", ["Personal introduction and self-awareness", "Interview practice", "Coaching feedback and improvement planning"]),
    ],
  },
  afcat: {
    syllabus: [
      module("Language and general awareness", ["English comprehension", "Vocabulary practice", "General awareness activities"]),
      module("Reasoning and numerical practice", ["Logical reasoning exercises", "Numerical foundations", "Problem-solving practice"]),
      module("AFSB preparation", ["Stage I screening practice", "Psychological tests and group tasks", "Interview preparation"]),
      module("Preparation and review", ["Study priorities", "Practice tests", "Revision and progress review"]),
    ],
  },
  acc: {
    syllabus: [
      module("Academic foundations", ["English language practice", "Numerical foundations", "General learning activities"]),
      module("Pathway preparation", ["Preparation goals and questions", "Communication activities", "Individual study priorities"]),
      module("Structured practice", ["Weekly revision", "Practice tests", "Review and mentor discussion"]),
    ],
  },
  "ncc-entry": {
    syllabus: [
      module("Entry-route guidance", ["Army, Air Force (Flying) and Navy NCC entries compared", "NCC 'C' certificate and academic shortlisting", "Organising application information"]),
      module("Preparation planning", ["Personal preparation goals", "Communication and self-reflection", "Group discussion practice"]),
      module("Review and next steps", ["Practice activities", "Mentor discussion", "Individual action planning"]),
    ],
  },
  "communication-soft-skills": {
    syllabus: [
      module("Communication foundations", ["Active listening", "Clear spoken communication", "Structuring a message"]),
      module("Practical communication", ["Presentations and introductions", "Group discussion", "Writing and feedback activities"]),
      module("Soft skills in practice", ["Collaboration", "Interview practice", "Personal development planning"]),
    ],
  },
  "ssb-mock-assessments": {
    syllabus: [
      module("Coaching simulations", ["Practice interview activities", "Group discussion scenarios", "Written self-reflection exercises"]),
      module("Practice and review", ["Reviewing preparation activities", "Individual coaching feedback", "Next-step action planning"]),
    ],
  },
  "in-service-guidance": {
    syllabus: [
      module("Supported-pathway guidance", ["Preparation goals", "Questions about entry-route requirements", "Organising preparation information"]),
      module("Individual preparation", ["Identifying learning priorities", "Study and communication practice", "Mentor discussion and action planning"]),
    ],
  },
  "cscs-preparation": {
    syllabus: [
      module("Strength and conditioning foundations", ["Anatomy and movement concepts", "Training principles", "Exercise technique discussion"]),
      module("Applied performance learning", ["Programme planning examples", "Training monitoring", "Recovery and review concepts"]),
      module("Professional study planning", ["Topic-based study and revision", "Practice questions", "Reviewing answers and learning gaps"]),
    ],
  },
};

// Attach confirmed faculty to each course they teach.
for (const [slug, details] of Object.entries(courseAcademics)) {
  details.teachers = faculty
    .filter(member => member.courses.some(course => course.slug === slug))
    .map(({ name, role, subjects, slug: profile, image }) => ({ name, role, subjects, image, href: `/faculty/${profile}` }));
}
