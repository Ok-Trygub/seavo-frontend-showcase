# 0003 Design system

**Status** Accepted · 2027-01-02

## Context

Buttons, form controls and indicators appear in several layouts. Changes to focus, spacing or disabled styles should have a predictable scope.

## Decision

Use typed React primitives in `src/components`. Wrap native elements with their relevant attributes and compose them using Tailwind CSS utilities and semantic CSS variables. Keep layout decisions in the caller.

## Alternatives considered

Copying class lists lets visual states drift. One universal component with many boolean flags makes valid combinations difficult to discover.

## Consequences

A change to a primitive can affect every consumer. Review the smallest and largest layouts and check hover, keyboard focus and disabled states in each theme. Start with `IconBadge` for an example of a small variant API.

## Related decisions

[Application architecture](0001-application-architecture.md) · [Theme isolation](0004-theme-isolation.md)
