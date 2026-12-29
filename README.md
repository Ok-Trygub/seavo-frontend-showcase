# SEAVO · Maritime Learning Platform

[![Showcase quality](https://github.com/Ok-Trygub/seavo-frontend-showcase/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/Ok-Trygub/seavo-frontend-showcase/actions/workflows/quality.yml)

**[Open the English demo](https://seavo-frontend-showcase.vercel.app/en/main)** · [Ukrainian demo](https://seavo-frontend-showcase.vercel.app/uk/main) · [Code tour](#code-tour) · [Run locally](#run-locally)

SEAVO helps seafarers study between voyages. The dashboard answers three questions at a glance. Where did I stop? What should I review? How close am I to the final exam?

[![SEAVO dashboard showing course progress, exam eligibility and lessons to review](docs/assets/dashboard.png)](https://seavo-frontend-showcase.vercel.app/en/main)

## Explore the demo

The sample learner has completed three of nine lessons in **Maritime Fundamentals**. Start with **Continue** on the dashboard or jump straight to a lesson.

1. [Where is the balance point?](https://seavo-frontend-showcase.vercel.app/en/courses/maritime-fundamentals/lessons/a-changing-balance) — Predict where the centre of gravity will move. Hover over **Shift weight to one side** and compare it with **Load high**.
2. [How a wave bends the hull](https://seavo-frontend-showcase.vercel.app/en/courses/maritime-fundamentals/lessons/a-hull-in-motion) — Watch the middle of the hull and compare it with the bow and stern as a wave passes.
3. [Tests](https://seavo-frontend-showcase.vercel.app/en/tests) — Compare completed assessments with the requirements for the final exam.

![An illustrated comparison of hogging and sagging from the hull lesson](docs/assets/wave.png)

The lessons use generated SVG illustrations and animations. My frontend work includes integrating these visuals into the lesson layout, pairing them with localized explanations and providing interaction cues.

<details>
<summary><strong>More screenshots · light theme, course, assessments and mobile</strong></summary>

| Light theme                                       | Course overview                                      |
| ------------------------------------------------- | ---------------------------------------------------- |
| ![Dashboard in light mode](docs/assets/light.png) | ![Course blocks and lessons](docs/assets/course.png) |

| Assessments                                                                    | Mobile dashboard                                                                    |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| <img src="docs/assets/tests.png" width="600" alt="Block tests and final exam"> | <img src="docs/assets/mobile.png" width="180" alt="SEAVO on a narrow phone screen"> |

</details>

## Project scope

I built this frontend as part of an independent maritime education product. The public showcase shares UI components with the application and uses a separate demonstration course. The [sign-in screen](https://seavo-frontend-showcase.vercel.app/) has prefilled guest fields. No registration or personal information is required.

Authentication, assessment results and progress are simulated. The video library demonstrates the interface without course videos. Backend integration and persistent learner records are planned.

## Code tour

The frontend uses **Next.js 16 App Router**, **React 19**, **TypeScript**, **Tailwind CSS 4** and **React Hook Form**.

| Start here                                                                                                                    | What to look for                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| [Routes](src/app/%5Blocale%5D) and [translations](src/locales)                                                                | English and Ukrainian share the same route structure. The locale in the URL keeps deep links shareable.                                       |
| [Feature modules](src/features)                                                                                               | Eight folders group the dashboard, navigation, courses, lessons, tests, video library, settings and authentication by responsibility.         |
| [Lesson content](src/mockData/lessons/index.ts) and [diagram component](src/features/lessons/LessonDiagram/LessonDiagram.tsx) | A lesson describes its content in typed blocks. The diagram component handles captions, hover hints and horizontal overflow on small screens. |
| [Progress bar](src/components/ProgressBar/ProgressBar.tsx)                                                                    | Each segment clips a single continuous gradient so partial progress keeps its position across the whole bar.                                  |
| [Password field](src/components/PasswordInputField/PasswordInputField.tsx)                                                    | Each field links its validation message to the input, preserves existing hint IDs and announces errors through a polite live region.          |
| [Theme styles](src/app/styles)                                                                                                | Separate light and dark stylesheets let the same components adapt to either palette.                                                          |

## How updates reach this repository

After the source application passes its checks, an automated workflow assembles the public frontend with demonstration data. It scans, builds and browser-checks the export before comparing it with the published version. A GitHub App commits the changed files only when the export differs.

This repository keeps its own history, documentation and [quality workflow](.github/workflows/quality.yml). On pushes to `main` and pull requests, GitHub Actions audits dependencies and runs the same quality command available locally.

## Run locally

Use Node.js 24 and npm. No API keys or database are needed.

```bash
git clone https://github.com/Ok-Trygub/seavo-frontend-showcase.git
cd seavo-frontend-showcase
npm ci
npm run dev
```

Open [the English dashboard](http://localhost:3000/en/main) or [the Ukrainian dashboard](http://localhost:3000/uk/main).

| Command                | Checks                                                    |
| ---------------------- | --------------------------------------------------------- |
| `npm run lint`         | ESLint and Oxlint                                         |
| `npm run typecheck`    | Next.js route types and TypeScript                        |
| `npm run format:check` | Prettier formatting                                       |
| `npm run architecture` | Dependency Cruiser rules for cycles and import boundaries |
| `npm run quality`      | All checks above and a production build                   |

## Author

**Oksana Trygub** · Frontend Engineer

[Portfolio](https://engineer-portfolio-eosin.vercel.app) · [LinkedIn](https://www.linkedin.com/in/oksana-trygub) · [GitHub](https://github.com/Ok-Trygub)
