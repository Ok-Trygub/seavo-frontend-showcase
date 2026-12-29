## SEAVO · Maritime Learning Platform

[![Showcase quality](https://github.com/Ok-Trygub/seavo-frontend-showcase/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/Ok-Trygub/seavo-frontend-showcase/actions/workflows/quality.yml)

SEAVO helps seafarers learn how ships work, test their knowledge and track their progress through a maritime course.

[![SEAVO dashboard showing course progress, exam eligibility and lessons to review](docs/assets/dashboard.png)](https://seavo-frontend-showcase.vercel.app/en/main)

---

### Explore the demo

[**Platform demo**](https://seavo-frontend-showcase.vercel.app/en/main) · [Tech Stack](#tech-stack) · [Run locally](#run-locally)

<details>
<summary>📷 <strong>More screenshots · light theme, course, assessments and mobile</strong></summary>

| Light theme                                       | Course overview                                      |
| ------------------------------------------------- | ---------------------------------------------------- |
| ![Dashboard in light mode](docs/assets/light.png) | ![Course blocks and lessons](docs/assets/course.png) |

| Assessments                                                                    | Mobile dashboard                                                                    |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| <img src="docs/assets/tests.png" width="600" alt="Block tests and final exam"> | <img src="docs/assets/mobile.png" width="180" alt="SEAVO on a narrow phone screen"> |

</details>

---

### Project scope

I built SEAVO as an independent maritime education platform. This showcase uses the same UI components with a separate sample course. The [guest sign-in form](https://seavo-frontend-showcase.vercel.app/) is prefilled.

Authentication, assessment results and progress are simulated. The video library shows the interface without course videos.

---

### Tech Stack

| **Area**     | **Choice**                                |
| ------------ | ----------------------------------------- |
| Framework    | Next.js 16 (App Router)                   |
| UI           | React 19, TypeScript                      |
| Styling      | Tailwind CSS 4, CSS custom properties     |
| Forms        | React Hook Form                           |
| Icons        | react-icons                               |
| Architecture | Feature-based modules, dependency-cruiser |
| Build        | Turbopack                                 |
| Quality      | ESLint, Oxlint, Prettier, TypeScript      |
| Git hooks    | Husky, lint-staged                        |
| CI/CD        | GitHub Actions, GitHub App, Vercel        |

**In the source LMS** · React Compiler is enabled, Redux Toolkit provides the store setup, Vitest checks course data and Playwright covers dashboard flows. The showcase export also goes through browser checks before publication.

---

### How updates reach this repository

GitHub Actions builds and checks the demo with sample data. A GitHub App publishes only changed files, preserving this repository’s documentation and history.

The [public workflow](.github/workflows/quality.yml) audits dependencies and runs the quality checks below. Vercel deploys the showcase from `main`.

---

### Run locally

Use Node.js 24 and npm. No API keys or database are needed.

```bash
git clone https://github.com/Ok-Trygub/seavo-frontend-showcase.git
cd seavo-frontend-showcase
npm ci
npm run dev
```

#### Quality checks

| Command                | Checks                                                    |
| ---------------------- | --------------------------------------------------------- |
| `npm run lint`         | ESLint and Oxlint                                         |
| `npm run typecheck`    | Next.js route types and TypeScript                        |
| `npm run format:check` | Prettier formatting                                       |
| `npm run architecture` | Dependency Cruiser rules for cycles and import boundaries |
| `npm run quality`      | All checks above and a production build                   |

---

### Author

**Oksana Trygub** · Fullstack Engineer

[🌐 Portfolio](https://engineer-portfolio-eosin.vercel.app) · [💼 LinkedIn](https://www.linkedin.com/in/oksana-trygub) · [:octocat: GitHub](https://github.com/Ok-Trygub)
