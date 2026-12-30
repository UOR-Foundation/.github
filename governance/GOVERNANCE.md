# UOR Foundation - GitHub Governance Framework

| Property     | Value                              |
| ------------ | ---------------------------------- |
| Version      | 2.3                                |
| Status       | Active                             |
| Scope        | `github.com/UOR-Foundation`        |
| Owner        | UOR Foundation Organization Owners |
| Review cycle | Quarterly                          |

Related docs: [README.md](../README.md) · [CONTRIBUTING.md](../CONTRIBUTING.md)
· [SECURITY.md](../SECURITY.md)

---

## 1. Purpose & Scope

This document defines how the UOR Foundation runs projects on GitHub.

It exists to keep the process clear, fair, and fast so contributors can build
with confidence.

It applies to:

- all repositories in `UOR-Foundation`
- all contributors and maintainers
- code, docs, and release artifacts

## 2. Glossary

| Term              | Meaning                                        |
| ----------------- | ---------------------------------------------- |
| Issue             | A tracked task, bug, or proposal.              |
| Pull Request (PR) | A proposed change to merge.                    |
| Maintainer        | A person responsible for a repository.         |
| Owner             | The accepted Foundation decision authority.    |
| Tier              | A repository class that sets minimum controls. |

## 3. Guiding Principles

- **Open by default** - decisions and process are visible.
- **Clear ownership** - every repo records named or pending maintainers.
- **Pull request before merge** - no direct pushes to protected branches;
  required checks gate every merge.
- **Bias for action** - small PRs, fast feedback, practical decisions.

### 3.1 Internal and public communications

Open by default does not mean every working document is public. For all
Foundation initiatives:

- Keep confidential working materials, private deliberations, personnel matters,
  proprietary information, and sensitive operational details in authorized
  private channels.
- Share public proposals, decisions, technical findings, and reproducible
  evidence in a form suitable for the intended audience. Distinguish proposed
  decisions from adopted policy and unverified claims from demonstrated results.
- Before publishing, review the content, quotations, attachments, links, and
  their destinations for unintended disclosure. Access to internal information
  is not permission to publish it. Obtain authorization from the appropriate
  existing authority before disclosing internal material; when uncertain, ask.

This boundary applies to humans and agents across Foundation communications,
including repository content, issues, pull requests, discussions, releases, and
external channels. It does not restrict legitimate open-source technical
criticism or override the [security disclosure process](../SECURITY.md).

## 4. Roles, Teams & Escalation

### 4.1 Roles

| Role                  | Core responsibility                         |
| --------------------- | ------------------------------------------- |
| Organization Owner    | Final governance decisions and escalations  |
| Repository Maintainer | Day-to-day repo health, review, and release |
| Contributor           | Accepted changes and project improvements   |

- **Owner:** Accepted Foundation decision authority, not GitHub admin alone.
- **Maintainer:** An Owner-appointed GitHub account with defined scope.
- **Contributor:** Accepted substantive work, ordinarily a merged PR.
- **Participant:** Submitted work without recorded acceptance.
- Other accepted work needs attributable evidence of acceptance.
- Admin access and CODEOWNERS do not appoint a Maintainer.
- Discord roles require verified GitHub-to-Discord account pairing.
- Do not publish private Discord IDs or mappings in public files.
- Do not assign human roles to unverified bot or shared accounts.

### 4.2 Appointments and evidence

- Active repositories need a root `MAINTAINERS.md` directory.
- Record Owner authority, Maintainer handles and scope, and Contributors.
- Cite acceptance evidence for each appointment and contribution.
- Use `NOT_ESTABLISHED` for unresolved roles or authority.
- Do not infer appointments from broad legacy GitHub permissions.
- Owner acceptance is required for role authority and scope changes.
- The directory records evidence; it does not grant platform permissions.
- Use qualified PRs without weakening existing CI and security gates.
- Keep private repository details in authorized private records.
- Apply stricter accepted repository-specific policy where applicable.

### 4.3 Escalation

| Situation              | Path                                             |
| ---------------------- | ------------------------------------------------ |
| PR stalled             | Ping maintainers, then escalate to owners        |
| Technical disagreement | Maintainer decides; owners resolve tie/dispute   |
| Conduct issue          | Report via `SECURITY.md`; owners handle response |

## 5. Repository Classification

| Tier   | Use case                               | Minimum expectation            |
| ------ | -------------------------------------- | ------------------------------ |
| Tier 1 | Core framework and critical specs      | Strong review and verification |
| Tier 2 | Implementations and integrations       | Standard review and CI         |
| Tier 3 | Docs, websites, and presentation repos | Basic review and CI            |
| Tier 4 | Early experiments                      | Clear status and basic hygiene |

### 5.1 Tier 0 Foundation safety baseline

Tier 0 is a common governance floor, not a repository class.

- Protect every repository's default branch against deletion.
- Prevent non-fast-forward updates and force pushes.
- Prefer organization-level rulesets where the plan permits them.
- Verify equivalent repository-level controls otherwise.
- Preserve the separate Tier 1-3 PR and CI requirements.
- Preserve the existing Tier 4 PR recommendation.
- Do not mandate shared CI job names or universal bootstrap.
- Preserve archived repository history without new writes.
- Require owner acceptance and live ruleset readback.
- Confirm negative controls before claiming enforcement.

- Candidate: [Tier 0 ruleset](rulesets/README.md).
- The candidate remains disabled until separately authorized.

## 6. Repository Standards

### 6.1 Required Files

