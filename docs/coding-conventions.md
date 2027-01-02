# Coding conventions

This guide covers the public TypeScript and React codebase. Start with the [architecture decision](adr/0001-application-architecture.md) for the boundaries between folders.

## Organize a component

Keep framework directives first. Skip sections that have no content. Separate logical groups with a blank line.

1. Imports, sorted by ESLint
2. Named types and interfaces
3. Static constants
4. Component declaration
5. Local state
6. Other hooks
7. Derived values
8. Effects
9. Event handlers
10. Early returns
11. Main JSX
12. Default export

Dependencies take priority. For example, read context before initializing state from it. Keep ordinary hooks unconditional and guard missing values before accessing their properties.

## Choose a home for code

| Concern             | Local scope                                         | Shared across features    |
| ------------------- | --------------------------------------------------- | ------------------------- |
| UI                  | Inside the owning feature or parent component       | `src/components`          |
| Pure transformation | Feature-level `helpers`                             | `src/helpers` when needed |
| React behavior      | Component-level `hooks`, then feature-level `hooks` | `src/hooks`               |

Keep short expressions inline. Extract a function when a name clarifies the transformation or callers need the same behavior. Give helpers explicit inputs and avoid mutation. A custom hook exposes state and actions. Its caller owns the markup and styles.

## Type and name the public interface

- Use PascalCase for components and types. Name the props of a component such as `IconBadge` after it, as in `IconBadgeProps`.
- Use camelCase for values, descriptive verbs for actions and `is`, `has`, `can` or `should` for boolean flags. Reserve uppercase snake case for global constants.
- Use `onSelect` for a callback prop and `handleSelect` for its event handler. Start hooks with `use`.
- Pass only the fields a component reads. Extend native props for wrappers. Use type-only imports and exports. Narrow optional data before use.
- Use stable keys. Compute derived values during render. Reserve effects for external synchronization and clean up subscriptions.

## Review a change

Check both palettes, keyboard focus, narrow screens and translated labels. Keep user-facing text in the locale dictionaries with matching placeholders. Use fictional examples.

Run `npm run quality:fast` during development and `npm run quality` before release. Review naming, ownership and unnecessary abstractions manually.
