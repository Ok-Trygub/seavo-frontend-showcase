# 0002 State management

**Status** Accepted · 2027-01-02

## Context

A reloadable URL, a temporary interaction and a shared display preference have different lifetimes. Duplicating them makes navigation harder to reason about.

## Decision

Keep addressable selections in the URL, short-lived UI state in the owning component and shared values in scoped React providers. Derive display values from the current inputs during render. The public demo runs from sample data.

## Alternatives considered

A global store for every interaction would require extra synchronization with the router. Browser storage could carry state between independent demo sessions.

## Consequences

Provider placement determines when in-memory state resets. Check browser back and forward navigation separately from a full reload. Inspect `src/providers` for each context boundary.

## Related decisions

[Application architecture](0001-application-architecture.md) · [Theme isolation](0004-theme-isolation.md)
