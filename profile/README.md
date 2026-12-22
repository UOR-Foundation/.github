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

**UOR Framework defines the architecture.** The dotted arrow shows how
[Prism follows that architecture](https://github.com/UOR-Foundation/prism#how-it-fits-together).
Start with Prism to build in Rust, or with LexLean to write a checked model.
LexLean follows its
[own language specification](https://github.com/UOR-Foundation/lexlean/blob/main/SPEC.md).

Solid arrows show how projects use tools or their outputs. For example, UORust
uses the PrismPM SDK for verification. PrismPM packages applications that the
registry can index. These relationships include development tools and published
artifacts as well as library dependencies.

```mermaid
flowchart TD
    D["UOR Framework<br/>Defines the architecture"] -.-> P["Prism<br/>Rust toolkit"]
    P --> R["Rust applications<br/>Use Prism APIs"]
    L["LexLean<br/>Compiles models"]
    L --> B["PrismPM<br/>Builds packages"]
    L --> M["MCP<br/>Models tools"]
    B --> U["Lifters<br/>Translate source"]
    B --> F["Prism Foundry<br/>Build apps"]
    B --> G["Prism Registry<br/>Index apps"]
    classDef root fill:#133451,color:#fff,stroke:#32c4bd,stroke-width:3px
    classDef tool fill:#e0f2f1,color:#103e42,stroke:#288680
    classDef project fill:#edf2fa,color:#1d3554,stroke:#738baa
    class D root
    class P,L,B tool
    class R,M,U,F,G project
```

**Follow the model path.** The
[MCP project](https://github.com/UOR-Foundation/mcp/blob/main/lexlean.toml)
declares a LexLean model. The [MCP core](https://github.com/UOR-Foundation/mcp)
describes the protocol rules, while the
[LexLean MCP server](https://github.com/UOR-Foundation/mcp/tree/main/lexlean-mcp)
uses that core to expose tools.

## Directory

### Build and verify

| Project                                                          | Start here when you want to…                                                                                                                           |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [UOR Framework](https://github.com/UOR-Foundation/uor-framework) | Look up the vocabulary and formal definitions behind a UOR object.                                                                                     |
| [**Prism**](https://github.com/UOR-Foundation/prism)             | Admit a data shape in Rust or work with content addresses and matrix operations.                                                                       |
| [LexLean](https://github.com/UOR-Foundation/lexlean)             | Turn a written model into readable documentation and Lean-checkable programs.                                                                          |
| [PrismPM](https://github.com/UOR-Foundation/prismpm)             | Build a package, inspect verification evidence or try the developer tools.                                                                             |
| [Lifters](https://github.com/UOR-Foundation/UORust)              | Project an existing codebase into a model. The Rust tool is UORust. The repository also houses Python, C, JavaScript, TypeScript and Three.js lifters. |
| [MCP](https://github.com/UOR-Foundation/mcp)                     | Explore how clients discover tools and resources, or inspect the LexLean MCP server.                                                                   |

### Applications and research

| Project                                                            | What to explore                                                            |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| [Prism Foundry](https://github.com/UOR-Foundation/foundry)         | Browser-based application building, the organization model and the portal. |
| [Prism Registry](https://github.com/UOR-Foundation/prism-registry) | Published applications, search, the store and registry storage.            |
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
