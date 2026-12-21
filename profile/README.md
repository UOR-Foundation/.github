![UOR Foundation Prism of Refraction banner](prism-of-refraction.webp)

# UOR Foundation

[![Profile lint](https://github.com/UOR-Foundation/.github/actions/workflows/lint.yml/badge.svg?branch=main)](https://github.com/UOR-Foundation/.github/actions/workflows/lint.yml)
[![Governance](https://img.shields.io/badge/policy-governance-718096)](../governance/GOVERNANCE.md)
[![Security reporting](https://img.shields.io/badge/security-reporting-718096)](../SECURITY.md)

[Repository map](#repository-map) ·
[Contributing](#governance-and-participation)

Digital information often has different names and descriptions across programs.
That makes it harder to tell whether two systems are working with the same
object or whether a technical claim has been checked.

The Universal Object Reference (UOR) framework explores shared rules for
identifying and describing digital objects. The UOR Foundation stewards that
framework and its related open-source projects, keeping project decisions and
contribution paths accessible to the public.

**Choose a starting point:** explore
[applications](#applications-and-experiences), build with
[developer libraries](#developer-libraries-and-integration), inspect the
[core framework](#core-framework-and-standards), or learn how to
[participate](#governance-and-participation).

The links below are starting points, not claims that every project is released,
certified, or production-ready. Each repository defines its own current
capabilities, limitations, and verification evidence.

## Contents

- [Repository map](#repository-map)
  - [Applications and experiences](#applications-and-experiences)
  - [Modeling and verification](#modeling-and-verification)
  - [Developer libraries and integration](#developer-libraries-and-integration)
  - [Core framework and standards](#core-framework-and-standards)
  - [Supporting infrastructure and examples](#supporting-infrastructure-and-examples)
  - [Research and experimental projects](#research-and-experimental-projects)
  - [Other repositories and upstream forks](#other-repositories-and-upstream-forks)
- [Governance and participation](#governance-and-participation)

## Repository map

Start with applications and work toward the lower-level tools and shared
definitions that make them possible. The groups describe each repository's
**primary role**, not maturity, certification, or a strict dependency chain.
Follow each project's README for its actual capabilities and verification
status.

### Applications and experiences

- [Prism Foundry](https://github.com/UOR-Foundation/foundry): browser-facing
  application creation and verification experience; review its documented proof
  scope and deployment boundaries.
- [UOR Foundry](https://github.com/UOR-Foundation/uor-foundry): modeled
  organization-management platform; full application acceptance is not complete.
- [UORust](https://github.com/UOR-Foundation/UORust): builds source-linked
  descriptions of Rust projects and records unsupported cases; it now also holds
  the Python, C, JavaScript and Three.js lifters (UOPython, UORC, UORJ,
  UOThree).
- [Foundation website](https://github.com/UOR-Foundation/website): source for
  the public Foundation website and its publication workflow.
- [Q](https://github.com/UOR-Foundation/q): community assistant with a modeled
  decision kernel and separately tested host.
- [Prism App Store](https://github.com/UOR-Foundation/prism-app-store): modeled
  application listing and ordering rules.

### Modeling and verification

- [PrismPM](https://github.com/UOR-Foundation/prismpm): model-driven builds,
  application artifacts, and verification evidence, including the calculator
  example, the dataflow-policy app from prism-code and the Prism DevRel learning
  material.
- [LexLean](https://github.com/UOR-Foundation/lexlean): turns controlled
  technical source into readable documents and Lean-checkable programs.

### Developer libraries and integration

- [Prism](https://github.com/UOR-Foundation/prism): Rust toolkit exposing
  supported UOR building blocks through one developer interface, with UOR-ADDR
  content addressing and UOR-MATMUL matrix multiplication as workspace crates.
- [MCP](https://github.com/UOR-Foundation/mcp): modeled protocol core and the
  LexLean MCP server built on it; consult its conformance status.

### Core framework and standards

- [UOR Framework](https://github.com/UOR-Foundation/uor-framework): shared
  vocabulary, generated interfaces, and framework-level checks, plus the UOR JCS
  NFC canonicalization profile, the OOO manuscript and the F1 research line.
- [UOR Conformance](https://github.com/UOR-Foundation/uor-conformance):
  standards-program scaffold for conformance profiles and test vectors.
- [UOR-VV](https://github.com/UOR-Foundation/uor-vv): standards-program scaffold
  for verification and validation requirements.
- [UOR NANDA](https://github.com/UOR-Foundation/uor-nanda): proposed Nanda Town
  interoperability program and verification gates; a standards scaffold.

### Supporting infrastructure and examples

- [Template](https://github.com/UOR-Foundation/template): technology-neutral
  repository seed, separate from the producer's own authority and evidence.
- [Prism Registry](https://github.com/UOR-Foundation/prism-registry):
  content-addressed application discovery and publication tooling, including
  Holo Search.
- [Prism Webview](https://github.com/UOR-Foundation/prism-webview): dedicated
  hosting origin for versioned IDE webview assets.
- [Community](https://github.com/UOR-Foundation/community): modeled Foundation
  community decisions and their operational boundaries, including the
  GrimoireLab Discord ingestion.
- [Kappa Registry](https://github.com/UOR-Foundation/kappa-registry):
  content-addressed multiprotocol registry implementation.
- [Foundry Web](https://github.com/UOR-Foundation/foundry-web): portal
  publication repository, distinct from the UOR Foundry application source.

### Research and experimental projects

- [UOR-R4](https://github.com/UOR-Foundation/uor-r4): experimental geometric
  language modeling; pre-alpha research, not a conversational product.
- [Compression](https://github.com/UOR-Foundation/compression): UORC compression
  research and implementation work.
- [MNIST](https://github.com/UOR-Foundation/mnist): modeled machine-learning
  example and research work.
- [Atlas Core](https://github.com/UOR-Foundation/atlas-core): research joining
  Atlas structures; language-model claims remain unestablished.

### Other repositories and upstream forks

These repositories are part of the organization's public inventory, but their
roles or upstream ownership differ from the core UOR product map. Their presence
does not imply a UOR release, dependency or certification.

- [The Foundry](https://github.com/UOR-Foundation/The-Foundry): fork of the
  PhaseMirror Foundry project; see its own identity and verification scope.

Repositories that have been folded into the projects above, or retired, are
archived and read-only; each one's README or description points to its new home.
The
[consolidation decision log](https://github.com/UOR-Foundation/.github/blob/main/toc/decisions.md)
records why.

[Browse all Foundation repositories](https://github.com/orgs/UOR-Foundation/repositories)
for additional tooling, research, and project-specific sources.

## Governance and participation

**Your first contribution:** choose a project above, read its README and current
limitations, then review its open issues and contribution rules. A successful
first pass identifies one relevant project, its documented first-use path, and
the evidence or limitations governing that path. For an organization-wide policy
change, start with the documents below.

Foundation policies and contributor instructions are maintained in the linked
documents.

- [Contributor guide](https://github.com/UOR-Foundation/.github/blob/main/CONTRIBUTING.md)
- [Governance framework](https://github.com/UOR-Foundation/.github/blob/main/governance/GOVERNANCE.md)
- [Repository standards](https://github.com/UOR-Foundation/.github/blob/main/STANDARDS.md)
- [Project lifecycle](https://github.com/UOR-Foundation/.github/blob/main/toc/README.md)
- [Security reporting](https://github.com/UOR-Foundation/.github/blob/main/SECURITY.md)
- [Community model](https://github.com/UOR-Foundation/community)
