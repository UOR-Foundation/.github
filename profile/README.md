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
[Contribute](#governance-and-participation)

## Repository map

Start at Prism. Dotted arrows show related concepts and alternative ways into
the ecosystem. Solid arrows show what each tool provides to the next project.
The labels describe the relationship, including where a tool is used only during
development.

```mermaid
flowchart TD
    P["Prism<br/>Rust toolkit"]
    P -.-> D["UOR Framework<br/>Defines objects"]
    P --> R["Rust applications<br/>Use Prism APIs"]
    P -.-> L["LexLean<br/>Compiles models"]
    L --> B["PrismPM<br/>Builds packages"]
    L --> M["MCP<br/>Models tools"]
    L --> N["MNIST<br/>Tests a classifier"]
    B --> U["Lifters<br/>Project code"]
    B --> F["Prism Foundry<br/>Build apps"]
    B --> G["Prism Registry<br/>Index apps"]
    classDef root fill:#133451,color:#fff,stroke:#32c4bd,stroke-width:3px
    classDef tool fill:#e0f2f1,color:#103e42,stroke:#288680
    classDef project fill:#edf2fa,color:#1d3554,stroke:#738baa
    class P root
    class L,B tool
    class D,R,M,N,U,F,G project
```

**Follow one build.** Open the
[calculator model](https://github.com/UOR-Foundation/prismpm/tree/main/examples/calculator-example).
LexLean checks the model. PrismPM packages the application. Publication is a
separate step. The registry indexes eligible published applications.

## Directory

### Build and verify

| Project                                                          | Start here when you want to…                                                                                                                           |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [**Prism**](https://github.com/UOR-Foundation/prism)             | Admit a data shape in Rust or work with content addresses and matrix operations.                                                                       |
| [UOR Framework](https://github.com/UOR-Foundation/uor-framework) | Look up the vocabulary and formal definitions behind a UOR object.                                                                                     |
| [LexLean](https://github.com/UOR-Foundation/lexlean)             | Turn a written model into readable documentation and Lean-checkable programs.                                                                          |
| [PrismPM](https://github.com/UOR-Foundation/prismpm)             | Build a package, inspect verification evidence or try the developer tools.                                                                             |
| [Lifters](https://github.com/UOR-Foundation/UORust)              | Project an existing codebase into a model. The Rust tool is UORust. The repository also houses Python, C, JavaScript, TypeScript and Three.js lifters. |
| [MCP](https://github.com/UOR-Foundation/mcp)                     | Explore how clients discover tools and resources, or inspect the LexLean MCP server.                                                                   |

### Applications and research

| Project                                                            | What to explore                                                            |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| [Prism Foundry](https://github.com/UOR-Foundation/foundry)         | Browser-based application building, the organization model and the portal. |
| [Prism Registry](https://github.com/UOR-Foundation/prism-registry) | Published applications, search, the store and registry storage.            |
| [MNIST](https://github.com/UOR-Foundation/mnist)                   | Compare a verified classifier with its measured prediction accuracy.       |
| [Compression](https://github.com/UOR-Foundation/compression)       | Encode and recover files with the UORC lossless codec.                     |
| [UOR-R4](https://github.com/UOR-Foundation/uor-r4)                 | Investigate experimental geometric language models.                        |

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
| IDE hosting        | [Prism Webview](https://github.com/UOR-Foundation/prism-webview) for the isolated browser origin used by the IDE.                                                                 |

**Looking for an older name?** Check the
[archive](https://github.com/The-UOR-Foundation-Archive) and
[consolidation decisions](https://github.com/UOR-Foundation/.github/blob/main/toc/decisions.md),
or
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
