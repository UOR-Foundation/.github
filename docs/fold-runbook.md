# Repository fold runbook

This runbook moves one source repository into one target repository as one pull
request, keeping the source's history. It is step 2 of Phase 4 in the
[organization consolidation roadmap](https://github.com/UOR-Foundation/RHA-temp/issues/3#issuecomment-7780923179).

**Status: draft for review.** It authorizes nothing. Which repositories fold,
and where, is decided by the Technical Oversight Committee under the
[TOC process](../toc/README.md). Moving or archiving a repository needs an
organization owner. Never relicense code without its owners.

## Before you start

- The fold is on the approved list, with its source, target and folder.
- The target has its baseline ruleset and a CODEOWNERS file.
- You have Node.js 22 or newer, Git with `git subtree`, and the GitHub CLI
  signed in with read access to the source, the target and, for step 6, admin
  read access in `The-UOR-Foundation-Archive`.

Each step below names the check that proves it worked.
[`fold-check.mjs`](../governance/tools/fold-check.mjs) runs those checks. It
only reads GitHub and the local clone. It exits 0 when every check passes, 1
when any check fails or can't be read, and 2 on bad arguments.

## 1. Freeze the source

Post a notice on the source that it's moving. Close or transfer its open issues
to the target, and land or close its open pull requests.

Check:

```bash
node governance/tools/fold-check.mjs freeze --source <source>
```

It passes when the source lists no open issues or pull requests.

## 2. Bring the history across

In a clone of the target, on a new branch:

```bash
SRC=$(git ls-remote https://github.com/UOR-Foundation/<source>.git HEAD | cut -f1)
git checkout -b fold/<source>
git subtree add --prefix=<path> https://github.com/UOR-Foundation/<source>.git <default-branch>
```

Don't use `--squash`, because that drops the history.

Check, from the `.github` clone:

```bash
node governance/tools/fold-check.mjs history \
  --repo-dir <target clone> --path <path> --source-sha "$SRC"
```

It passes when the source head is an ancestor of `HEAD` and `HEAD:<path>` holds
exactly the source's files. If the source changed after you read `SRC`, the
check fails; read `SRC` again and redo the step.

## 3. Make it build

Add the folder to the target's workspace or build (for example Cargo `members`),
extend the CI path filters, and keep the source's licence file in its folder if
it differs from the target's.

Check: the target's own CI passes on the pull request.

## 4. Say what came in

Add a short section to the target's README naming the source, the folder and the
old link.

## 5. Review and merge

A reviewer who didn't write the pull request approves it, and the target's
required checks pass on its exact head.

## 6. Retire the source

Replace the source's README with a pointer to the new folder. Then an
organization owner disables its Actions, removes its secrets, webhooks and
deploy keys, transfers it to `The-UOR-Foundation-Archive` and archives it there.

Check:

```bash
node governance/tools/fold-check.mjs retired --source <source>
```

It passes when the old name resolves to `The-UOR-Foundation-Archive/<source>`,
the repository is archived, Actions are off, and it has no repository secrets,
webhooks or deploy keys. A setting the token can't read counts as a failure.

## Record the result

Paste each check's output into the fold pull request, and tick the fold on the
roadmap.
