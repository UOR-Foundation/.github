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
aside: the archive moves now on the organization owner's authority. D19 to D33
record the organization owner's decisions from 2026-12-21 to 2026-12-29 and what
was done under them; recording D19 to D30 was approved on 2026-12-22, and D31
and D32 on 2026-12-29. D33 is dated the same day. Some of those answers settle a
gate only in principle and name work still to do; each entry says what is left.
A row here becomes a decision only when its owner has answered. Lifecycle moves
outside this consolidation still follow the [TOC process](README.md). For the
consolidation's archive moves, D18 sets the TOC vote aside.

The [retired repository list](retired-repositories.md) names each retired
repository's archive address and current home. RHA-temp, the private working
repository for this consolidation, was closed, archived and moved to the archive
organization on 2026-12-29. It stays private. Links to it below redirect there
and open only for people who have access. The decisions themselves are recorded
in full on this page.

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
    confirm or correct it in an issue in this repository.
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

### D19. Prism App Store folds into prism-registry (G3, part)

- **Status:** Decided and done. The Console source (D9) is still open.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-21.
- **Decision:** `prism-app-store` folds into `prism-registry` as `store/` and is
  published from the registry's site. `prism-webview` stays as supporting
  hosting outside the core set. D30 later changes the `prism-webview` part.
