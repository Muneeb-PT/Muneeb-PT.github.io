export interface TimelineEntry {
  hash: string;
  title: string;
  date: string;
  org: string;
  points: readonly string[];
}

export const timeline: readonly TimelineEntry[] = [
  {
    hash: "e6a21c",
    title: "Frontend Development Intern",
    date: "11 May – 05 Jun 2026",
    org: "Estelle Darcy · AI & Automation Internship",
    points: [
      "Completed a four-week online, trainer-led internship focused on frontend development",
      "Worked with HTML, CSS, JavaScript, React and Git, alongside an independent project",
    ],
  },
  {
    hash: "a91f3c",
    title: "ACE Representative — S3 CSE-A",
    date: "2026",
    org: "Association of Computer Science & Engineering · KMEA Engineering College",
    points: [
      "Represented the S3 CSE-A student cohort in association and department activities",
      "Supported communication, coordination and student participation in academic and technical events",
    ],
  },
  {
    hash: "7c2e91",
    title: "Team Lead, BUILDX'26 Hackathon",
    date: "12-hour build · 2026",
    org: "KAPRICIOUS'26 · KMEA Engineering College",
    points: [
      "Led a four-member team from idea to working prototype",
      "Contributed to the personalised learning-path concept and accessibility requirements",
    ],
  },
  {
    hash: "5e8b2d",
    title: "Executive Member",
    date: "2026",
    org: "SKSSF Perinthalmanna Cluster Committee",
    points: [
      "Contribute to student-organisation coordination and committee activities",
      "Progressed through campus-wing and unit-level responsibilities, including Unit General Secretary and Working Secretary roles",
    ],
  },
  {
    hash: "1d4a6e",
    title: "Unit Leader, Junior Red Cross",
    date: "Jul 2020 – Mar 2023",
    org: "GHSS Pattikkad · Indian Red Cross Society, Perinthalmanna",
    points: [
      "Ran training sessions, drills and community-service events for a school cadet unit across three years",
      "Earned the State C-Level Certificate and was named Best Cadet of the Year",
    ],
  },
];

export interface CredentialItem {
  label: string;
  year: string;
  href?: string;
}

export const credentials: {
  certifications: readonly CredentialItem[];
  achievements: readonly CredentialItem[];
  education: readonly CredentialItem[];
} = {
  certifications: [
    {
      label: "Responsive Web Design — freeCodeCamp",
      year: "2026",
      href: "https://www.freecodecamp.org/fcc-0f06417c-49c3-468e-991e-091b7358c3f5",
    },
    { label: "Advanced Agentic AI Systems — NASSCOM FutureSkills Prime (Gold)", year: "2026" },
    { label: "Agentic AI Fundamentals — NASSCOM FutureSkills Prime (Gold)", year: "2026" },
    { label: "Cloud Computing — NPTEL, IIT Kharagpur (76%)", year: "2026" },
    { label: "Introduction to Software Engineering — IBM", year: "2026" },
    { label: "AI Credential — IBM SkillsBuild", year: "2026" },
    { label: "Digital 101 — NASSCOM", year: "2026" },
    { label: "Cyber First Responder — Kerala Police / COCIS", year: "2026" },
    { label: "Cybersecurity Orientation — Technovalley", year: "2026" },
  ],
  achievements: [
    { label: "AICTE Tuition Fee Waiver", year: "2025" },
    { label: "Best Cadet of the Year, Junior Red Cross", year: "2023" },
    { label: "EXCELLENTIA'25 Plus Two Award", year: "2025" },
    { label: "Mathematics Fair — 1st Sub-District (Still Model)", year: "2025" },
    { label: "Mathematics Fair — 1st Sub-District (Working Model)", year: "2022–23" },
    { label: "Science & IT Fest — 1st Grade", year: "2023" },
  ],
  education: [
    { label: "B.Tech — Computer Science & Engineering, KMEA Engineering College", year: "2025–29" },
    { label: "Higher Secondary — Computer Science (88.08%)", year: "2023–25" },
    { label: "SSLC — Full A+", year: "2022–23" },
  ],
};

export const leadershipPages = [
  {
    slug: "msf",
    name: "MSF",
    fullName: "Muslim Students Federation",
    unit: "Manathmangalam Unit",
    blurb: "Grassroots leadership — student empowerment, Ramadan relief and civic outreach since 2019.",
    accent: "#0b6b3a",
  },
  {
    slug: "skssf",
    name: "SKSSF",
    fullName: "Samastha Kerala Sunni Students Federation",
    unit: "Manathmangalam Unit · Perinthalmanna Cluster",
    blurb: "Organisational leadership across campus-wing, unit and cluster-level responsibilities.",
    accent: "#d7b56d",
  },
];
