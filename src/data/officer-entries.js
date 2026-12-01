// Source: WAARR Defence Officer Entries 2026–2028 master calendar (compiled 27 Oct 2026).
// Only UPSC dates are official. Update this file when new notifications are published.
export const calendarCompiledOn = "27 October 2026";

export const certainty = {
  official: { label: "Official UPSC date", tone: "bg-[#e6f2ea] text-[#1f6b3a]" },
  reported: { label: "Reported notice", tone: "bg-[#eef1f8] text-[#334a7d]" },
  typical: { label: "Typical pattern", tone: "bg-[#fbf1e3] text-[#86531a]" },
  estimate: { label: "Estimate", tone: "bg-[#f3eef0] text-[#6b5560]" },
};

export const upscDates = {
  "I 2027": { notification: "02 Dec 2026", closes: "22 Dec 2026", exam: "11 Apr 2027", result: "May–Jun 2027 (est.)", boards: "Jun–Oct 2027 (est.)" },
  "II 2027": { notification: "12 May 2027", closes: "01 Jun 2027", exam: "19 Sep 2027", result: "Oct–Nov 2027 (est.)", boards: "Jan–May 2028 (est.)" },
};

export const entryRoutes = [
  {
    exam: "NDA", slug: "nda", name: "National Defence Academy", who: "After Class 12",
    about: "Join the Army, Navy or Air Force as an officer cadet straight after school.",
    steps: [["Written exam", "UPSC NDA exam: Maths and General Ability (English & GK)"], ["Interview", "SSB interview, 5 days (AFSB for the Air Force)"], ["Final selection", "Medical test and merit list, then training at NDA"]],
    date: `Next exam: ${upscDates["I 2027"].exam}`, href: "/courses/nda",
  },
  {
    exam: "CDS", slug: "cds", name: "Combined Defence Services", who: "For graduates",
    about: "Join the Army (IMA or OTA), Navy (INA) or Air Force Academy after your degree.",
    steps: [["Written exam", "UPSC CDS exam: English, GK and Maths (OTA has no Maths paper)"], ["Interview", "SSB interview, 5 days (AFSB for the Air Force Academy)"], ["Final selection", "Medical test and merit list, then academy training"]],
    date: `Next exam: ${upscDates["I 2027"].exam}`, href: "/courses/cds",
  },
  {
    exam: "AFCAT", slug: "afcat", name: "Air Force Common Admission Test", who: "For graduates",
    about: "Join the Air Force as an officer in the Flying or Ground Duty branches.",
    steps: [["Written exam", "AFCAT online exam, held twice a year"], ["Interview", "AFSB: the Air Force Selection Board, similar to the SSB"], ["Final selection", "Medical test and merit list, then Air Force Academy"]],
    date: "Next exam: Jan–Feb 2027 (expected)", href: "/courses/afcat",
  },
  {
    exam: "ACC", slug: "acc", name: "Army Cadet College", who: "For serving soldiers",
    about: "A route for serving Army personnel to become commissioned officers.",
    steps: [["Written exam", "ACC entrance exam, after nomination by your unit"], ["Interview", "SSB interview, 5 days"], ["Final selection", "Merit list, then training at ACC"]],
    date: "Dates are announced through your unit", href: "/courses/acc",
  },
  {
    exam: "Direct entry", name: "Entries with no written exam", who: "Engineers, NCC, law graduates",
    about: "TGC, SSC Tech, TES, NCC Special Entry, JAG and Navy SSC skip the written exam.",
    steps: [["Shortlisting", "Selected on degree marks, NCC certificate, or JEE Main / CLAT / GATE score"], ["Interview", "SSB or AFSB interview, 5 days"], ["Final selection", "Medical test and merit list, then training"]],
    date: "See dates in the entry calendar", href: "/defence/calendar",
  },
];

const step = (name, detail) => ({ name, detail });
const finalSteps = [
  step("Medical examination", "Recommended candidates go through a service medical board. Fitness is confirmed separately from the board result."),
  step("Final merit and joining", "The merit list depends on vacancies and medical fitness. Joining instructions follow for the academy course."),
];

