/**
 * Central mock dataset for the Isnora IELTS marketing site.
 * Every section imports from here so copy + numbers stay consistent.
 */

export type ProgramCategory = "english" | "healthcare" | "counseling";

export const BRAND = {
  name: "Isnora IELTS",
  tagline: "Open Your Global Opportunities",
  phone: "+91 84488 41704",
  email: "hello@foreignprep.com",
  address:
    "4th Floor, Levels Building, 18th Cross Road, Sector 3, HSR Layout, Bengaluru, Karnataka 560102",
  whatsapp: "+91 84488 41704",
};

export const TRUST_STATS = [
  { value: "5K+", label: "Students trained", detail: "across 67 cohorts" },
  { value: "95%", label: "Score-target hit rate", detail: "within 2 attempts" },
  { value: "1", label: "Avg. IELTS band gain", detail: "in 6 weeks" },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type MegaMenuItem = {
  label: string;
  href: string;
  description: string;
  meta?: string;
};

export type MegaMenuColumn = {
  heading: string;
  items: MegaMenuItem[];
};

export type NavLink = {
  label: string;
  href: string;
  columns?: MegaMenuColumn[];
  promo?: { title: string; body: string; cta: string };
};

export const NAV_LINKS: NavLink[] = [
  {
    label: "Test Prep",
    href: "#programs",
    columns: [
      {
        heading: "Exams we coach",
        items: [
          {
            label: "IELTS",
            href: "#programs",
            description: "Academic & General Training",
            meta: "Band 8+ track",
          },
          {
            label: "DHA",
            href: "#programs",
            description: "Dubai Health Authority licensing exam",
            meta: "Healthcare",
          },
          {
            label: "Prometric",
            href: "#programs",
            description: "Gulf healthcare licensing exams",
            meta: "Healthcare",
          },
        ],
      },
    ],
    promo: {
      title: "Free diagnostic test",
      body: "Three questions, instant band estimate and a study plan built around your weak sections.",
      cta: "Try the diagnostic",
    },
  },
  {
    label: "Services",
    href: "#callback",
    columns: [
      {
        heading: "What we offer",
        items: [
          {
            label: "AI practice tests",
            href: "#callback",
            description: "Adaptive, full-length, exam-timed",
            meta: "120+ tests",
          },
          {
            label: "SOP & LOR review",
            href: "#callback",
            description: "Two editing rounds per document",
            meta: "48h turnaround",
          },
          {
            label: "Business communication",
            href: "#callback",
            description: "Professional speaking and writing for the workplace",
            meta: "Workplace English",
          },
        ],
      },
    ],
    promo: {
      title: "Talk to a counsellor",
      body: "A 30-minute call covering your profile, budget and a realistic intake plan. No charge.",
      cta: "Book free counseling",
    },
  },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#faq" },
];

/* ------------------------------------------------------------------ */
/* Programs                                                            */
/* ------------------------------------------------------------------ */

export type CurriculumModule = {
  week: string;
  title: string;
  points: string[];
};

export type Program = {
  id: string;
  exam: string;
  category: ProgramCategory;
  badge: string;
  tone: "brand" | "blue" | "green" | "amber" | "violet";
  title: string;
  summary: string;
  targetScore: string;
  duration: string;
  mockTests: number;
  liveHours: number;
  priceFrom: number;
  seatsLeft: number;
  deliverables: string[];
  curriculum: CurriculumModule[];
};

export const PROGRAMS: Program[] = [
  {
    id: "ielts-intensive",
    exam: "IELTS",
    category: "english",
    badge: "Most enrolled",
    tone: "brand",
    title: "IELTS Band 8 Intensive",
    summary:
      "Daily live classes across all four modules with criterion-wise feedback on every writing and speaking submission.",
    targetScore: "Band 7.5 – 8.5",
    duration: "8 weeks",
    mockTests: 16,
    liveHours: 64,
    priceFrom: 5900,
    seatsLeft: 7,
    deliverables: [
      "Band-wise diagnostic and weekly progress report",
      "Unlimited AI evaluation on Writing Task 1 & 2",
      "Two recorded speaking mocks with examiner notes",
      "Section strategy playbooks for Reading & Listening",
    ],
    curriculum: [
      {
        week: "Week 1–2",
        title: "Diagnostics and foundations",
        points: [
          "Full-length baseline test with band breakdown",
          "Listening: map, form and multiple-choice patterns",
          "Reading: skimming, scanning and True/False/Not Given logic",
        ],
      },
      {
        week: "Week 3–4",
        title: "Writing under the band descriptors",
        points: [
          "Task 1 data description: trends, comparisons, process diagrams",
          "Task 2 essay frames for opinion, discussion and problem-solution",
          "Lexical resource and cohesion drills graded by AI",
        ],
      },
      {
        week: "Week 5–6",
        title: "Speaking fluency and pronunciation",
        points: [
          "Part 2 cue-card bank with 90-second recordings",
          "Part 3 abstract discussion and paraphrasing practice",
          "Pronunciation clinics on stress, linking and intonation",
        ],
      },
      {
        week: "Week 7–8",
        title: "Exam simulation",
        points: [
          "Four timed full mocks in real test conditions",
          "Error-log review and targeted re-practice",
          "Test-day logistics, pacing and stamina plan",
        ],
      },
    ],
  },
  {
    id: "dha-licensing",
    exam: "DHA",
    category: "healthcare",
    badge: "Healthcare",
    tone: "blue",
    title: "DHA Licensing Exam Prep",
    summary:
      "Specialty-wise MCQ practice for nurses, pharmacists, doctors and allied health professionals preparing for the Dubai Health Authority licensing exam.",
    targetScore: "First-attempt pass",
    duration: "6 weeks",
    mockTests: 10,
    liveHours: 36,
    priceFrom: 5900,
    seatsLeft: 10,
    deliverables: [
      "Specialty-wise MCQ bank with explained answers",
      "Clinical scenario and case-based question practice",
      "Eligibility, DataFlow and Sheryan application guidance",
      "Timed full-length mocks with topic-wise score report",
    ],
    curriculum: [
      {
        week: "Week 1",
        title: "Eligibility and exam blueprint",
        points: [
          "Licensing eligibility for your profession and experience",
          "DataFlow verification and application checklist",
          "Exam format, question style and baseline test",
        ],
      },
      {
        week: "Week 2–3",
        title: "Core clinical review",
        points: [
          "High-yield topics for your specialty",
          "Patient safety, ethics and infection control",
          "Pharmacology and clinical calculations",
        ],
      },
      {
        week: "Week 4–5",
        title: "Timed MCQ blocks",
        points: [
          "Case-based questions under exam timing",
          "Error log and weak-topic re-practice",
          "Elimination technique for close options",
        ],
      },
      {
        week: "Week 6",
        title: "Full mocks and booking",
        points: [
          "Full-length timed mock exams",
          "Final revision of weak topics",
          "Exam booking and test-day guidance",
        ],
      },
    ],
  },
  {
    id: "prometric-gulf",
    exam: "Prometric",
    category: "healthcare",
    badge: "Gulf licensing",
    tone: "violet",
    title: "Prometric Exam Prep (Gulf)",
    summary:
      "Preparation for the Prometric healthcare licensing exams used across the Gulf: DHA, DOH, MOH, SCFHS, QCHP, OMSB and NHRA.",
    targetScore: "First-attempt pass",
    duration: "6 weeks",
    mockTests: 10,
    liveHours: 36,
    priceFrom: 5900,
    seatsLeft: 8,
    deliverables: [
      "Question bank mapped to your country's authority",
      "Profession-specific practice for nurses, pharmacists and doctors",
      "Eligibility and document verification guidance",
      "Timed mocks in the Prometric test format",
    ],
    curriculum: [
      {
        week: "Week 1",
        title: "Authority and eligibility",
        points: [
          "Choosing the right authority for your target country",
          "Eligibility, experience and document checklist",
          "Exam format and baseline test",
        ],
      },
      {
        week: "Week 2–3",
        title: "Core subject review",
        points: [
          "High-yield clinical topics for your profession",
          "Patient safety, ethics and professional practice",
          "Drug calculations and pharmacology",
        ],
      },
      {
        week: "Week 4–5",
        title: "Timed practice",
        points: [
          "Exam-timed MCQ blocks",
          "Weak-topic re-practice from your error log",
          "Strategy for scenario-based questions",
        ],
      },
      {
        week: "Week 6",
        title: "Mocks and exam day",
        points: [
          "Full-length Prometric-format mocks",
          "Final revision plan",
          "Booking and test-centre guidance",
        ],
      },
    ],
  },
  {
    id: "admissions-elite",
    exam: "Admissions",
    category: "counseling",
    badge: "End to end",
    tone: "green",
    title: "Study Abroad Admissions Desk",
    summary:
      "Profile evaluation through visa approval — shortlisting, documents, applications and interview prep handled with you.",
    targetScore: "12 applications",
    duration: "Till admit",
    mockTests: 4,
    liveHours: 24,
    priceFrom: 39999,
    seatsLeft: 8,
    deliverables: [
      "Ambitious, target and safe university shortlist",
      "SOP, LOR and resume editing with two rounds each",
      "Scholarship and assistantship mapping",
      "Visa documentation and mock interviews",
    ],
    curriculum: [
      {
        week: "Stage 1",
        title: "Profile evaluation",
        points: [
          "Academic record, backlog and gap assessment",
          "Budget, intake and country fit",
          "Realistic score targets for your list",
        ],
      },
      {
        week: "Stage 2",
        title: "University shortlisting",
        points: [
          "12-university list across three risk tiers",
          "Course curriculum and outcome comparison",
          "Deadline and fee-waiver tracker",
        ],
      },
      {
        week: "Stage 3",
        title: "Documents and applications",
        points: [
          "SOP narrative build and two editing rounds",
          "LOR briefs for recommenders",
          "Portal submissions reviewed before sending",
        ],
      },
      {
        week: "Stage 4",
        title: "Visa and departure",
        points: [
          "Financial documentation checklist",
          "Three mock visa interviews",
          "Pre-departure and accommodation briefing",
        ],
      },
    ],
  },
];

export const PROGRAM_CATEGORIES: {
  id: ProgramCategory | "all";
  label: string;
  blurb: string;
}[] = [
  { id: "all", label: "All programs", blurb: "Everything we run, in one view" },
  {
    id: "english",
    label: "IELTS",
    blurb: "IELTS Academic & General Training",
  },
  {
    id: "healthcare",
    label: "Healthcare licensing",
    blurb: "DHA and Prometric exams",
  },
  {
    id: "counseling",
    label: "Study abroad counseling",
    blurb: "Shortlisting to visa approval",
  },
];

/* ------------------------------------------------------------------ */
/* Counseling data                                                     */
/* ------------------------------------------------------------------ */

export const INTAKES = [
  { id: "fall-2026", label: "Fall 2026", deadline: "Applications close Jan 2026" },
  { id: "spring-2027", label: "Spring 2027", deadline: "Applications close Aug 2026" },
  { id: "fall-2027", label: "Fall 2027", deadline: "Applications close Jan 2027" },
];

export type Destination = {
  id: string;
  country: string;
  flag: string;
  costPerYear: string;
  workRights: string;
  tiers: { tier: "Ambitious" | "Target" | "Safe"; schools: string[] }[];
  /** score (normalised 0-1) above which the ambitious tier unlocks */
  ambitiousCutoff: number;
  targetCutoff: number;
};

export const DESTINATIONS: Destination[] = [
  {
    id: "usa",
    country: "United States",
    flag: "🇺🇸",
    costPerYear: "₹38–55 L",
    workRights: "3-year OPT for STEM degrees",
    ambitiousCutoff: 0.86,
    targetCutoff: 0.72,
    tiers: [
      {
        tier: "Ambitious",
        schools: [
          "Carnegie Mellon University",
          "University of California, San Diego",
          "Georgia Institute of Technology",
        ],
      },
      {
        tier: "Target",
        schools: [
          "North Carolina State University",
          "Arizona State University",
          "University of Texas at Dallas",
        ],
      },
      {
        tier: "Safe",
        schools: [
          "University of Texas at Arlington",
          "Stevens Institute of Technology",
          "Pace University",
        ],
      },
    ],
  },
  {
    id: "uk",
    country: "United Kingdom",
    flag: "🇬🇧",
    costPerYear: "₹28–42 L",
    workRights: "2-year Graduate Route visa",
    ambitiousCutoff: 0.84,
    targetCutoff: 0.7,
    tiers: [
      {
        tier: "Ambitious",
        schools: [
          "Imperial College London",
          "University of Edinburgh",
          "University of Manchester",
        ],
      },
      {
        tier: "Target",
        schools: [
          "University of Glasgow",
          "University of Birmingham",
          "Queen Mary University of London",
        ],
      },
      {
        tier: "Safe",
        schools: [
          "University of Sussex",
          "Coventry University",
          "University of Hertfordshire",
        ],
      },
    ],
  },
  {
    id: "canada",
    country: "Canada",
    flag: "🇨🇦",
    costPerYear: "₹22–34 L",
    workRights: "Up to 3-year PGWP",
    ambitiousCutoff: 0.82,
    targetCutoff: 0.68,
    tiers: [
      {
        tier: "Ambitious",
        schools: [
          "University of Toronto",
          "University of British Columbia",
          "McGill University",
        ],
      },
      {
        tier: "Target",
        schools: [
          "University of Waterloo",
          "Dalhousie University",
          "Carleton University",
        ],
      },
      {
        tier: "Safe",
        schools: [
          "Conestoga College",
          "Seneca Polytechnic",
          "Thompson Rivers University",
        ],
      },
    ],
  },
  {
    id: "australia",
    country: "Australia",
    flag: "🇦🇺",
    costPerYear: "₹26–38 L",
    workRights: "2 to 4-year post-study work",
    ambitiousCutoff: 0.83,
    targetCutoff: 0.69,
    tiers: [
      {
        tier: "Ambitious",
        schools: [
          "University of Melbourne",
          "Australian National University",
          "University of Sydney",
        ],
      },
      {
        tier: "Target",
        schools: [
          "Monash University",
          "University of Adelaide",
          "RMIT University",
        ],
      },
      {
        tier: "Safe",
        schools: [
          "Deakin University",
          "La Trobe University",
          "Griffith University",
        ],
      },
    ],
  },
  {
    id: "germany",
    country: "Germany",
    flag: "🇩🇪",
    costPerYear: "₹8–16 L",
    workRights: "18-month job-seeker visa",
    ambitiousCutoff: 0.85,
    targetCutoff: 0.71,
    tiers: [
      {
        tier: "Ambitious",
        schools: [
          "Technical University of Munich",
          "RWTH Aachen University",
          "Heidelberg University",
        ],
      },
      {
        tier: "Target",
        schools: [
          "Technical University of Berlin",
          "University of Stuttgart",
          "Leibniz University Hannover",
        ],
      },
      {
        tier: "Safe",
        schools: [
          "SRH Hochschule Heidelberg",
          "Schmalkalden University",
          "Hochschule Bremen",
        ],
      },
    ],
  },
  {
    id: "ireland",
    country: "Ireland",
    flag: "🇮🇪",
    costPerYear: "₹20–30 L",
    workRights: "2-year stay-back for masters",
    ambitiousCutoff: 0.82,
    targetCutoff: 0.68,
    tiers: [
      {
        tier: "Ambitious",
        schools: [
          "Trinity College Dublin",
          "University College Dublin",
          "University of Galway",
        ],
      },
      {
        tier: "Target",
        schools: [
          "Dublin City University",
          "University College Cork",
          "University of Limerick",
        ],
      },
      {
        tier: "Safe",
        schools: [
          "Technological University Dublin",
          "Munster Technological University",
          "Griffith College Dublin",
        ],
      },
    ],
  },
];

export const BENEFITS = [
  {
    title: "Learn from anywhere",
    body: "Live classes run on web and mobile, and every session is recorded for 12 months.",
    icon: "globe",
  },
  {
    title: "Flexible schedules",
    body: "Morning, evening and weekend batches, with a free batch switch if work gets in the way.",
    icon: "calendar",
  },
  {
    title: "Interactive material",
    body: "Drills, simulations and question banks that adapt to the sections you keep losing marks on.",
    icon: "sparkles",
  },
  {
    title: "Personalised paths",
    body: "Your diagnostic decides your syllabus order — no two study plans look the same.",
    icon: "route",
  },
  {
    title: "Certified trainers",
    body: "Every trainer holds a band 8+ IELTS score and at least five years of classroom time.",
    icon: "badge",
  },
  {
    title: "Feedback in minutes",
    body: "Writing and speaking submissions return a criterion-wise breakdown in under a minute.",
    icon: "zap",
  },
  {
    title: "A real cohort",
    body: "Study groups, peer speaking partners and weekly doubt rooms with your batch.",
    icon: "users",
  },
  {
    title: "Honest pricing",
    body: "One fee covers classes, mocks and evaluations. No per-test charges hidden at checkout.",
    icon: "wallet",
  },
];

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export type PlanTrack = "solo" | "tandem";

export const PRICING_TRACKS: { id: PlanTrack; label: string; note: string }[] = [
  { id: "solo", label: "1-on-1 sessions", note: "IELTS · one trainer, one student" },
  { id: "tandem", label: "Tandem · group of 2", note: "Study with a friend. Priced per person" },
];

export type Plan = {
  id: string;
  track: PlanTrack;
  name: string;
  duration: string;
  original: number;
  price: number;
  perPerson: boolean;
  popular?: boolean;
};

export const PLANS: Plan[] = [
  { id: "solo-2w", track: "solo", name: "1-on-1 · 2 weeks", duration: "2 weeks", original: 7000, price: 5900, perPerson: false },
  { id: "solo-1m", track: "solo", name: "1-on-1 · 1 month", duration: "1 month", original: 16000, price: 14900, perPerson: false, popular: true },
  { id: "solo-3m", track: "solo", name: "1-on-1 · 3 months", duration: "3 months", original: 45000, price: 40900, perPerson: false },
  { id: "tandem-2w", track: "tandem", name: "Tandem · 2 weeks", duration: "2 weeks", original: 5000, price: 3900, perPerson: true },
  { id: "tandem-1m", track: "tandem", name: "Tandem · 1 month", duration: "1 month", original: 10000, price: 8500, perPerson: true, popular: true },
  { id: "tandem-3m", track: "tandem", name: "Tandem · 3 months", duration: "3 months", original: 30000, price: 25000, perPerson: true },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type FaqCategory = "general" | "testprep" | "pricing" | "abroad";

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: "general", label: "General" },
  { id: "testprep", label: "Test prep" },
  { id: "pricing", label: "Pricing & refunds" },
  { id: "abroad", label: "Study abroad" },
];

