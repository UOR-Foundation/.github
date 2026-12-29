![UOR Foundation Prism of Refraction banner](prism-of-refraction.webp)

# UOR Foundation

[![Profile lint](https://github.com/UOR-Foundation/.github/actions/workflows/lint.yml/badge.svg?branch=main)](https://github.com/UOR-Foundation/.github/actions/workflows/lint.yml)
[![Governance](https://img.shields.io/badge/policy-governance-718096)](../governance/GOVERNANCE.md)
[![Security reporting](https://img.shields.io/badge/security-reporting-718096)](../SECURITY.md)

**One object, many programs. How do they agree on what it is?**

The Universal Object Reference (UOR) framework defines how to describe and
identify digital objects. **Prism** gives developers a way to use those
definitions in code. Start with a data shape, follow a model into a working
application, or explore the research behind it.

[**Try Prism →**](https://github.com/UOR-Foundation/prism#quick-start) ·
[System map](#repository-map) · [Directory](#directory) ·
[Foundation operations](#foundation-operations) ·
[Retired repositories](#retired-repositories) ·
[Contribute](#governance-and-participation)

## Repository map

**UOR Framework defines the architecture.**
[Prism implements it in Rust](https://github.com/UOR-Foundation/prism#how-it-fits-together).
[PrismPM builds and verifies Prism applications](https://github.com/UOR-Foundation/prismpm#why-prismpm-exists)
using LexLean, which has its
[own language specification](https://github.com/UOR-Foundation/lexlean/blob/main/SPEC.md).

Dotted arrows show architectural relationships. Solid arrows follow tools and
artifacts to the projects that use them. A path through PrismPM does not imply a
direct dependency on the Prism Rust crate.

```mermaid
flowchart TD
    D["UOR Framework<br/>Defines the architecture"] -.-> P["Prism<br/>Rust toolkit"]
    P --> R["Rust applications<br/>Use Prism APIs"]
    L["LexLean<br/>Compiles models"]
    P -.-> B["PrismPM<br/>Builds Prism apps"]
    L --> B
    L --> M["MCP<br/>Models tools"]
    B --> U["Lifters<br/>Translate source"]
    B --> F["Prism Foundry<br/>Build apps"]
    B --> H["Published apps<br/>Holo artifacts"]
    H --> G["Prism Registry<br/>Indexes apps"]
    classDef root fill:#133451,color:#fff,stroke:#32c4bd,stroke-width:3px
    classDef tool fill:#e0f2f1,color:#103e42,stroke:#288680
    classDef project fill:#edf2fa,color:#1d3554,stroke:#738baa
    class D root
    class P,L,B tool
    class R,M,U,F,G,H project
```

**Follow the application path.** UORust, the Rust tool in Lifters, creates Prism
projects and uses the PrismPM SDK for verification. Prism Foundry is built with
PrismPM. Publishing is separate. The registry
[discovers published apps](https://github.com/UOR-Foundation/prism-registry#how-an-app-gets-listed)
and checks their artifacts before listing them.

## Directory

### Build and verify

| Project                                                          | Start here when you want to…                                                                                                                           |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [UOR Framework](https://github.com/UOR-Foundation/uor-framework) | Look up the vocabulary and formal definitions behind a UOR object.                                                                                     |
| [**Prism**](https://github.com/UOR-Foundation/prism)             | Admit a data shape in Rust or work with content addresses and matrix operations.                                                                       |
| [LexLean](https://github.com/UOR-Foundation/lexlean)             | Turn a written model into readable documentation and Lean-checkable programs.                                                                          |
| [PrismPM](https://github.com/UOR-Foundation/prismpm)             | Build a package, inspect verification evidence or try the developer tools.                                                                             |
| [Lifters](https://github.com/UOR-Foundation/Lifters)             | Project an existing codebase into a model. The Rust tool is UORust. The repository also houses Python, C, JavaScript, TypeScript and Three.js lifters. |
| [MCP](https://github.com/UOR-Foundation/mcp)                     | Explore how clients discover tools and resources, or inspect the LexLean MCP server.                                                                   |

### Applications and research

| Project                                                                      | What to explore                                                                               |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [Prism Foundry](https://github.com/UOR-Foundation/foundry)                   | Browser-based application building, the organization model and the portal.                    |
| [Prism Registry](https://github.com/UOR-Foundation/prism-registry)           | Published applications, search, the store and registry storage.                               |
| [Compression](https://github.com/UOR-Foundation/prism/tree/main/compression) | Encode and recover files with the UORC lossless codec, now part of the Prism repository.      |
| [MNIST](https://github.com/UOR-Foundation/prismpm/tree/main/examples/mnist)  | Follow a digit classifier from formal model to generated Rust library, now a PrismPM example. |
| [UOR-R4](https://github.com/UOR-Foundation/uor-r4)                           | Investigate experimental geometric language models.                                           |

Each project documents its own release status and verification limits.

## Foundation operations

These repositories support the organization and its services. They sit outside
the software dependency map.

| Function           | Where to go                                                                                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Governance         | [.github](https://github.com/UOR-Foundation/.github) for shared policies and contribution rules.                                                                                  |
| Participation      | [Community](https://github.com/UOR-Foundation/community) for coordination, Discord ingestion and the Q assistant.                                                                 |
| New projects       | [Template](https://github.com/UOR-Foundation/template) for the neutral repository starter.                                                                                        |
| Public information | [Website](https://github.com/UOR-Foundation/website) for the Foundation site and [GitHub Pages](https://github.com/UOR-Foundation/uor-foundation.github.io) for legacy redirects. |

## Retired repositories

Retired repositories are read-only. The
[retired repository list](https://github.com/UOR-Foundation/.github/blob/main/toc/retired-repositories.md)
gives each one's archive address and, where its work continues, the active
repository that holds it.

- They moved to the
  [Foundation archive](https://github.com/The-UOR-Foundation-Archive), where
  their history, issues and pull requests can still be read.
- UORust was renamed [Lifters](https://github.com/UOR-Foundation/Lifters) on
  2026-12-22. The Rust tool inside it is still called UORust.

The
[consolidation decision log](https://github.com/UOR-Foundation/.github/blob/main/toc/decisions.md)
records the reasons. You can also
[browse all public repositories](https://github.com/orgs/UOR-Foundation/repositories).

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
