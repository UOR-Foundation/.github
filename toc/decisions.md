# Organization consolidation decision log

Draft for review. This log records the decisions behind the UOR Foundation
organization consolidation planned in
[UOR-Foundation/RHA-temp#3](https://github.com/UOR-Foundation/RHA-temp/issues/3):
which repositories stay as core repositories, which fold into them, which move
to the archive organization and which leave as separate projects.

The core set is decided (D4). The rest of the plan and its seven-phase roadmap
are proposals until their owners answer, and a row here becomes a decision only
when its owner has answered. Lifecycle moves still follow the
[TOC process](README.md): archiving a project takes a TOC simple majority.

## How to read this log

- **Decided:** the owner has answered. The date is the owner's answer.
- **Proposed:** a position has been stated but the named owner has not confirmed
  it.
- **Open:** no answer yet.

Each entry names its gate from the roadmap, the owner, the date, the reasons and
where the answer was given. Later answers are added as new entries or by
changing an entry's status, never by deleting history.

## Decided

### D1. Delete the Governance fork (G1)

- **Status:** Decided and done.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-16.
- **Decision:** delete the `Governance` repository rather than archive it.
- **Reasons:** it was a fork of an outside project with no Foundation-owned work
  worth keeping, as found by a review recorded in RHA-temp#3. Kevin deleted it
  himself on 2026-12-16, and the organization profile was updated in #47.
- **Source:** RHA-temp#3, plan comment.

### D2. Archive organization and agent write access (G8)

- **Status:** Decided.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-17.
- **Decision:** `The-UOR-Foundation-Archive` is the archive organization for
  repositories that leave the active listing. Agents doing roadmap work get
  write access per phase, scoped to the repositories that phase changes.
- **Reasons:** a separate archive organization keeps archived repositories
  readable and linkable without crowding the active listing. Scoping access to
  one phase at a time limits what an agent can change to the work currently
  approved.
- **Source:** Kevin's answer in the RHA working channel, recorded in RHA-temp#3.

### D3. Push-protection bypass approvals (phase 1)

- **Status:** Decided and done.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-16.
- **Decision:** only organization owners can approve a request to bypass
  secret-scanning push protection. Secret scanning, push protection and
  Dependabot are on for all public repositories. Private repositories are not
  covered, because the organization's plan does not license these features for
  private repositories.
- **Reasons:** a bypass lets a detected secret into history, so the approval
  sits with the people accountable for the organization. Contributor guidance
  for a blocked push is in
  [docs/secret-push-protection.md](../docs/secret-push-protection.md).
- **Source:** RHA-temp#3, roadmap comment, phase 1.

### D4. The 13 core repositories and the folds into them (G2)

- **Status:** Decided by the organization owner. The TOC vote that the
  [lifecycle process](README.md) requires is still to be recorded before any
  repository is archived.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-17.
- **Decision:** the organization keeps 13 core repositories, and every other
  active repository folds into one of them, moves to the archive organization or
  leaves as a separate project, as the plan comment on RHA-temp#3 lists. The
  core repositories are `.github`, `website`, `community`, `template`,
  `uor-framework`, `uor-r4`, `prism`, `lexlean`, `prismpm`, `UORust` (to be
  renamed `lifters`), `mcp`, `prism-registry` and a new `prism-console`.
- **Reasons:** too many repositories dilute what the Foundation ships. A person
  or an agent starting at the organization profile should be able to follow the
  layers to each answer, which a small set of complete repositories allows.
- **Source:** Kevin's answer in the RHA working channel on 2026-12-17, recorded
  in RHA-temp#3.

### D5. uor-r4 stays as a core repository (G5, part)

- **Status:** Decided.
- **Owner:** Kevin Knapp (organization owner). Repository owner: Casey
  (`Casey-allard`).
- **Date:** 2026-12-17.
- **Decision:** `uor-r4` is the 13th core repository. Its active work in
  `Casey-allard/R4` since 2026-12-08 is to merge back into `uor-r4`.
- **Reasons:** it is the geometric language-model research line and builds on
  `uor-framework`, `uor-addr` and `uor-matmul`.
- **Still to settle:** which layer its README names: beside the meta-theory as
  research, or with the app bundles.
- **Source:** RHA-temp#3, and Kevin's answers in the RHA working channel.

### D6. f1 folds into uor-framework (G5, part)

- **Status:** Decided.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-17.
- **Decision:** `f1` folds into `uor-framework` as research in the meta-theory
  layer.
- **Reasons:** f1 is Lean research that already extends `uor-framework`'s own
  Lean library: it requires `uor` at v0.5.2 and lives under the `UOR.Bridge`
  namespace.
- **Source:** RHA-temp#3, and Kevin's answers in the RHA working channel.

### D7. Layer structure and published app bundles

- **Status:** Decided.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-16, confirmed 2026-12-17 with the core set.
- **Decision:** the organization is organized in four layers, meta-theory,
  framework, packaged components and app bundles, with a Foundation layer for
  the organization's own repositories. The published app bundles are the uor
  kernels and the Prism Console (Prism utilities). Anything else is a separate
  project. `lexlean` is operational code, not theory.
- **Source:** RHA-temp#3, plan comment.

## Open

| Gate                     | Question                                                                                        | Owner                |
| ------------------------ | ----------------------------------------------------------------------------------------------- | -------------------- |
| G2 vote                  | The TOC vote on the archive list, needed before any repository is archived                      | TOC                  |
| G3                       | Where the Prism Console's source comes from                                                     | Alex Flom            |
| G4                       | How the uor kernels are built and which repository packages them                                | Alex Flom            |
| G5                       | Where The-Foundry's Lean proofs go: `lexlean`, or `uor-framework` beside f1                     | Alex Flom            |
| G6                       | Whether anything in standards, uor-conformance, uor-vv or uor-nanda must stay private           | Alex Flom            |
| G7                       | Owners and destinations of foundry, foundry-web, uor-foundry and q                              | Each project's owner |
| Smaller calls            | compression, kappa-registry, marketing-kit, and renaming UORust to lifters                      | Alex Flom            |
| TOC membership and venue | Who the voting TOC members are, and whether the vote happens on RHA-temp#3 or a `.github` issue | Alex Flom            |

The questions for each open gate are posted on RHA-temp#3.