export const FAQS: { category: FaqCategory; q: string; a: string }[] = [
  {
    category: "general",
    q: "What exactly is Isnora IELTS?",
    a: "An online preparation platform for the tests that gate studying abroad — IELTS, DHA and Prometric — combined with an admissions desk that takes you from university shortlisting through to the visa interview.",
  },
  {
    category: "general",
    q: "Do I need to attend classes at a fixed time?",
    a: "No. Every batch runs in morning, evening and weekend slots, all sessions are recorded for 12 months, and you can switch batches once at no cost if your schedule changes.",
  },
  {
    category: "general",
    q: "How do I reach a trainer when I am stuck?",
    a: "Daily doubt rooms run for an hour after class, and every plan includes an in-platform message thread with your trainer answered within one working day.",
  },
  {
    category: "general",
    q: "Is a prior knowledge of English required?",
    a: "You need a working command of English to start a test-prep batch. If your diagnostic lands below IELTS band 5, we start you on a four-week foundation module before the main program.",
  },
  {
    category: "testprep",
    q: "How many mock tests do I get?",
    a: "Between 8 and 16 full-length adaptive mocks depending on the program, plus unlimited section-level practice. Longer plans include more full-length mocks.",
  },
  {
    category: "testprep",
    q: "How accurate is the AI evaluation?",
    a: "Writing and speaking submissions are scored against the official band descriptors and land within half a band of our trainers' scores on roughly nine out of ten submissions. Your trainer reviews them on top in every plan.",
  },
  {
    category: "testprep",
    q: "How long does it usually take to hit my target?",
    a: "A one-band IELTS gain typically takes six to eight weeks of consistent work; DHA and Prometric candidates usually need about six weeks. Book a free counseling call and we will map a timeline from your current and target scores.",
  },
  {
    category: "testprep",
    q: "What if I do not reach my target score?",
    a: "Students on a 1-month or 3-month plan who attend at least 80% of classes and complete the assigned mocks get a free repeat batch for the next cycle.",
  },
  {
    category: "pricing",
    q: "What does the fee actually cover?",
    a: "Your 1-on-1 or Tandem sessions, AI practice tests, AI evaluations and recordings for the length of your plan. There are no per-test or per-evaluation charges added later.",
  },
  {
    category: "pricing",
    q: "Can I pay in instalments?",
    a: "Yes. The 3-month plans can be split into three interest-free instalments, and no-cost EMI is available on most credit cards.",
  },
  {
    category: "pricing",
    q: "What is the refund policy?",
    a: "Full refund within seven days of enrolment if you have attended no more than two live classes. After that we move to a pro-rata credit you can use on any other program for 12 months.",
  },
  {
    category: "pricing",
    q: "Are there scholarships or discounts?",
    a: "Every plan is already discounted from its list price. Enrol with a friend on a Tandem plan and the 3-month course drops to ₹25,000 per person.",
  },
  {
    category: "abroad",
    q: "Which countries do you place students in?",
    a: "The United States, United Kingdom, Canada, Australia, Germany and Ireland.",
  },
  {
    category: "abroad",
    q: "Do you help with the student visa?",
    a: "Yes, through the Admissions Desk program. That covers financial documentation, the application file and three recorded mock interviews.",
  },
  {
    category: "abroad",
    q: "When should I start preparing for a Fall intake?",
    a: "Around twelve to fourteen months ahead. Test scores should be final by August of the preceding year so applications go out in the first round, when seats and scholarships are both less contested.",
  },
  {
    category: "abroad",
    q: "Can you help if I have academic backlogs or a study gap?",
    a: "Yes. Both are common and manageable with the right university list and a clear explanation in your SOP. The profile evaluation addresses this directly in week one.",
  },
];

