# 0004 Theme isolation

**Status** Accepted · 2027-01-02

## Context

Text contrast, glass surfaces and shadows need independent tuning in light and dark environments.

## Decision

Select the theme on the document root through the theme provider. Maintain separate palette definitions in `src/app/styles/light.css` and `dark.css`. Use semantic names in `variables.css` and consume them through shared utilities and component styles.

## Alternatives considered

Inverting a palette couples contrast decisions. Rendering a second component tree for a color change duplicates layout and interaction code.

## Consequences

Palette edits stay local to one theme. When changing a shared token, verify that both palettes define its value. Compare focus indicators and text against the actual surface beneath them.

## Related decisions

[State management](0002-state-management.md) · [Design system](0003-design-system.md)
