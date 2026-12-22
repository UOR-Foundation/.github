![UOR Foundation Prism of Refraction banner](prism-of-refraction.webp)

# UOR Foundation

[![Profile lint](https://github.com/UOR-Foundation/.github/actions/workflows/lint.yml/badge.svg?branch=main)](https://github.com/UOR-Foundation/.github/actions/workflows/lint.yml)
[![Governance](https://img.shields.io/badge/policy-governance-718096)](../governance/GOVERNANCE.md)
[![Security reporting](https://img.shields.io/badge/security-reporting-718096)](../SECURITY.md)

**How can two programs tell they are working with the same object?** The
Universal Object Reference (UOR) framework defines shared ways to describe and
identify digital objects. [Prism](https://github.com/UOR-Foundation/prism) is
the technical starting point. Its Rust toolkit lets you work with data shapes,
content addresses and operations on those objects.

[Explore the ecosystem](#repository-map) ·
[Foundation operations](#foundation-operations) ·
[Contribute](#governance-and-participation)

## Repository map

Read from the top down. Solid arrows show what a project supplies to the next
step. The dotted line connects two ways to build with UOR. You can use the Rust
library directly or start from a model without importing Prism.

```mermaid
flowchart TD
    P["Prism · UOR toolkit"]
    P -->|Rust APIs| R["Rust applications"]
    P -.->|Model-driven path| L["LexLean · compiler"]
    L -->|Compiles models for| B["PrismPM · build and package"]
    L -->|Models the protocol core| M["MCP · agent tools"]
    B -->|Builds| F["Prism Foundry"]
    B -->|Checks projections| U["UORust"]
    B -->|Builds apps indexed by| G["Prism Registry"]
    classDef root fill:#123753,stroke:#6acbe0,color:#ffffff
    class P root
```

### Follow a project through the system

- **Use the library.** Start with the
  [Prism quick start](https://github.com/UOR-Foundation/prism#quick-start) to
  admit a data shape. The
  [UOR Framework](https://github.com/UOR-Foundation/uor-framework) documents the
  concepts behind it.
- **Build from a model.** [LexLean](https://github.com/UOR-Foundation/lexlean)
  compiles controlled source into Lean-checkable programs.
  [PrismPM](https://github.com/UOR-Foundation/prismpm) builds packages and
  verification evidence.
  [Prism Foundry](https://github.com/UOR-Foundation/foundry) is a browser
  application built with that toolchain.
- **Connect existing software.**
  [UORust](https://github.com/UOR-Foundation/UORust) projects Rust workspaces
  into models. [MCP](https://github.com/UOR-Foundation/mcp) models how clients
  discover and use tools and resources.
- **Find published work.**
  [Prism Registry](https://github.com/UOR-Foundation/prism-registry) supports
  package discovery and publication. Each project documents its own release
  status and verification limits.

## Foundation operations

The Foundation maintains the
[organization policies](https://github.com/UOR-Foundation/.github),
[community coordination](https://github.com/UOR-Foundation/community) and
[repository template](https://github.com/UOR-Foundation/template). These support
contributors across projects and are separate from the technical dependencies
above.

[Browse all repositories](https://github.com/orgs/UOR-Foundation/repositories)
for research, examples and hosting infrastructure. For earlier project names,
see the [archive](https://github.com/The-UOR-Foundation-Archive) and
[consolidation decisions](https://github.com/UOR-Foundation/.github/blob/main/toc/decisions.md).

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
