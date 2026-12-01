const courses = {
  nda: { slug: "nda", title: "NDA Preparation" },
  cds: { slug: "cds", title: "CDS Preparation" },
  ssb: { slug: "ssb", title: "SSB Preparation" },
};

const academic = [courses.nda, courses.cds];

const members = [
  {
    name: "Kalpana",
    portrait: { width: 1205, height: 1305, faceY: 0.27 },
    role: "Mathematics & Quantitative Aptitude",
    category: "Academic Faculty",
    subjects: ["Mathematics", "Quantitative Aptitude"],
    qualification: "B.E. Mechanical & M.E. Thermal",
    experience: "15+ years guiding defence aspirants",
    strengths: "Concept clarity, shortcut methods & speed problem-solving for NDA & CDS examinations.",
    quote: "Making Mathematics logical, simple and high-scoring for every serious defence aspirant.",
    courses: academic,
  },
  {
    name: "Pulkit",
    portrait: { width: 941, height: 1672, faceY: 0.38 },
    role: "English Language & Communication",
    category: "Academic Faculty",
    subjects: ["English Language", "Communication"],
    qualification: "B.Ed. & M.A. English (Linguistics)",
    experience: "9+ years guiding defence aspirants",
    strengths: "Grammar precision, vocabulary retention, comprehension & exam-oriented fluency.",
    quote: "Building accuracy, confidence and commanding fluency over English for written and SSB.",
    courses: academic,
  },
  {
    name: "Mansimran",
    portrait: { width: 1109, height: 1418, faceY: 0.31 },
    role: "GAT – Science (Physics, Chemistry & Biology)",
    category: "Academic Faculty",
    subjects: ["Physics", "Chemistry", "Biology"],
    qualification: "B.Ed. & M.Sc. (Chemistry)",
    experience: "8+ years guiding defence aspirants",
    strengths: "Conceptual science explanations, practical applications & rapid MCQ elimination methods.",
    quote: "Making science intuitive, understandable and directly connected to daily life examples.",
    courses: academic,
  },
  {
    name: "Neha",
    portrait: { width: 1295, height: 1214, faceY: 0.42 },
    role: "GAT – Humanities & Current Affairs",
    category: "Academic Faculty",
    subjects: ["History", "Geography", "Polity", "Current Affairs"],
    qualification: "B.Ed. & M.A. (Economics) • SSB Recommended",
    experience: "7+ years guiding defence aspirants",
    strengths: "History, Geography, Polity, Defence awareness & strategic Current Affairs connections.",
    quote: "Connecting factual knowledge with current events to make learning impactful and memorable.",
    courses: academic,
  },
  {
    name: "Lt Col KVS (Retd)",
    portrait: { width: 1048, height: 1501, faceY: 0.36 },
    role: "SSB Psychologist · Psychology Wing",
    category: "Defence Services",
    subjects: ["Psychological Assessment", "TAT / WAT / SRT", "Self-awareness"],
    qualification: "2 years at SSB • Ex-Psychologist",
    experience: "Assessed 2,700+ SSB candidates",
    strengths: "Psychological assessment, TAT/WAT/SRT analysis, self-awareness & candidate diagnosis.",
    quote: "Helping aspirants understand psychological assessment and develop genuine self-awareness.",
    bio: "Lt Col KVS (Retd) brings two years of experience as a Psychologist at the Services Selection Board, having assessed approximately 2,700+ candidates. As part of WAARR’s SSB guidance team, he draws on this experience to help aspirants understand the psychological assessment process, develop self-awareness and identify areas for improvement.",
    courses: [courses.ssb],
  },
  {
    name: "Col Rajat Kumar (Retd)",
    portrait: { width: 1110, height: 1417, faceY: 0.27 },
    role: "Group Testing Officer · GTO Wing",
    category: "Defence Services",
    subjects: ["Group Tasks", "Practical Leadership", "Teamwork"],
    qualification: "4 years at SSB • Ex-GTO Trainer",
    experience: "Assessed 1,500+ SSB candidates",
    strengths: "Teamwork dynamics, practical leadership, obstacle tactics & proactive participation.",
    quote: "Guiding aspirants in teamwork, practical leadership and confident participation in tasks.",
    bio: "Col Rajat Kumar (Retd) served for four years as a Group Testing Officer at the Services Selection Board, assessing more than 1,500 candidates. He subsequently served as an instructor responsible for training GTOs, bringing experience in both candidate assessment and assessor training. At WAARR, he draws on this background to guide aspirants in teamwork, practical leadership and effective participation in group tasks.",
    courses: [courses.ssb],
  },
  {
    name: "Col RD Bhatia (Retd)",
    portrait: { width: 977, height: 1610, faceY: 0.25 },
    role: "Interviewing Officer · Interview Wing",
    category: "Defence Services",
    subjects: ["Personal Interview", "PIQ Preparation", "Communication"],
    qualification: "6+ years at SSB • Ex-Interviewing Officer",
    experience: "Assessed 3,500+ SSB candidates",
    strengths: "PIQ deconstruction, structured communication, interview authenticity & answer clarity.",
    quote: "Helping aspirants communicate with clarity and approach interviews with true authenticity.",
    bio: "Col RD Bhatia (Retd) brings over six years of experience as an SSB Interviewing Officer, having assessed more than 3,500+ candidates. His extensive assessment experience strengthens WAARR’s interview guidance, helping aspirants reflect on their experiences, communicate with clarity and approach the personal interview with confidence and authenticity.",
    courses: [courses.ssb],
  },
  {
    name: "Sqn Ldr Neha Melkani (Retd.)",
    portrait: { width: 941, height: 1672, faceY: 0.3 },
    role: "Aeronautical Engineer & IAF Veteran",
    category: "Defence Services",
    subjects: ["Leadership", "Communication", "Interview Readiness"],
    qualification: "Ex-IAF (10 yrs) • M.Tech (Gold Medalist) • MBA • IIM-V",
    experience: "10 years of distinguished IAF service",
    strengths: "Leadership presence, self-awareness, communication, interview readiness & empowering women aspirants.",
    quote: "Leadership is not about being given a place at the table — it is about having the courage, competence and character to create your own.",
    bio: "Sqn Ldr Neha Melkani (Retd.) is an Aeronautical Engineering Officer and former IAF officer with 10 years of distinguished service. A Gold Medalist in M.Tech with an MBA and IIM Visakhapatnam executive credentials, she mentors defence aspirants in confidence, leadership presence, communication and SSB interview readiness.",
    courses: [courses.ssb],
  },
];

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const faculty = members.map(member => {
  const slug = slugify(member.name);
  return {
    ...member,
    slug,
    image: `/images/faculty/${slug}.png`,
    initials: member.name.split(" ").map(part => part[0]).join(""),
    introduction: member.bio ?? `${member.name} teaches ${member.role} at WAARR, with ${member.experience.toLowerCase()}. ${member.strengths}`,
    approach: [
      { title: "Qualifications", description: member.qualification },
      { title: "Experience", description: member.experience },
      { title: "Teaching strengths", description: member.strengths },
    ],
  };
});

// Returns a CSS object-position that keeps the face at `target` (fraction of
// the frame height from the top) when the portrait is object-cover'd into a
// box whose height/width ratio is `ratio`.
export function facePosition(member, ratio, target = 0.4) {
  const { width, height, faceY } = member.portrait;
  const scale = height / width;
  if (scale <= ratio) return "50% 50%";
  const offset = (faceY * scale - target * ratio) / (scale - ratio);
  return `50% ${Math.round(Math.min(1, Math.max(0, offset)) * 100)}%`;
}

export function getFaculty(slug) {
  return faculty.find(member => member.slug === slug);
}