/* ------------------------------------------------------------------ */
/* Diagnostic quiz                                                     */
/* ------------------------------------------------------------------ */

export type QuizQuestion = {
  id: string;
  section: string;
  prompt: string;
  passage?: string;
  options: { id: string; text: string }[];
  answerId: string;
  explanation: string;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    section: "Reading · True / False / Not Given",
    passage:
      "This new welfare service is open to all students at London’s bona-fide academic institutions. It aims to provide welfare support to help students overcome any personal or practical difficulties they may be experiencing whilst studying in Britain.",
    prompt: "Statement: The services of the Students Adviser are free to all club members.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
      { id: "c", text: "Not Given" },
    ],
    answerId: "c",
    explanation:
      "The passage says the service is open to all students, but it never mentions cost or club members. Nothing confirms or contradicts the statement, so it is Not Given.",
  },
  {
    id: "q2",
    section: "Reading · True / False / Not Given",
    passage:
      "One of the key features of the Advice Service is that the Adviser can be seen during the evenings until about 8 pm, Monday to Thursday.",
    prompt: "Statement: You must make an appointment to see the Students Adviser.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
      { id: "c", text: "Not Given" },
    ],
    answerId: "c",
    explanation:
      "The passage only gives the hours when the Adviser can be seen. It says nothing about whether an appointment is needed, so the answer is Not Given.",
  },
  {
    id: "q3",
    section: "Reading · True / False / Not Given",
    passage:
      "The House will be offering reduced accommodation rates for students wishing to spend a few days in London over Christmas.",
    prompt: "Statement: There will be a surcharge for accommodation over the Christmas period.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
      { id: "c", text: "Not Given" },
    ],
    answerId: "b",
    explanation:
      "A surcharge means paying extra, but the passage says rates will be reduced over Christmas. The statement contradicts the text, so it is False.",
  },
];

