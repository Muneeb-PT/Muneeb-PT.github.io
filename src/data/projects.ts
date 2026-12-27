export type ProjectStatus = "shipped" | "in-progress" | "hackathon";

export interface Project {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  tags: readonly string[];
  status: ProjectStatus;
  statusLabel: string;
  featured: boolean;
  repositoryUrl?: string;
  caseStudyUrl?: string;
}

export const projects: readonly Project[] = [
  {
    slug: "hospital-management-system",
    name: "MediNexus — Smart Hospital Management System",
    description:
      "Java · JavaFX/FXML · JDBC/MySQL · role-based access · appointment prioritisation · OOP design patterns.",
    longDescription:
      "A desktop hospital-management application developed as a Java OOP academic project. It brings together role-based workflows for administrators, doctors, receptionists and patients, appointment prioritisation, and database-backed records using JDBC and MySQL. Supporting modules include identity-verification workflows, notifications, payments and medicine inventory. The project has a packaged Windows installer and an automated test suite. It is an academic project, not certified clinical software; broader installation and compatibility validation remain outstanding.",
    tags: ["Java", "JavaFX", "FXML", "JDBC", "MySQL", "RBAC", "JUnit"],
    status: "in-progress",
    statusLabel: "release validation",
    featured: true,
    repositoryUrl: "https://github.com/Muneeb-PT/MediNexus",
    caseStudyUrl: "https://github.com/Muneeb-PT/Muneeb-PT.github.io/blob/main/docs/case-studies/medinexus.md",
  },
  {
    slug: "autodoc-ai",
    name: "AutoDoc AI",
    description:
      "Team-built AI documentation tool designed to generate technical documentation from a GitHub repository.",
    longDescription:
      "An AI-assisted documentation project designed to turn GitHub repository context into useful technical documentation, including README content, API documentation and architecture explanations. The documented project stack includes FastAPI, LangChain, Celery and Redis. This was developed as a team project; the technologies describe the project stack and should not be read as a claim of equal individual ownership or mastery of every component.",
    tags: ["FastAPI", "LangChain", "Celery", "Redis", "Team project"],
    status: "shipped",
    statusLabel: "team project",
    featured: true,
    repositoryUrl: "https://github.com/Muneeb-PT/AutoDoc-AI",
    caseStudyUrl: "https://github.com/Muneeb-PT/Muneeb-PT.github.io/blob/main/docs/case-studies/autodoc-ai.md",
  },
  {
    slug: "buildx26-edtech",
    name: "BUILDX'26 — AI-Driven EdTech Platform",
    description: "Led a four-member team to a working prototype during a 12-hour hackathon.",
    longDescription:
      "Led a four-person team from idea to working prototype during a twelve-hour hackathon. The concept mapped a learner's existing knowledge to relevant courses, certifications and possible next-step roles, with accessibility considered during the initial design.",
    tags: ["Team lead", "Prototype", "12-hour hackathon"],
    status: "hackathon",
    statusLabel: "hackathon · team lead",
    featured: true,
  },
  {
    slug: "weather-app",
    name: "Weather App",
    description: "React/Vite weather app using Open-Meteo for location search and forecast data.",
    longDescription:
      "A React/Vite weather app that uses Open-Meteo for location search and forecast data. Built during frontend development training, it provided practical experience with API integration, Git and GitHub, and deployment troubleshooting.",
    tags: ["React", "Vite", "Open-Meteo", "GitHub Actions", "GitHub Pages"],
    status: "shipped",
    statusLabel: "shipped",
    featured: false,
    repositoryUrl: "https://github.com/Muneeb-PT/Weather_App",
  },
  {
    slug: "freecodecamp-learning-archive",
    name: "freeCodeCamp Learning Archive",
    description: "An organised archive of responsive web-design lessons, workshops, labs and certification projects.",
    longDescription:
      "A personal learning archive that organises completed freeCodeCamp Responsive Web Design curriculum work into browsable lessons, workshops, labs and certification projects. The archive is intended to make the learning process and source work easier to review; the official freeCodeCamp profile remains the source for certification verification.",
    tags: ["HTML", "CSS", "Responsive design", "JavaScript", "GitHub Pages"],
    status: "in-progress",
    statusLabel: "learning archive",
    featured: true,
    repositoryUrl: "https://github.com/Muneeb-PT/freecodecamp.org",
  },
  {
    slug: "whatsapp-web-replica",
    name: "WhatsApp Web Homepage Replica",
    description: "Responsive front-end replica built during a five-day front-end intensive.",
    longDescription:
      "A responsive front-end recreation of the WhatsApp Web homepage, built during a five-day front-end intensive. It was a practical exercise in HTML, CSS, JavaScript, Git branches and a GitHub-based deployment workflow.",
    tags: ["HTML", "CSS", "JavaScript", "Git"],
    status: "shipped",
    statusLabel: "training assignment",
    featured: false,
    repositoryUrl: "https://github.com/Muneeb-PT/add-on_class_profile",
  },
] as const;

export const featuredProjects = projects.filter((p) => p.featured);

export const earlierWorkNote =
  "Earlier coursework and practice includes small static HTML/CSS websites and front-end exercises. These are kept separate from larger project work.";