export const ssbBoard = [
  step("Day 1 · Stage I screening", "Officer Intelligence Rating (OIR) tests and the Picture Perception & Discussion Test (PPDT). Only screened-in candidates continue."),
  step("Days 2–4 · Stage II testing", "Psychological tests (TAT, WAT, SRT, Self-Description), Group Testing Officer (GTO) tasks and the personal interview."),
  step("Day 5 · Conference", "The board assesses each candidate together. Recommendation is usually announced on the final day."),
];

export const selectionProcess = {
  nda: {
    route: "UPSC written exam, then SSB / AFSB",
    eligibility: "10+2. Physics, Chemistry and Mathematics are required for the Air Force and Naval wings. Age and other conditions as per the UPSC notice.",
    stages: [
      step("UPSC notification and application", "NDA & NA is held twice a year. Apply online on the UPSC portal within the notified window."),
      step("Written exam (UPSC)", "Mathematics and General Ability Test (English and general knowledge)."),
      step("Written result", "Qualified candidates are called for SSB (AFSB for Air Force preferences) and choose their board dates."),
      step("SSB interview · 5 days", "Stage I screening, Stage II psychological, group and interview assessment, then the conference."),
      ...finalSteps,
    ],
    dates: [
      { cycle: "NDA I 2027", notification: upscDates["I 2027"].notification, closes: upscDates["I 2027"].closes, exam: upscDates["I 2027"].exam },
      { cycle: "NDA II 2027", notification: upscDates["II 2027"].notification, closes: upscDates["II 2027"].closes, exam: upscDates["II 2027"].exam },
    ],
  },
  cds: {
    route: "UPSC written exam, then SSB / AFSB",
    eligibility: "Graduates. IMA: graduate men. INA: engineering degree. Air Force Academy: graduate with 10+2 Physics & Mathematics, or BE/BTech. OTA: graduate men and women (SSC).",
    stages: [
      step("UPSC notification and application", "CDS is held twice a year. Choose your academy preferences (IMA, INA, AFA, OTA) when applying."),
      step("Written exam (UPSC)", "IMA, INA and AFA: English, General Knowledge and Elementary Mathematics. OTA: English and General Knowledge only."),
      step("Written result", "Service-specific cut-offs apply. Qualified candidates are called for SSB, or AFSB for the Air Force Academy."),
      step("SSB interview · 5 days", "Stage I screening, Stage II psychological, group and interview assessment, then the conference."),
      ...finalSteps,
    ],
    dates: [
      { cycle: "CDS I 2027", notification: upscDates["I 2027"].notification, closes: upscDates["I 2027"].closes, exam: upscDates["I 2027"].exam },
      { cycle: "CDS II 2027", notification: upscDates["II 2027"].notification, closes: upscDates["II 2027"].closes, exam: upscDates["II 2027"].exam },
    ],
  },
  afcat: {
    route: "AFCAT written exam, then AFSB",
    eligibility: "Graduates or engineering graduates, with branch-specific subjects, marks and age limits. NCC Air Wing 'C' holders (Flying) and eligible GATE-qualified technical graduates have entries without the AFCAT exam.",
    stages: [
      step("AFCAT notification", "Advertised twice a year, usually around June and December. Branches: Flying, Ground Duty (Technical) and Ground Duty (Non-Technical)."),
      step("AFCAT online exam", "Required for Flying and Ground Duty entries. NCC Special Entry (Flying) and the GATE score entry go directly to AFSB after shortlisting."),
      step("Air Force Selection Board (AFSB)", "A board similar to the SSB, with Stage I screening and Stage II testing. Flying candidates also take a pilot aptitude test."),
      ...finalSteps,
    ],
    dates: [
      { cycle: "AFCAT 1/2027", notification: "Nov–Dec 2026 (typical)", closes: "~3–4 weeks after opening", exam: "Jan–Feb 2027 (typical)" },
      { cycle: "AFCAT 2/2027", notification: "May–Jun 2027 (typical)", closes: "~3–4 weeks after opening", exam: "Aug 2027 (typical)" },
    ],
  },
  acc: {
    route: "Internal written exam, then SSB",
    eligibility: "Eligible serving Army personnel only. This is not a civilian entry; nominations go through the unit chain.",
    stages: [
      step("Unit nomination", "Eligibility and nomination are controlled through unit and Army channels."),
      step("ACC written entrance", "An internal written exam for nominated personnel."),
      step("SSB interview · 5 days", "Candidates shortlisted on the written exam attend the SSB."),
      step("Internal merit and course", "Merit and course sequence are announced through Army channels."),
    ],
    dates: [],
  },
  "ncc-entry": {
    route: "No service written exam · direct SSB / AFSB after shortlisting",
    eligibility: "Graduates holding the NCC 'C' certificate of the relevant wing. Each service runs its own NCC entry with separate criteria.",
    stages: [
      step("Army NCC Special Entry (men and women)", "Graduation + NCC 'C' certificate. Shortlisted on NCC and academics, then SSB, medical and OTA training."),
      step("Air Force NCC Special Entry (Flying)", "NCC Air Wing Senior Division 'C'. Applied through the AFCAT notice but exempt from the AFCAT exam; direct AFSB."),
      step("Navy NCC Entry", "Graduate + NCC 'C' (Naval wing) as specified. No separate Navy written exam on the direct NCC route; SSB after shortlisting."),
      ...finalSteps,
    ],
    dates: [
      { cycle: "Army NCC Special Entry · next course", notification: "Jan–Feb or Jul–Aug 2027 (typical)", closes: "~1 month after opening", exam: "No written exam" },
      { cycle: "Air Force NCC Special Entry (Flying)", notification: "With AFCAT 1/2027 · Nov–Dec 2026 (typical)", closes: "As per AFCAT notice", exam: "No AFCAT exam" },
    ],
  },
  ssb: {
    route: "5-day Services Selection Board (AFSB for the Air Force)",
    eligibility: "Candidates who have cleared the NDA, CDS or AFCAT written exam, and candidates shortlisted on direct entries such as TGC, TES, SSC Tech, NCC Special Entry, JAG, Navy SSC and Navy 10+2 B.Tech.",
    stages: [...ssbBoard, ...finalSteps],
    note: "SSB recommendation is not final selection. Medical fitness, merit and vacancies decide joining.",
    dates: [],
  },
  "in-service-guidance": {
    route: "Internal serving-personnel routes (ACC, SCO, PC(SL))",
    eligibility: "Eligible serving personnel only, as notified through unit and Army channels.",
    stages: [
      step("Eligibility and nomination", "Schemes and timelines are notified internally and are not publicly scheduled."),
      step("Written test or assessment", "As prescribed for the scheme, such as the ACC written entrance."),
      step("Board or interview", "Not every internal scheme uses the standard 5-day civilian SSB."),
      step("Internal merit and course", "Announced through the service."),
    ],
    dates: [],
  },
};
selectionProcess["ssb-mock-assessments"] = selectionProcess.ssb;

