# Foundation governance and provider control boundaries

Status: implemented

Source inventory observed at `db1ab919993229c683e4d1c55a94c510a311ff64`. This
status describes existing source boundaries, not a new design approval, claim of
correctness or qualification.

Accepted organization policy constrains projects. Standards and operating-model
tools project or inspect that policy; they cannot create owner authority.
Lifecycle decisions and their recorded execution remain distinct.

| Boundary                        | Existing owning source                                                                                                                                 |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Authoritative policy            | [governance/GOVERNANCE.md](../../governance/GOVERNANCE.md), [STANDARDS.md](../../STANDARDS.md)                                                         |
| Operating model and conformance | [governance/OPERATING_MODEL.md](../../governance/OPERATING_MODEL.md), [governance/CONFORMANCE_REPORTING.md](../../governance/CONFORMANCE_REPORTING.md) |
| TOC and lifecycle decisions     | [toc/README.md](../../toc/README.md), [toc/decisions.md](../../toc/decisions.md)                                                                       |
| Repository tooling              | [governance/tools/README.md](../../governance/tools/README.md)                                                                                         |
| Assurance                       | [VERIFICATION.md](../../VERIFICATION.md)                                                                                                               |

Follow the existing [verification map](../../VERIFICATION.md) and
[repository governance](../../GOVERNANCE.md). Record exact-revision tests
separately; this page does not change product gates.
