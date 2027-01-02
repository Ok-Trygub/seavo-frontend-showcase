# SEAVO Frontend Showcase

SEAVO is a bilingual learning dashboard for exploring maritime fundamentals.
This public example demonstrates a responsive Next.js interface with
TypeScript, shared UI components and two independent color palettes.

## Explore the demo

Open `/en/main` for the English dashboard or `/uk/main` for Ukrainian.
The demo uses fictional sample data.

## Code map

- `src/app` contains Next.js App Router routes and layouts.
- `src/features` groups feature-specific components and helpers.
- `src/components` provides reusable controls and visual primitives.
- `src/providers` manages shared React context.
- `src/mockData` supplies the example course and learner records.
- `src/locales` contains interface translations.

## Working locally

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`.
Run `npm run quality:fast` for lint, type, formatting and dependency checks.
Run `npm run quality` to include a production build.

## Contribution conventions

Keep pages server-rendered by default. Isolate browser interactions in
client components. Keep display decisions with the component that owns them.
Use named props, descriptive handlers and pure helpers for data formatting.
Keep new examples fictional and maintain both locales and themes.
