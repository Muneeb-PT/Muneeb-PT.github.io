# Mohammed Muneeb PT — Portfolio

Personal portfolio of **Mohammed Muneeb PT**, a Computer Science and Engineering undergraduate at **KMEA Engineering College, Kerala, India**.

**Live website:** [muneeb-pt.github.io](https://muneeb-pt.github.io/)  
**GitHub:** [@Muneeb-PT](https://github.com/Muneeb-PT) · **LinkedIn:** [mohammed-muneeb-pt](https://www.linkedin.com/in/mohammed-muneeb-pt)

The website presents selected software projects, technical learning, education, credentials and leadership experience. It is designed as a concise, evidence-led introduction for recruiters, internship coordinators, collaborators and fellow developers.

---

## At a glance

- **Current focus:** software engineering, backend systems, applied AI and cybersecurity foundations.
- **Learning approach:** building practical projects, understanding implementation decisions, debugging and testing.
- **Featured work:** MediNexus, AutoDoc AI, BUILDX'26, Weather App and the freeCodeCamp Learning Archive.
- **Current opportunity interests:** internships and early-career opportunities where I can contribute, learn and develop stronger engineering fundamentals.

> Project descriptions distinguish personal work, team contributions, academic work and prototypes. A listed technology describes its use in a project; it is not a claim of professional mastery.

## Website

| Route | What it contains |
|---|---|
| [/](https://muneeb-pt.github.io/) | Introduction, current focus and selected work |
| [/work](https://muneeb-pt.github.io/work) | Project summaries, technologies and repository links |
| [/journey](https://muneeb-pt.github.io/journey) | Education, credentials, experience and leadership |
| [/resume](https://muneeb-pt.github.io/resume) | Print-friendly résumé page |
| [/msf](https://muneeb-pt.github.io/msf) | MSF organisational and leadership page |
| [/skssf](https://muneeb-pt.github.io/skssf) | SKSSF organisational and leadership page |

## Selected projects

### MediNexus — Smart Hospital Management System
A Java desktop application developed as an academic project. It brings together role-based workflows for administrators, doctors, receptionists and patients, appointment prioritisation, and database-backed records.

- **Stack:** Java, JavaFX/FXML, JDBC, MySQL and JUnit.
- **Status:** release validation.
- **Repository:** [MediNexus](https://github.com/Muneeb-PT/MediNexus).
- **Case study:** [Engineering notes](docs/case-studies/medinexus.md).

MediNexus is an academic project, not certified clinical software. Broader installation and compatibility validation remain outstanding.

### AutoDoc AI
A team-built AI-assisted documentation project intended to generate technical documentation from GitHub repository context.

- **Documented stack:** FastAPI, LangChain, Celery and Redis.
- **Repository:** [AutoDoc AI](https://github.com/Muneeb-PT/AutoDoc-AI).
- **Case study:** [Architecture, scope and engineering risks](docs/case-studies/autodoc-ai.md).

The project stack does not imply equal individual ownership of every component.

### BUILDX'26 — AI-Driven EdTech Platform
A working prototype developed during a 12-hour hackathon. I led a four-member team on a concept for mapping learners' existing knowledge to relevant courses, certifications and possible next-step roles.

### Weather App
A React/Vite weather application using Open-Meteo for location search and forecast data. Built during frontend development training.

- **Stack:** React, Vite, Open-Meteo and GitHub Pages.
- **Repository:** [Weather_App](https://github.com/Muneeb-PT/Weather_App).

### freeCodeCamp Learning Archive
A browsable archive of responsive web-design lessons, workshops, labs and certification projects.

- **Repository:** [freecodecamp.org](https://github.com/Muneeb-PT/freecodecamp.org).
- **Certification profile:** [freeCodeCamp profile](https://www.freecodecamp.org/fcc-0f06417c-49c3-468e-991e-091b7358c3f5).

See the live [Work page](https://muneeb-pt.github.io/work) for the current project selection and links.

## Experience and learning

- **Frontend Development Intern — Estelle Darcy, AI & Automation Internship**  
  Four-week online, trainer-led programme (11 May–5 June 2026), covering HTML, CSS, JavaScript, React and Git, alongside an independent project.
- **ACE Representative — S3 CSE-A, KMEA Engineering College**  
  Student-cohort representation and coordination during 2026.
- **Team Lead — BUILDX'26**  
  Led a four-member team from concept to working prototype during a 12-hour hackathon.

## Selected credentials

- Responsive Web Design — freeCodeCamp.
- Advanced Agentic AI Systems — NASSCOM FutureSkills Prime (Gold).
- Agentic AI Fundamentals — NASSCOM FutureSkills Prime (Gold).
- Cloud Computing — NPTEL, IIT Kharagpur (76%).
- Introduction to Software Engineering — IBM.
- AI Credential — IBM SkillsBuild.
- Cyber First Responder — Kerala Police / COCIS.

Credential names and results are listed as recorded; where a public verification link is available, use the linked profile or issuer record.

---

## Built with

| Layer | Technology |
|---|---|
| UI | React 19 |
| Language | TypeScript |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 and project CSS |
| Build | Vite |
| Icons | lucide-react and react-simple-icons |
| Fonts | Self-hosted Fontsource packages |
| Linting | oxlint |
| Hosting | GitHub Pages |
| Automation | GitHub Actions |

## Run locally

### Requirements

- Node.js 20 or later.
- npm (the version bundled with your Node.js installation is generally sufficient).
- Git.

### Setup

```bash
git clone https://github.com/Muneeb-PT/Muneeb-PT.github.io.git
cd Muneeb-PT.github.io
npm ci
npm run dev
```

Vite prints a local development URL in the terminal (usually `http://localhost:5173`).

### Available commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run lint` | Run Oxlint |
| `npm run build` | Run TypeScript project checks and create the production build |
| `npm run preview` | Preview the production build locally |

The production output is generated in `dist/`.

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       ├── deploy.yml             # Lint, build and GitHub Pages deployment
│       └── lighthouse-audit.yml   # Scheduled/manual Lighthouse audit
├── docs/
│   ├── case-studies/              # Selected project engineering notes
│   └── ENGINEERING_STANDARDS.md   # Quality targets and release checklist
├── public/
│   ├── images/                    # Optimised public images
│   ├── 404.html                   # GitHub Pages route fallback
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── components/
    │   ├── layout/                # App shell, navigation and footer
    │   └── ui/                    # Reusable interface components
    ├── data/                      # Profile, projects, skills and journey content
    ├── hooks/                     # Reusable React hooks
    ├── pages/                     # Main routes and standalone pages
    ├── index.css
    └── main.tsx
```

## Updating portfolio content

Most profile and portfolio content is maintained separately from the page components:

| Content | Source file |
|---|---|
| Name, biography, focus and social profiles | `src/data/profile.ts` |
| Project descriptions, status and repository links | `src/data/projects.ts` |
| Education, credentials and experience timeline | `src/data/journey.ts` |
| Technology groups | `src/data/stack.ts` |

When adding or editing an entry:

1. Verify the information against the original project, issuer or experience record.
2. State your actual contribution, especially for team projects.
3. Label academic work, prototypes, training assignments and in-progress work accurately.
4. Add repository, demo or credential links only when they are public and working.
5. Avoid unsupported metrics, testimonials, skill percentages and claims of production readiness.
6. Run the lint and production-build commands before opening a pull request.

## Design, accessibility and performance

The interface uses a restrained visual system, responsive layouts and limited motion. The main site and the standalone MSF/SKSSF pages have separate visual treatments.

The implementation includes keyboard-visible focus styling, reduced-motion handling, page metadata and optimised local imagery. These implementation choices are not, by themselves, proof of WCAG conformance or a particular Lighthouse score.

The [engineering standards](docs/ENGINEERING_STANDARDS.md) document defines the current quality targets and release checklist. It distinguishes automated checks from manual audits and measured results.

## CI and deployment

The workflow in `.github/workflows/deploy.yml` runs on pull requests targeting `main`, pushes to `main` and manual dispatch:

1. Checks out the repository.
2. Sets up Node.js 20.
3. Installs locked dependencies with `npm ci --ignore-scripts`.
4. Runs `npm run lint`.
5. Runs `npm run build`.
6. Uploads the generated `dist/` directory as a GitHub Pages artifact.
7. Deploys only for non-pull-request events.

To enable deployment, configure **Settings → Pages → Build and deployment → GitHub Actions** in the repository.

The separate Lighthouse workflow can be run manually and is also scheduled weekly. It audits the deployed home, work, journey and résumé routes; reports are uploaded as workflow artifacts. Scores can vary between runs and should be quoted only with the corresponding report and test conditions.

## SEO and sharing

The project includes page metadata, social-sharing metadata, Person structured data, a sitemap and a robots file. These help describe the site to crawlers and social platforms but do not guarantee indexing or enhanced search results.

When changing the public domain or route structure, review:

- Canonical and Open Graph URLs in the page metadata.
- `public/sitemap.xml` and `public/robots.txt`.
- The deployed social preview image and its rendering on target platforms.
- Direct navigation and refresh behavior for every client-side route.

## Security and privacy

- Never commit API keys, access tokens, passwords, private documents or personal identification details.
- Treat all frontend code and files in `public/` as publicly accessible.
- Review third-party dependencies before adding them.
- Keep forms and external integrations out of the client bundle unless their security and privacy implications are understood.
- Do not publish private contact or location information.

## Project status

This is an evolving personal portfolio and a student engineering project. The website and its content are maintained as learning, project and career evidence. Project status labels describe the current state of the work; they do not imply commercial certification, production readiness or independently verified impact.

## License

No open-source license is currently provided. Unless a separate license is added, the repository remains subject to the default copyright rules. Please contact the owner before reusing personal content, photographs or project-specific material.