| File                 | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
| -------------------- | :----: | :----: | :----: | :----: |
| `README.md`          |  Req   |  Req   |  Req   |  Req   |
| `LICENSE`            |  Req   |  Req   |  Req   |  Req   |
| `CONTRIBUTING.md`    |  Req   |  Req   |  Rec   |  Opt   |
| `CODE_OF_CONDUCT.md` |  Req   |  Req   |  Rec   |  Opt   |
| `SECURITY.md`        |  Req   |  Req   |  Opt   |  Opt   |
| `.github/CODEOWNERS` |  Req   |  Req   |  Opt   |  Opt   |
| `MAINTAINERS.md`     |  Req   |  Req   |  Req   |  Req   |
| CI workflow          |  Req   |  Req   |  Rec   |  Opt   |

- `MAINTAINERS.md` applies to active and maintenance-stage repositories.
- Archived repositories are exempt without accepted restoration.
- File presence alone does not prove an accepted maintainer appointment.

### 6.2 Branch Protection Rules

| Rule                       | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
| -------------------------- | :----: | :----: | :----: | :----: |
| PR required                |  Yes   |  Yes   |  Yes   |  Rec   |
| Approving reviews required |   0    |   0    |   0    |   0    |
| Status checks required     |  Yes   |  Yes   |  Yes   |  Opt   |
| Force push allowed         |   No   |   No   |   No   |   No   |

### 6.3 Common governance alignment

Every Foundation repository must adopt the technology-neutral
[UOR Template](https://github.com/UOR-Foundation/template) governance structure.
Existing project-specific authority, architecture, and verification remain
applicable. Adapt existing files instead of replacing their valid content.

For every initialized, non-archived repository, maintain root `GOVERNANCE.md`,
`SECURITY.md`, `AGENTS.md`, `CLAUDE.md`, `ARCHITECTURE_INDEX.md`, and
`VERIFICATION.md`, plus an architecture owner register at `docs/README.md` or an
explicitly linked equivalent. Maintain applicable contribution and review
templates through local files or the Foundation defaults. Keep the tier-specific
requirements in Sections 6.1 and 6.2 and any independently accepted stronger
controls.

Qortara Logic is the preferred governance automation integration. Portable
governance remains available; no universal CLI, plugin, language, SDK, or
runtime dependency is imposed. Legacy universal Template contracts and
Template-only locks are superseded. Preserve valid product specifications,
dependency pins, product gates, and historical evidence.

Use an applicable required CI check to prevent removal or invalidation of the
structural baseline. Prefer integrating the check into existing CI rather than
duplicating assurance. Verify effective GitHub enforcement and actual check
results; semantic adequacy and authority require separate review. Track
alignment and exceptions in the
[Foundation rollout issue](https://github.com/UOR-Foundation/.github/issues/19).
New repositories establish the baseline during onboarding; archived repositories
remain read-only and must align before returning to active work.

## 7. Change Control & Contribution Workflow

### 7.1 Standard Workflow

1. Open or pick an issue.
2. Create a branch from `main`.
3. Make focused commits.
4. Open a PR linked to the issue.
5. Pass CI (reviews are welcome; none is required to merge).
6. Merge and close.

### 7.2 Branch Naming

Use:

- `feat/{issue#}-{description}`
- `fix/{issue#}-{description}`
- `docs/{issue#}-{description}`
- `chore/{issue#}-{description}`

### 7.3 Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

`type(scope): description`

### 7.4 Emergency / Hotfix Procedure

For critical issues:

1. Declare severity and notify maintainers/owners.
2. Open a minimal fix PR.
3. Require green CI.
4. Release patch quickly.
5. Add follow-up notes within 48 hours.

## 8. Version Management & Releases

- Use [Semantic Versioning](https://semver.org/) for Tier 1-2 repositories.
- Keep `CHANGELOG.md` updated.
- Publish release notes for every tagged release.

## 9. Peer Review & Quality Assurance

| Requirement                         | Tier 1 | Tier 2 | Tier 3 |
| ----------------------------------- | :----: | :----: | :----: |
| Approving reviews required to merge |   0    |   0    |   0    |
| CI required                         |  Yes   |  Yes   |  Yes   |
| Documentation update when needed    |  Yes   |  Yes   |  Yes   |

## 10. Cross-Repository Coherence

- Use consistent naming and topic tags.
- Keep README links current.
- Prefer shared workflow patterns where practical.

## 11. Repository Lifecycle Management

| Stage       | Description                           |
| ----------- | ------------------------------------- |
| Proposal    | New repo or project idea under review |
| Active      | Normal development                    |
| Maintenance | Limited updates and fixes             |
| Archived    | Read-only historical state            |

Archive only when inactive or superseded, and keep context in README.

## 12. Security & Incident Response

Security policy lives in [SECURITY.md](../SECURITY.md).

Baseline response targets:

| Severity | Acknowledge | Patch target |
| -------- | ----------- | ------------ |
| Critical | 24h         | 72h          |
| High     | 24h         | 7 days       |
| Medium   | 48h         | 30 days      |

## 13. Intellectual Property & Licensing

- Default license policy is MIT across foundation repos.
- Exceptions require owner approval and clear documentation.
- [uor-framework](https://github.com/UOR-Foundation/uor-framework) is MIT.
  Earlier versions of this page listed it as an Apache-2.0 exception.

---

For day-to-day work, start at [README.md](../README.md) and
[CONTRIBUTING.md](../CONTRIBUTING.md).
