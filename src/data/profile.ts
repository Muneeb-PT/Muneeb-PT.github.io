export const profile = {
  name: "Mohammed Muneeb PT",
  shortName: "Muneeb PT",
  role: "B.Tech Computer Science & Engineering Student",
  institution: "KMEA Engineering College",
  location: "Kerala, India",
  focus: "Software engineering · backend systems · applied AI · cybersecurity foundations",
  status: "Open to internships & early-career opportunities",
  avatar: "/images/muneeb-profile.webp",
  email: "mohammedmuneebptcsa@gmail.com",
  bio: "I'm a Computer Science and Engineering undergraduate at KMEA Engineering College. I learn by building practical projects, understanding how the pieces fit together, and improving them through debugging and testing. My work so far includes a JavaFX/MySQL hospital-management system, an AI-assisted documentation team project, frontend development, and a growing archive of web-development practice. I'm currently strengthening my software-engineering fundamentals while exploring applied AI and cybersecurity.",
  headline:
    "B.Tech CSE undergraduate at KMEA Engineering College, learning through hands-on software projects, structured coursework, and practical engineering work.",
} as const;

export const social = [
  { label: "GitHub", handle: "github", href: "https://github.com/Muneeb-PT" },
  {
    label: "LinkedIn",
    handle: "linkedin",
    href: "https://www.linkedin.com/in/mohammed-muneeb-pt",
  },
  {
    label: "freeCodeCamp",
    handle: "freecodecamp",
    href: "https://www.freecodecamp.org/fcc-0f06417c-49c3-468e-991e-091b7358c3f5",
  },
  {
    label: "TinkerHub",
    handle: "tinkerhub",
    href: "https://tinkerhub.org/@muneebpt",
  },
] as const;

export const currentlyList = [
  "Developing and validating MediNexus, a JavaFX and MySQL hospital-management project",
  "Applying HTML, CSS and JavaScript through the freeCodeCamp curriculum and project archive",
  "Strengthening software engineering, data structures and programming fundamentals",
  "Exploring applied AI and cybersecurity through coursework and guided learning",
  "Previously served as ACE Representative for S3 CSE-A",
] as const;

export const terminalLines = [
  { cmd: "whoami", out: "mohammed muneeb pt" },
  { cmd: "study", out: "computer science & engineering" },
  { cmd: "build", out: "software, backend systems & applied AI" },
] as const;