- **Done:**
  [prism-registry#12](https://github.com/UOR-Foundation/prism-registry/pull/12)
  merged on 2026-12-21 and the source was archived the same day. The store's
  former Pages address redirects to the registry store.
- **What it does not settle:** the Console's source lineage. D9 stays open.
- **Source:**
  [Kevin Knapp on RHA-temp#3, Dec 21](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7917600415).

### D20. Foundry stays in the organization, and its platform, portal and Q fold in (G7)

- **Status:** Decided and done. How `foundry` fits the portfolio is still open.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-21.
- **Decision:** active repositories stay in the organization, so `foundry` is
  not transferred to a personal account. `uor-foundry` folds into `foundry` as
  `platform/`, `foundry-web` folds into `foundry` as `publisher/`, and `q` folds
  into `community` as `q/`. Alex Flom stays the default maintainer (D16).
- **Done:** [foundry#286](https://github.com/UOR-Foundation/foundry/pull/286)
  and [community#58](https://github.com/UOR-Foundation/community/pull/58) merged
  on 2026-12-21, and the three sources were archived the same day. Each source's
  `main` history is kept as a Git bundle under the destination's
  `migration-history/`, not as merge ancestry.
- **Relation to D14:** D14 asked the maintainers to attest an owner and a
  destination. No attestation is on record. This entry is the organization
  owner's decision.
- **Still to do:** decide how `foundry` fits the portfolio.
- **Source:**
  [Kevin Knapp on RHA-temp#3, Dec 21](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7930610770).

### D21. kappa-registry folds into prism-registry

- **Status:** Done on the organization owner's authority. D13's condition has
  not been shown by a hosted run.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-21.
- **Decision:** `kappa-registry` folds into `prism-registry` as `kappa/`.
- **Done:**
  [prism-registry#15](https://github.com/UOR-Foundation/prism-registry/pull/15)
  merged on 2026-12-21 and the source was archived the same day.
- **What is left:** D13 kept the storage endpoint "until the registry successor
  demonstrates the same OCI and reconciliation behavior". The fold pull request
  reports local reconciliation, federation, OCI and persistence tests. It cites
  no hosted run, and it says that archiving does not resolve the items left open
  on the source.
- **Source:**
  [RHA-temp#3 status of Dec 21](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7930026308)
  and the fold pull request.

### D22. atlas-core folds into lexlean

- **Status:** Decided and done.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-21.
- **Decision:** the Atlas model moves to `lexlean` as `research/atlas-core/`
  with its source history.
- **Done:** [lexlean#747](https://github.com/UOR-Foundation/lexlean/pull/747)
  merged on 2026-12-21 and the source was archived the same day. The pull
  request reports 167 of 167 theorems over 24 modules for both the source and
  the import.
- **Source:**
  [RHA-temp#3 status of Dec 21](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7930026308)
  and the fold pull request.

### D23. The-Foundry is retired intact (G5, rest)

- **Status:** Decided and done. It replaces the split in D11.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-22.
- **Decision:** `The-Foundry` moves to the archive organization intact, as
  historical research. Its proofs are not sorted into consuming repositories.
- **What this does not claim:** that any active repository holds equivalent
  proofs.
- **Relation to D11:** D11 was Alex Flom's answer. He has not revisited it on
  the record.
- **Source:**
  [Kevin Knapp on RHA-temp#3, Dec 22](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7931871779).

### D24. Private repositories (G6)

- **Status:** Decided and done for each of the four repositories named in D12.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-21, 2026-12-22 and 2026-12-29.
- **Decision:** three of the four are retired, still private, with no public
  import. The fourth stayed active and private until its conformance gate
  passed. A reviewed snapshot of its project hub, with synthetic fixtures and no
  private history, was published in
  [uor-framework#40](https://github.com/UOR-Foundation/uor-framework/pull/40)
  under the MIT licence.
- **Conformance gate:** it passed on 2026-12-29. All 151 rows of the raw matrix
  held on both implementations, with matching error codes, in a
  [run on `uor-framework` main](https://github.com/UOR-Foundation/uor-framework/actions/runs/52613079416).
  Kevin Knapp decided to record it as passed in
  [uor-framework#44](https://github.com/UOR-Foundation/uor-framework/pull/44).
  The result covers an unreleased `uor-addr` build and the profile's reference
  implementation. The code owner has not reviewed the change.
- **Fourth repository:** after the gate passed, it was archived and transferred
  to the archive organization on 2026-12-29. It stays private.
- **Relation to D12:** D12 asked for each owner's review before any public
  release. The snapshot went in on an organization-admin override. No approval
  by Alex Flom is on record for it.
- **Sources:** Kevin Knapp on RHA-temp#3:
  [Dec 21](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7930977305),
  [Dec 22, retirements](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7931524760),
  [Dec 22, override](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7932132357)
  and
  [Dec 22, gate](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7932342417).
  Kevin's instruction on 2026-12-29 for the fourth repository.

### D25. The marketing repository stays private and independent

- **Status:** Decided. It replaces the third item of D13. D33 replaces its line
  on publishing further assets.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-22.
- **Decision:** the marketing repository named in D13 stays a permanent,
  private, editable repository of its own. Its fold into `website` is withdrawn.
  No further assets are published, and the banners already on the website stay.
- **Source:**
  [Kevin Knapp on RHA-temp#3, Dec 22](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7932387996).

### D26. Thirteen is a projection, not a limit

- **Status:** Decided. It qualifies D4.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-22.
- **Decision:** the 13 in D4 was the expected result of the planned folds. It is
  not a cap or a quota. Each consolidation is judged on whether it removes
  duplication while keeping the deployment, ownership and privacy boundaries
  that are needed. A separate Prism Console stays an option on its own merits
  (D9).
- **Source:**
  [Kevin Knapp on RHA-temp#3, Dec 22](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7932467308).

### D27. Prism is the technical entry point, and Foundation operations sit outside the map

- **Status:** Decided. A final documentation reconciliation is still to do.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-22.
- **Decision:** Prism is the technical entry point. UOR Framework defines the
  architecture and Prism implements it. PrismPM builds Prism applications using
  LexLean. Lifters holds the language integrations, and Prism Registry holds the
  registry and application distribution. The Foundation's own repositories
  (`.github`, `community`, `template` and administrative support) sit outside
  the dependency map. This replaces D7's four-layer presentation on the
  organization profile.
- **Done:** the profile was rewritten in #53 and #55 to #58.
- **Still to do:** reconcile the profile, the website and each active
  repository's documentation with the final inventory before the consolidation
  closes. [#54](https://github.com/UOR-Foundation/.github/issues/54), which
  proposes a canonical entry point for building applications, is open.
- **Sources:** Kevin Knapp on RHA-temp#3:
  [Dec 22, closeout](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7933947812)
  and
  [Dec 22, review](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7934626561).

### D28. UORust is renamed Lifters

- **Status:** Decided and done. It completes the fourth item of D13.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-22.
- **Decision:** the `UORust` repository is renamed `Lifters`. The Rust tool and
  crate keep the name `uorust`.
- **Done:** [Lifters#127](https://github.com/UOR-Foundation/Lifters/pull/127)
  merged on 2026-12-22. The old repository address redirects. The installer
  addresses under the former Pages path are served again from the organization's
  Pages repository
  ([uor-foundation.github.io#2](https://github.com/UOR-Foundation/uor-foundation.github.io/pull/2)).
- **What is left:** D13 asked for package, install, release and redirect
  compatibility.
  [Lifters#129](https://github.com/UOR-Foundation/Lifters/pull/129), which
  corrects the remaining references in the lifter READMEs, merged on 2026-12-29.
- **Name:** `Lifters` keeps its capital letter, as an exception to the lowercase
  rule in [STANDARDS.md](../STANDARDS.md). Kevin Knapp decided this on
  2026-12-29.
- **Source:**
  [Kevin Knapp on RHA-temp#3, Dec 22](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7934132123).

### D29. The organization Pages repository is retained

- **Status:** Decided.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-22.
- **Decision:** `uor-foundation.github.io` stays. It serves redirects from the
  former project-site addresses of renamed, folded and archived repositories.
- **Reasons:** GitHub serves an organization's unclaimed Pages addresses only
  from a repository with exactly this name, so it cannot fold into another
  repository.
- **Source:**
  [RHA-temp#3 status of Dec 22](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7938848979)
  and Kevin's instructions to the consolidation coordinator on 2026-12-22 to
  deploy the redirects.

### D30. prism-webview is archived in place

- **Status:** Decided and done. It replaces the `prism-webview` part of D19. On
  2026-12-23 the archived repository was transferred to the archive
  organization, which replaces "not transferred" below.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-22.
- **Decision:** `prism-webview` is archived in place in this organization. It is
  not transferred, and it has no successor repository.
- **Reasons:** the owner found no remaining use case for it.
- **What still holds:** its Pages site and custom domain stay attached to the
  archived repository, and the published files were still served on that date.
  The site cannot be redeployed without unarchiving the repository.
- **Source:** Kevin's instruction to the consolidation coordinator on
  2026-12-22. The transfer is in the
  [RHA-temp#3 status of Dec 23](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-8001376481).

### D31. compression folds into prism

- **Status:** Decided and done.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-23.
- **Decision:** `compression` folds into `prism` as the contained component
  `compression/`, and the source is archived and transferred to the archive
  organization.
- **Done:** [prism#36](https://github.com/UOR-Foundation/prism/pull/36) merged
  on 2026-12-23. The component's acceptance gate then passed on `prism` main
  ([run 51245220388](https://github.com/UOR-Foundation/prism/actions/runs/51245220388)),
  and the source was archived the same day.
- **Relation to D13:** D13 kept `compression` available as a component "while a
  measured Prism consumer settles its packaging". It stays available as a
  component inside `prism`. No measured consumer is on record.
- **Source:**
  [RHA-temp#3 status of Dec 23](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-8001376481).

### D32. mnist folds into prismpm

- **Status:** Decided and done.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-29.
- **Decision:** `mnist` folds into `prismpm` as `examples/mnist/`, and the
  source is archived and transferred to the archive organization.
- **Done:** [prismpm#1006](https://github.com/UOR-Foundation/prismpm/pull/1006)
  and [prismpm#1009](https://github.com/UOR-Foundation/prismpm/pull/1009) merged
  on 2026-12-28. The source's 15 open issues moved to `prismpm` as #1056 to
  #1070, its open pull requests were closed with a note, and it was archived on
  2026-12-29.
- **What is left:** Alex Flom's unmerged pull requests on the source are linked
  from the `prismpm` issues they belong to and are not applied.
  [prismpm#1062](https://github.com/UOR-Foundation/prismpm/issues/1062) binds
  the example's lock files to a published SDK.
- **Source:** Kevin's instruction on 2026-12-29.

### D33. Nine repositories get a social preview image

- **Status:** Decided and done. It replaces the line in D25 that no further
  assets are published.
- **Owner:** Kevin Knapp (organization owner).
- **Date:** 2026-12-29.
- **Decision:** nine images from the marketing repository are published, each as
  the GitHub social preview of one repository: `.github`, `community`,
  `foundry`, `mcp`, `prism`, `prism-registry`, `prismpm`,
  `uor-foundation.github.io` and `website`. No other asset is covered. The
  marketing repository stays private and independent (D25).
- **Done:** all nine were set on 2026-12-29.
- **Source:** Kevin's instruction on 2026-12-29.

## Open

| Gate                   | What is still needed                                                                                                                                                                                                                                           | Owner                      |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| G3                     | The live Console's upstream source, model κ and deployment lineage (D9). No `prism-console` repository exists. The kernel packaging in D10 also waits on this                                                                                                  | Alex Flom                  |
| foundry                | How `foundry` fits the portfolio (D20)                                                                                                                                                                                                                         | Kevin Knapp                |
| uor-r4                 | The merge-back of the work in `Casey-allard/R4` (D5)                                                                                                                                                                                                           | Casey                      |
| kappa-registry         | A hosted demonstration of the OCI and reconciliation behavior in `prism-registry`, and a disposition for the items left open on the archived source (D13, D21)                                                                                                 | prism-registry maintainers |
| Entry point            | An answer to [#54](https://github.com/UOR-Foundation/.github/issues/54) (D27)                                                                                                                                                                                  | Kevin Knapp                |
| Package pages          | The crates.io, npm and PyPI pages of `uor-addr`, and the crates.io page of `uor-matmul`, still link to the retired repositories. The package manifests in `prism` still carry those addresses, so they change first and the pages follow with the next release | prism maintainers          |
| Archived pull requests | Six unmerged contributions stay readable on archived repositories: f1 #1 and #2, kappa-distribution #1, compression #185 and #187, foundry-web #47. Their authors can bring the work to the active repository in a new pull request                            | Each author                |

## Closed since 2026-12-18

| Gate             | Closed by                                                                  |
| ---------------- | -------------------------------------------------------------------------- |
| G5               | D23: The-Foundry retired intact                                            |
| G6               | D24: all four private repositories retired                                 |
| G7               | D20: the Foundry platform, the portal and Q folded in                      |
| Marketing assets | D25: the repository stays independent; D33: nine social previews published |
| atlas-core       | D22: folded into `lexlean`                                                 |
| compression      | D31: folded into `prism`                                                   |
| mnist            | D32: folded into `prismpm`                                                 |

The questions behind each gate, and the answers, are on RHA-temp#3, which is
archived and private.
