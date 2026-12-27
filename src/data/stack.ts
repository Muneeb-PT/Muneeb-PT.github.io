export interface StackGroup {
  title: string;
  items: readonly string[];
}

export const stackGroups: readonly StackGroup[] = [
  {
    title: "Programming languages",
    items: ["C", "C++", "Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend development",
    items: ["HTML5", "CSS3", "React", "Responsive design"],
  },
  {
    title: "Backend & project technologies",
    items: ["JavaFX", "JDBC", "MySQL", "FastAPI", "LangChain", "Celery", "Redis"],
  },
  {
    title: "Tools & platforms",
    items: ["Git", "GitHub", "VS Code", "GitHub Actions"],
  },
  {
    title: "Foundations in progress",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Machine Learning fundamentals", "Cybersecurity fundamentals"],
  },
];

export const glanceStack = [
  "Java",
  "Python",
  "C / C++",
  "HTML & CSS",
  "JavaScript",
  "React",
  "MySQL",
  "Git & GitHub",
];
