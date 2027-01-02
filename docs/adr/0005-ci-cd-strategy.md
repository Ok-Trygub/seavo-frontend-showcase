# 0005 CI/CD strategy

**Status** Accepted · 2027-01-02

## Context

Reviewers need a reproducible build and a clear relationship between the source revision and the hosted demo.

## Decision

Use Node.js 24 and the npm lockfile. Run `npm ci` and `npm run quality` to reproduce lint, type, formatting, dependency-boundary and production build checks. The [public workflow](../../.github/workflows/quality.yml) runs in GitHub Actions. Vercel deploys the public main branch.

## Alternatives considered

Relying on developer machines alone makes environment differences hard to diagnose. Publishing a local build manually makes it harder to trace a deployment to a revision.

## Consequences

A successful build and a successful deployment are separate observations. Compare the public commit with the deployed revision and inspect the corresponding logs when they differ.

## Related decisions

[Application architecture](0001-application-architecture.md)