/* ------------------------------------------------------------------ */
/* Counseling modal options                                            */
/* ------------------------------------------------------------------ */

export const COUNSELING_GOALS = [
  {
    id: "test",
    title: "Crack a test",
    body: "I need to clear IELTS, DHA or Prometric.",
  },
  {
    id: "admissions",
    title: "Get into a university",
    body: "I want a shortlist, applications and documents handled end to end.",
  },
  {
    id: "both",
    title: "Both, start to finish",
    body: "Score first, then applications and the visa with the same team.",
  },
  {
    id: "unsure",
    title: "Still exploring",
    body: "I want to understand costs, timelines and whether this is realistic.",
  },
];

export const TIME_SLOTS = [
  { id: "t1", day: "Today", time: "6:00 PM", left: 2 },
  { id: "t2", day: "Today", time: "7:30 PM", left: 1 },
  { id: "t3", day: "Tomorrow", time: "11:00 AM", left: 4 },
  { id: "t4", day: "Tomorrow", time: "4:00 PM", left: 3 },
  { id: "t5", day: "Saturday", time: "10:30 AM", left: 5 },
  { id: "t6", day: "Saturday", time: "1:00 PM", left: 2 },
];

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const FOOTER_COLUMNS: { heading: string; links: string[] }[] = [
  {
    heading: "Test prep",
    links: ["IELTS", "DHA", "Prometric"],
  },
  {
    heading: "Services",
    links: ["AI practice tests", "SOP & LOR review", "Business communication"],
  },
  {
    heading: "Company",
    links: ["About us", "Our trainers", "Careers", "Contact", "Blog"],
  },
];

export const LEGAL_LINKS = [
  "Privacy policy",
  "Terms of service",
  "Refund & cancellation",
  "Code of conduct",
];

export const EXAM_OPTIONS = [
  "IELTS",
  "DHA",
  "Prometric",
  "Admissions counseling",
];
