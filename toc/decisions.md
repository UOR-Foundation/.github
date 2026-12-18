# Organization consolidation decision log

Draft for review. This log records the decisions behind the UOR Foundation
organization consolidation planned in
[UOR-Foundation/RHA-temp#3](https://github.com/UOR-Foundation/RHA-temp/issues/3):
which repositories stay as core repositories, which fold into them, which move
to the archive organization and which leave as separate projects.

The core set is decided (D4), and Alex Flom answered the phase 2 questions on
2026-12-17
([his comment on RHA-temp#3](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741)),
recorded in D8 to D15. D16 names a default owner. D17 records how the archive
vote is counted and when a repository can move. D18 sets D17's vote and notice
aside: the archive moves now on the organization owner's authority. Some of
those answers settle a gate only in principle and name work still to do; each
entry says what is left. A row here becomes a decision only when its owner has
answered. Lifecycle moves still follow the [TOC process](README.md): archiving a
project takes a TOC simple majority.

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
- **Confirmed by Alex Flom, 2026-12-17:** "Use the 13 in D4 as the working
  portfolio. Judge each fold by the actual consumer, package and custody
  boundary. Preserve source history and published identities through the
  transition." Each fold pull request therefore keeps the source's history and
  says what happens to the source's published identities (package names, Pages
  sites, release records) before the source is retired.
- **Source:** Kevin's answer in the RHA working channel on 2026-12-17, recorded
  in RHA-temp#3; Alex Flom's
  [answer to question 1](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D5. uor-r4 stays as a core repository (G5, part)

- **Status:** Decided.
- **Owner:** Kevin Knapp (organization owner). Repository owner: Casey
  (`Casey-allard`).
- **Date:** 2026-12-17.
- **Decision:** `uor-r4` is the 13th core repository. Its active work in
  `Casey-allard/R4` since 2026-12-08 is to merge back into `uor-r4`.
- **Reasons:** it is the geometric language-model research line and builds on
  `uor-framework`, `uor-addr` and `uor-matmul`.
- **Layer, settled by Alex Flom on 2026-12-17:** "R4 stays core with Casey,
  adjacent to the meta-theory as research. Casey can review the merge-back."
- **Source:** RHA-temp#3, Kevin's answers in the RHA working channel, and Alex
  Flom's
  [answer to question 4](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D6. f1 folds into uor-framework (G5, part)

- **Status:** Decided.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-17.
- **Decision:** `f1` folds into `uor-framework` as research in the meta-theory
  layer.
- **Reasons:** f1 is Lean research that already extends `uor-framework`'s own
  Lean library: it requires `uor` at v0.5.2 and lives under the `UOR.Bridge`
  namespace.
- **Confirmed by Alex Flom, 2026-12-17:** "The f1 placement under framework
  research fits its Lean dependency."
- **Source:** RHA-temp#3, Kevin's answers in the RHA working channel, and Alex
  Flom's
  [answer to question 4](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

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

### D8. Architecture boundaries for these decisions

- **Status:** Decided.
- **Owner:** Alex Flom.
- **Date:** 2026-12-17.
- **Decision:** the decisions in this log follow the boundaries in Prism's
  architecture decision records. In Alex's words: "ADR-0019 and ADR-0061 give us
  a concrete split between the UOR kernel, Prism OS, the Foundation publisher
  and user namespaces. ADR-0020 and ADR-0060 place bundle generation in the
  modeled compiler path. Please use those boundaries in the decision log."
- **Source:**
  [Alex Flom on RHA-temp#3](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D9. Prism Console source (G3)

- **Status:** Decided in principle. The exact source is still to be identified,
  so `prism-console` is not created yet and the prism-app-store and
  prism-webview folds wait.
- **Owner:** Alex Flom.
- **Date:** 2026-12-17.
- **Decision:** "Start from the live Prism workspace, its admitted model
  revision and its release evidence. Have `prism-console` carry the reproducible
  generated Console and its publication record. Before choosing an import or a
  new repo, identify the exact upstream source, model κ and deployment lineage.
  The generic Template can provide governance for a repo once that source is
  established."
- **Still to do:** identify the upstream source, model κ and deployment lineage
  of the live Console, then choose between importing that source and a new
  repository.
- **Source:**
  [Alex Flom, answer to question 2](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D10. uor kernel packaging (G4)

- **Status:** Decided.
- **Owner:** Alex Flom.
- **Date:** 2026-12-17.
- **Decision:** "Put the kernel contracts and referenced mathematical
  definitions in the UOR framework. Put the reference runtime and packaging
  interface in Prism. Generate the kernel and app manifests through the Console
  compiler, and let the registry distribute and index the admitted artifacts.
  Use a live bundle manifest and its exact inputs to settle any implementation
  detail."
- **Source:**
  [Alex Flom, answer to question 3](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D11. The-Foundry's Lean proofs (G5, rest)

- **Status:** Decided in principle. The split is still to be made, so the fold
  waits.
- **Owner:** Alex Flom.
- **Date:** 2026-12-17.
- **Decision:** "Place The-Foundry proofs with their theorem consumers after
  distinguishing foundational math from LexLean tooling."
- **Still to do:** sort The-Foundry's proofs into foundational mathematics and
  LexLean tooling, and name each group's consuming repository.
- **Source:**
  [Alex Flom, answer to question 4](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D12. Private repositories (G6)

- **Status:** Decided.
- **Owner:** Alex Flom.
- **Date:** 2026-12-17.
- **Decision:** "Keep the existing visibility until each owner has reviewed
  content and history for public release. Record the disposition of each
  proposed fold independently." `standards`, `uor-conformance`, `uor-vv` and
  `uor-nanda` stay private, and their folds into the public `uor-framework`
  wait, until each repository's owner has reviewed it. Each of the four gets its
  own entry here when its owner answers.
- **Source:**
  [Alex Flom, answer to question 5](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D13. compression, kappa-registry, marketing-kit and the lifters rename

- **Status:** Decided.
- **Owner:** Alex Flom.
- **Date:** 2026-12-17.
- **Decision:**
  - `compression`: "Keep compression available as a component while a measured
    Prism consumer settles its packaging." It is neither folded nor archived for
    now.
  - `kappa-registry`: "Keep kappa-registry's storage endpoint until the registry
    successor demonstrates the same OCI and reconciliation behavior." Its fold
    into `prism-registry` waits for that demonstration.
  - `marketing-kit`: "Publish only specifically cleared marketing assets." Only
    assets cleared one by one move to `website`.
  - `UORust` to `lifters`: "Stage the `lifters` rename with package, install,
    release and redirect compatibility while retaining the Verdant ratchet as
    UORust's acceptance constraint."
- **Source:**
  [Alex Flom, answer to question 6](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D14. Separate projects (G7)

- **Status:** Process decided; owners and destinations still open.
- **Owner:** Alex Flom for the process; each project's current maintainers for
  its answer.
- **Date:** 2026-12-17.
- **Decision:** "Ask their current maintainers to attest the owner and intended
  destination. Ilya is the Q review contact. The Foundry repositories need their
  own readback before any move."
- **Source:**
  [Alex Flom, answer to question 7](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D15. Where and how the TOC votes

- **Status:** Decided. The roster is still to be recorded. Who votes and how the
  vote is counted are in D17.
- **Owner:** Alex Flom.
- **Date:** 2026-12-17.
- **Decision:** "Use a Foundation `.github` issue for the disposition and vote,
  with a public-safe summary of evidence. Record the actual voting roster and
  the simple majority required by the existing process before archiving. The
  working plan can proceed through source-preserving preparation."
- **Source:**
  [Alex Flom, answer to question 8](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7820367741).

### D16. Alex Flom is the default owner

- **Status:** Decided. Each repository's current maintainers can still name
  another owner, as D14 asks them to attest.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-17.
- **Decision:** where no owner has been named, Alex Flom (`afflom`) is the
  owner. This covers:
  - the separate projects `foundry`, `foundry-web`, `uor-foundry` and `q`, until
    their maintainers attest an owner and destination (D14). Ilya stays the
    review contact for `q`.
  - every core repository without a named owner. Today that is all of them
    except `uor-r4`, which Casey (`Casey-allard`) owns (D5).
- **Reasons:** a repository with no owner has no one to answer its open
  questions or to approve its fold, so the lifecycle work stalls. A named
  default keeps that work moving while the maintainers confirm owners. Alex is
  already the declared code owner in 17 public repositories
  ([MAINTAINERS.md](../MAINTAINERS.md)).
- **Changing it:** when a repository's maintainers name a different owner, that
  answer is recorded here as a new entry and replaces this default for that
  repository.
- **Source:** Kevin's answer in the RHA working channel on 2026-12-17.

### D17. Who votes on archiving, how it is counted and when a repository moves

- **Status:** Decided. The roster, the Board's appointment resolution and the
  chair's confirmed written-vote procedure are still to be recorded.
- **Owner:** Alex Flom.
- **Date:** 2026-12-18.
- **Decision:** Alex: "the voters are the currently appointed TOC members." Each
  archive disposition needs a simple majority, counted under
  [bylaws](../governance/The_UOR_Foundation_Bylaws.pdf) §6.5: "unless the
  Board’s appointment resolution says otherwise, a majority of the full
  committee makes quorum and more than half of the members present at that
  quorate meeting must vote yes." The TOC chair confirms "the authorized
  written-vote procedure before starting the 24-hour GitHub ballot." The draft
  ballot "can circulate for maintainer feedback now, with the published 30-day
  archival notice target accounted for before any move."
- **What this means for the ballot:**
  - The roster and the appointment resolution come from the Board secretary or
    the TOC chair, because the published Foundation records don't show the
    current appointments.
  - The ballot opens only after the chair confirms the procedure. It closes 24
    hours after it opens and can be extended once, to no more than 48 hours.
  - A repository without quorum and a majority by the close stays in the main
    organization.
  - No repository moves until 30 days after its maintainers were given notice
    ([TOC process](README.md), archival response window), even if the vote
    passes sooner.
- **Reasons:** the bylaws set quorum and majority for committee meetings but
  don't spell out how a committee votes in writing, and the TOC process gives
  maintainers 30 days' notice before archiving.
- **Source:**
  [Alex Flom, Dec 18](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7841763484).
  The 24-hour ballot and its 48-hour limit are Kevin Knapp's timeline from the
  RHA working channel on 2026-12-17.

### D18. The archive moves now on the organization owner's authority

- **Status:** Decided. It replaces D17's vote and 30-day notice for the archive
  transfers. D17 stays in the log as the record of what was asked.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-18.
- **Decision:** the repositories on the archive list move to
  `The-UOR-Foundation-Archive` now, in waves, without a TOC ballot and without
  the 30-day maintainer notice. Kevin runs each transfer as owner of both
  organizations.
- **Reasons:**
  - Kevin reports that the Board is not active and that no TOC chair is acting,
    so the roster, the appointment resolution and the written-vote procedure
    that D17 needs can't be produced.
  - Kevin reports that Alex Flom approved proceeding, in a conversation outside
    this repository. That approval is Kevin's report, not a quote, and Alex can
    confirm or correct it on RHA-temp#3.
  - A transfer keeps a repository's history, issues, pull requests and releases,
    redirects its web and git URLs, and can be reversed by transferring it back.
    Nothing is deleted.
- **What still holds:**
  - Folds into the core repositories go first. A fold source moves only after
    its fold pull request has merged (wave 2).
  - Repositories that need prep move only after that prep: The-Foundry's split
    (D11), the atlas-core licence, mnist, prism-app-store and prism-webview
    (wave 3).
  - Private repositories stay private until their owner's review (D12).
  - Each move is checked before and after, and what it breaks (Pages sites,
    custom domains, publishing tokens, inbound links) is fixed as the repository
    moves.
- **Source:** Kevin's answers in the RHA working channel on 2026-12-18.

## Open

| Gate           | What is still needed                                                                                                      | Owner                                  |
| -------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| G3             | The live Console's upstream source, model κ and deployment lineage (D9)                                                   | Alex Flom                              |
| G5             | The split of The-Foundry's proofs into foundational mathematics and LexLean tooling, with each group's consumer (D11)     | Alex Flom                              |
| G6             | Each private repository owner's review of content and history for public release (D12)                                    | Each repository's owner                |
| G7             | Each separate project's owner and destination, attested by its maintainers (D14). Alex Flom is the owner until then (D16) | Each project's maintainers; Ilya for q |
| compression    | A measured Prism consumer to settle its packaging (D13)                                                                   | Alex Flom                              |
| kappa-registry | The registry successor showing the same OCI and reconciliation behavior (D13)                                             | prism-registry maintainers             |
| marketing-kit  | The list of cleared assets (D13)                                                                                          | Alex Flom                              |
| atlas-core     | A licence and a re-run of the 167-theorem check before the Atlas model moves to `lexlean`                                 | atlas-core maintainers                 |

The questions behind each gate, and the answers, are on RHA-temp#3.
