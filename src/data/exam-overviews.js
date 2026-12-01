import { upscDates } from "./officer-entries";

// Exam patterns follow recent UPSC and IAF notices. Recheck each new notification before updating.
const ssbRows = [["Day 1", "Screening: OIR test + PPDT"], ["Days 2–4", "Psychological tests"], ["Days 2–4", "GTO group tasks"], ["Days 2–4", "Personal interview"], ["Day 5", "Conference and result"]];

export const examOverviews = {
  nda: {
    eyebrow: "What is NDA",
    title: "National Defence Academy exam",
    intro: "UPSC holds the NDA & NA exam twice a year. It is the route into the Army, Navy and Air Force for students who have finished, or are about to finish, Class 12.",
    facts: [
      ["What NDA offers", "Three years of residential training at the National Defence Academy, Khadakwasla (Pune), followed by a year at your service academy: IMA, INA or the Air Force Academy. You graduate as a commissioned officer."],
      ["Who can apply", "Unmarried men and women aged 16½ to 19½ who have passed, or are appearing in, Class 12. Army wing: any stream. Air Force and Navy wings, and the Naval Academy entry: Physics, Chemistry and Mathematics."],
      ["Exam schedule", `Twice a year. NDA I 2027: notification ${upscDates["I 2027"].notification}, exam ${upscDates["I 2027"].exam}. NDA II 2027: notification ${upscDates["II 2027"].notification}, exam ${upscDates["II 2027"].exam}. Qualified candidates are called for a 5-day SSB.`],
      ["Career path", "A permanent commission as a Lieutenant (Army), Sub Lieutenant (Navy) or Flying Officer (Air Force), with a full career path, promotions and pension."],
    ],
    structureTitle: "NDA written exam structure",
    structureIntro: "Two multiple-choice papers worth 900 marks, then a 900-mark SSB. Wrong answers lose marks.",
    papers: [
      { name: "Paper I · Mathematics", summary: "300 marks · 120 questions", rows: [["Duration", "2½ hours"], ["Marks per question", "+2.5"], ["Wrong answer", "−0.83"], ["Key topics", "Algebra, trigonometry, calculus, statistics"], ["Level", "Class 11–12"]] },
      { name: "Paper II · General Ability Test", summary: "600 marks · 150 questions", rows: [["Duration", "2½ hours"], ["Marks per question", "+4"], ["Wrong answer", "−1.33"], ["Sections", "English (200) and General Knowledge (400)"], ["GK covers", "Physics, chemistry, general science, history, geography, current events"]] },
      { name: "SSB interview", summary: "900 marks · 5 days", rows: ssbRows },
    ],
    note: ["Marking scheme:", "Unanswered questions score zero. Final merit adds written and SSB marks (out of 1,800) for candidates who are recommended and medically fit."],
  },
  cds: {
    eyebrow: "What is CDS",
    title: "Combined Defence Services exam",
    intro: "UPSC holds the CDS exam twice a year for graduates. Each academy has its own eligibility rules and papers, so choose your academy preferences carefully.",
    facts: [
      ["What CDS offers", "Officer training at the Indian Military Academy (Dehradun), Indian Naval Academy (Ezhimala) or Air Force Academy (Dundigal) for a permanent commission, or at the Officers Training Academy (Chennai) for a Short Service Commission."],
      ["Who can apply", "IMA and OTA: any graduate. INA: engineering graduates. Air Force Academy: graduates with Physics and Mathematics in Class 12, or BE/BTech. Final-year students can apply. Age limits (roughly 19 to 25) and gender eligibility differ by academy."],
      ["Exam schedule", `Twice a year. CDS I 2027: notification ${upscDates["I 2027"].notification}, exam ${upscDates["I 2027"].exam}. CDS II 2027: notification ${upscDates["II 2027"].notification}, exam ${upscDates["II 2027"].exam}. Qualified candidates are called for SSB, or AFSB for the Air Force Academy.`],
      ["Career path", "IMA, INA and AFA lead to a permanent commission. OTA leads to a Short Service Commission of 10 years, extendable to 14, with options to seek a permanent commission."],
    ],
    structureTitle: "CDS written exam structure",
    structureIntro: "Three papers of 100 marks each. OTA candidates take only English and General Knowledge. Wrong answers lose one-third of the question's marks.",
    papers: [
      { name: "English", summary: "100 marks · 120 questions", rows: [["Duration", "2 hours"], ["Wrong answer", "−⅓ of the marks"], ["Covers", "Grammar, vocabulary, comprehension"], ["Taken by", "All academies"]] },
      { name: "General Knowledge", summary: "100 marks · 120 questions", rows: [["Duration", "2 hours"], ["Wrong answer", "−⅓ of the marks"], ["Covers", "Current affairs, history, geography, polity, science"], ["Taken by", "All academies"]] },
      { name: "Elementary Mathematics", summary: "100 marks · 100 questions", rows: [["Duration", "2 hours"], ["Wrong answer", "−⅓ of the marks"], ["Covers", "Arithmetic, algebra, geometry, trigonometry, statistics"], ["Taken by", "IMA, INA and AFA only"]] },
      { name: "SSB interview", summary: "5 days", rows: ssbRows },
    ],
    note: ["Total marks:", "IMA, INA and AFA: 300 written + 300 SSB = 600. OTA: 200 written + 200 SSB = 400. Final merit is for candidates who are recommended and medically fit."],
  },
  afcat: {
    eyebrow: "What is AFCAT",
    title: "Air Force Common Admission Test",
    intro: "The Indian Air Force holds AFCAT twice a year for graduates who want to join as officers in the Flying or Ground Duty branches.",
    facts: [
      ["What AFCAT offers", "Officer training at the Air Force Academy, Dundigal (Hyderabad), leading to a commission in the Flying, Ground Duty (Technical) or Ground Duty (Non-Technical) branch."],
      ["Who can apply", "Men and women graduates. Flying: 20 to 24 years, with Physics and Mathematics in Class 12. Ground Duty: 20 to 26 years. Each branch sets its own degree subjects and minimum marks."],
      ["Exam schedule", "Advertised around June and December. AFCAT 1/2027: notification expected Nov–Dec 2026, exam Jan–Feb 2027. Shortlisted candidates attend the Air Force Selection Board (AFSB)."],
      ["Career path", "Commission as a Flying Officer. Most AFCAT entries are a Short Service Commission; permanent commission depends on the branch and current policy."],
    ],
    structureTitle: "AFCAT exam structure",
    structureIntro: "One online paper for all candidates, plus an engineering test for Ground Duty (Technical). Wrong answers lose 1 mark.",
    papers: [
      { name: "AFCAT online exam", summary: "300 marks · 100 questions", rows: [["Duration", "2 hours"], ["Marks per question", "+3"], ["Wrong answer", "−1"], ["Sections", "General awareness, English, numerical ability, reasoning and military aptitude"]] },
      { name: "EKT · Ground Duty (Technical) only", summary: "150 marks · 50 questions", rows: [["Duration", "45 minutes"], ["Marks per question", "+3"], ["Wrong answer", "−1"], ["Subjects", "Mechanical, computer science, or electrical and electronics engineering"]] },
      { name: "AFSB", summary: "5 days", rows: [["Day 1", "Screening: OIR test + PPDT"], ["Days 2–4", "Psychological tests, group tasks, interview"], ["Flying branch", "Pilot aptitude test (CPSS)"], ["Day 5", "Conference and result"]] },
    ],
    note: ["Exam-free entries:", "NCC Special Entry (Flying) and the GATE-score entry skip the AFCAT exam and go straight to AFSB after shortlisting."],
  },
};
