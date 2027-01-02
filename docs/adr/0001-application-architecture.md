# 0001 Application architecture

**Status** Accepted · 2027-01-02

## Context

A route needs to compose interactive UI while keeping routing concerns out of reusable components.

## Decision

Keep Next.js App Router entry points in `src/app`. Compose feature modules from `src/features` and use `src/components` for reusable controls. Keep the client boundary close to code that needs event handlers, context or browser APIs. Pass serializable values across that boundary.

## Alternatives considered

A single client root simplifies access to hooks but expands the client dependency graph. Putting every control in a shared folder makes ownership unclear.

## Consequences

A feature can change without creating imports from other routes. Moving a control into shared UI requires an explicit props interface. Run `npm run architecture` to check imports and cycles. See [coding conventions](../coding-conventions.md).

## Related decisions

[State management](0002-state-management.md) · [Design system](0003-design-system.md)
