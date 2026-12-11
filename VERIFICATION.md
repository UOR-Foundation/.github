# Repository verification

Use the repository's existing lint and governance test workflow.

- Node.js 22 and the committed package lock: run
  `npm ci --ignore-scripts --no-audit --no-fund`.
- `npm run lint` checks Markdown formatting, Markdown rules, and governance
  tooling tests. The existing
  [lint workflow](.github/workflows/lint.yml) executes this command.
- Inspect the actual trusted check, revision, and applicable provider settings
  independently. A passing lint run is not proof of policy acceptance, effective
  organization-wide enforcement, or downstream adoption.

For changes to governance, CI, or repository policy, use the
[change-impact template](governance/CHANGE_IMPACT_TEMPLATE.md) and authenticated
owner decisions. Preserve applicable existing requirements. Record unavailable
checks as not run, not passing.
