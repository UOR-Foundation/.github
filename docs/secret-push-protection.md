# When a push is blocked for a secret

Related docs: [SECURITY.md](../SECURITY.md) ·
[governance/GOVERNANCE.md](../governance/GOVERNANCE.md)

GitHub push protection is on for every repository in the
[UOR Foundation](https://github.com/UOR-Foundation) organization. When a push
contains something that looks like a secret, such as an API key, a token, a
private key or a password, GitHub refuses the push and names the file, the line
and the commit. Nothing from that push has reached GitHub.

This page says what to do next. Work through it in order.

## 1. Decide whether it is a real secret

- **A real secret:** a credential that works, or worked, anywhere. Go to step 2.
- **A test value:** a key made up for a test or an example that grants no
  access. Prefer to replace it with an obvious placeholder (for example
  `EXAMPLE_TOKEN`) so the scanner stops matching it. If it has to stay, see
  step 5.
- **A false positive:** text that only looks like a secret. See step 5.

If you aren't sure, treat it as real.

## 2. Remove it from your commits

The secret is in your local commits, so editing the file and making a new commit
is not enough. Remove it from every commit you are about to push.

If it is only in your latest commit:

```sh
# edit the file to remove the secret, then
git add <file>
git commit --amend
git push
```

If it is in an earlier commit, rewrite your unpushed commits from that point:

```sh
git rebase -i <commit-that-added-the-secret>~1
# mark that commit "edit", remove the secret, then
git add <file>
git commit --amend
git rebase --continue
git push
```

Load the value at run time instead of committing it: an environment variable, a
local file listed in `.gitignore`, or a GitHub Actions secret.

## 3. Rotate it if it may have left your machine

Push protection stopped the secret reaching GitHub, but revoke it and issue a
new one if any of these is true:

- you pushed the same commit to another remote or fork;
- you pasted the value into an issue, a pull request, a chat or a log;
- a CI run or another tool read it;
- you bypassed the block earlier, or a secret scanning alert names it.

A secret that reached a public repository is compromised, even if you delete it
or rewrite history afterwards. Revoke it with its provider first, then clean up.

## 4. Report it

If the secret reached GitHub or anywhere else outside your machine, or belongs
to the Foundation or a project rather than to you, report it privately. **Do not
file a public issue.**

- Email **<security@uor.foundation>**, as [SECURITY.md](../SECURITY.md) sets
  out.
- Tell the repository's maintainers, listed in
  [MAINTAINERS.md](../MAINTAINERS.md).

Say which repository and commit, what kind of secret it was, whether you have
rotated it, and where else it may have gone. Don't include the secret itself.

A secret that push protection blocked, that never left your machine and that
only you held needs no report once you have removed it.

## 5. When bypassing the block is acceptable

GitHub lets you bypass the block by choosing a reason, or asks you to request a
bypass instead. Bypass, or request one, only for these:

- **It's a false positive:** the text is not a credential.
- **It's used in tests:** a made-up value that grants no access to anything.

Never bypass for a real secret, and never choose "I'll fix it later". Remove the
secret as in step 2 instead. Every bypass is recorded and opens a secret
scanning alert that maintainers review.

Only organization owners approve push protection bypasses in this organization.
When GitHub asks you to request a bypass, choose one of the reasons above and
explain it. An owner approves or denies the request, and a request that nobody
reviews expires after 7 days.