// Expired application cycles are kept out of the calendar; SSB-stage cycles are listed separately.
export const calendarGroups = [
  {
    title: "UPSC written-exam entries",
    description: "NDA & NA and CDS. Notification, application and exam dates are from the official UPSC calendar.",
    rows: [
      { entry: "NDA & NA I 2027", service: "Army · Navy · Air Force", eligibility: "10+2 (PCM for Navy and Air Force wings)", written: "UPSC written", applications: `${upscDates["I 2027"].notification} – ${upscDates["I 2027"].closes}`, exam: upscDates["I 2027"].exam, board: upscDates["I 2027"].boards, certainty: "official" },
      { entry: "CDS I 2027 (IMA · INA · AFA · OTA)", service: "Army · Navy · Air Force", eligibility: "Graduates; academy-specific degree rules", written: "UPSC written", applications: `${upscDates["I 2027"].notification} – ${upscDates["I 2027"].closes}`, exam: upscDates["I 2027"].exam, board: upscDates["I 2027"].boards, certainty: "official" },
      { entry: "NDA & NA II 2027", service: "Army · Navy · Air Force", eligibility: "10+2 (PCM for Navy and Air Force wings)", written: "UPSC written", applications: `${upscDates["II 2027"].notification} – ${upscDates["II 2027"].closes}`, exam: upscDates["II 2027"].exam, board: upscDates["II 2027"].boards, certainty: "official" },
      { entry: "CDS II 2027 (IMA · INA · AFA · OTA)", service: "Army · Navy · Air Force", eligibility: "Graduates; academy-specific degree rules", written: "UPSC written", applications: `${upscDates["II 2027"].notification} – ${upscDates["II 2027"].closes}`, exam: upscDates["II 2027"].exam, board: upscDates["II 2027"].boards, certainty: "official" },
    ],
  },
  {
    title: "Air Force · AFCAT entries",
    description: "Flying, Ground Duty (Technical) and Ground Duty (Non-Technical). NCC and GATE entries are notified with AFCAT but skip the AFCAT exam.",
    rows: [
      { entry: "AFCAT 1/2027", service: "Indian Air Force", eligibility: "Graduate / engineering, branch-specific", written: "AFCAT written", applications: "Nov–Dec 2026", exam: "Jan–Feb 2027", board: "AFSB Mar–Jun 2027 (est.)", certainty: "typical" },
      { entry: "NCC Special Entry (Flying) & GATE entry · cycle 1", service: "Indian Air Force", eligibility: "NCC Air Wing 'C' / qualifying GATE score", written: "No AFCAT exam", applications: "Nov–Dec 2026", exam: "—", board: "AFSB Mar–Jun 2027 (est.)", certainty: "typical" },
      { entry: "AFCAT 2/2027", service: "Indian Air Force", eligibility: "Graduate / engineering, branch-specific", written: "AFCAT written", applications: "May–Jun 2027", exam: "Aug 2027", board: "AFSB Sep–Dec 2027 (est.)", certainty: "typical" },
      { entry: "NCC Special Entry (Flying) & GATE entry · cycle 2", service: "Indian Air Force", eligibility: "NCC Air Wing 'C' / qualifying GATE score", written: "No AFCAT exam", applications: "May–Jun 2027", exam: "—", board: "AFSB Sep–Dec 2027 (est.)", certainty: "typical" },
    ],
  },
  {
    title: "Army · direct-SSB entries",
    description: "No Army written exam. Candidates are shortlisted on marks or an external exam, then go to SSB.",
    rows: [
      { entry: "10+2 TES-57", service: "Indian Army", eligibility: "10+2 PCM + JEE Main 2026", written: "JEE Main required", applications: "14 Oct – 12 Nov 2026", exam: "—", board: "SSB ~Jan–Apr 2027 (est.)", certainty: "reported" },
      { entry: "SSC Technical (men and women)", service: "Indian Army", eligibility: "Engineering degree in notified streams", written: "Degree-marks shortlist", applications: "Jan–Mar 2027", exam: "—", board: "SSB Apr–Jul 2027 (est.)", certainty: "typical" },
      { entry: "NCC Special Entry · next course (men and women)", service: "Indian Army", eligibility: "Graduation + NCC 'C' certificate", written: "NCC & academics shortlist", applications: "Jan–Feb or Jul–Aug 2027", exam: "—", board: "SSB ~2–5 months after form (est.)", certainty: "typical" },
      { entry: "JAG · next course", service: "Indian Army", eligibility: "LLB + valid CLAT PG score", written: "CLAT PG required", applications: "Jan–Feb or Jul–Aug 2027", exam: "—", board: "SSB ~3–5 months after form (est.)", certainty: "typical" },
      { entry: "TGC-146 (Jan 2028 course)", service: "Indian Army", eligibility: "Engineering graduates in notified streams", written: "Engineering-marks shortlist", applications: "Apr–Jun 2027", exam: "—", board: "SSB ~Aug–Oct 2027 (est.)", certainty: "typical" },
      { entry: "10+2 TES · next cycle", service: "Indian Army", eligibility: "10+2 PCM + JEE Main", written: "JEE Main required", applications: "May–Jul 2027", exam: "—", board: "SSB ~Sep–Dec 2027 (est.)", certainty: "typical" },
    ],
  },
  {
    title: "Navy · direct-SSB entries",
    description: "No separate Navy written exam. Shortlisting on degree marks, JEE Main rank or NCC criteria, then SSB.",
    rows: [
      { entry: "10+2 B.Tech Cadet Entry", service: "Indian Navy", eligibility: "10+2 PCM + JEE Main rank", written: "JEE Main required", applications: "Nov–Dec 2026 / May–Jun 2027", exam: "—", board: "SSB ~2–4 months after form (est.)", certainty: "typical" },
      { entry: "SSC Officer · Executive, Pilot, ATC, Logistics, Engineering, Electrical, Naval Constructor, Education, IT", service: "Indian Navy", eligibility: "Graduate / BE / BTech / PG / MBA, branch-specific", written: "Degree-marks / CGPA shortlist", applications: "Jan–Mar or Jul–Sep 2027", exam: "—", board: "SSB ~2–6 months after form (est.)", certainty: "typical" },
      { entry: "NCC Naval Entry", service: "Indian Navy", eligibility: "Graduate + NCC 'C' (Naval wing)", written: "NCC & academics shortlist", applications: "As advertised", exam: "—", board: "SSB before course intake", certainty: "estimate" },
    ],
  },
  {
    title: "Related and internal routes",
    description: "Listed for clarity. These are not standard civilian SSB applications.",
    rows: [
      { entry: "Coast Guard Assistant Commandant (GD / Technical)", service: "Indian Coast Guard", eligibility: "Graduate / engineering, per batch", written: "CGCAT written", applications: "Jan–Feb or Jun–Jul (historical)", exam: "After applications", board: "PSB then FSB (not an SSB)", certainty: "typical" },
      { entry: "ACC · Army Cadet College", service: "Indian Army", eligibility: "Eligible serving Army personnel only", written: "Internal ACC written", applications: "Through unit channels", exam: "Varies", board: "SSB after written shortlist", certainty: "estimate" },
      { entry: "SCO / PC(SL) internal routes", service: "Indian Army", eligibility: "Eligible serving personnel only", written: "As per internal scheme", applications: "Internal notice", exam: "Internal notice", board: "Board / interview as applicable", certainty: "estimate" },
    ],
  },
];

export const boardStageCycles = [
  { entry: "Army TGC-145 (Jul 2027 IMA)", status: "Applications closed 29 Oct 2026. Shortlisting on engineering marks.", board: "SSB ~Dec 2026 – Mar 2027 (est.)" },
  { entry: "Army NCC Special Entry 125 (Apr 2027 OTA)", status: "Applications closed. Shortlisted candidates select SSB dates on the Army portal.", board: "SSB Oct 2026 – Jan 2027 (reported)" },
  { entry: "Army JAG-125 (Apr 2027 OTA)", status: "Applications closed 17 Aug 2026. Shortlisting on CLAT PG.", board: "SSB Nov – Dec 2026 (reported)" },
];

export const officialPortals = [
  ["UPSC exam calendar", "https://www.upsc.gov.in/examinations/exam-calendar"],
  ["Join Indian Army", "https://joinindianarmy.nic.in/"],
  ["Join Indian Navy", "https://www.joinindiannavy.gov.in/"],
  ["Indian Air Force careers", "https://www.careerairforce.gov.in/"],
  ["AFCAT application", "https://afcat.edcil.co.in/"],
  ["Indian Coast Guard recruitment", "https://indiancoastguard.gov.in/recruitment"],
];
