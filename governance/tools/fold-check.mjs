#!/usr/bin/env node
// Read-only checks for the repository fold runbook (docs/fold-runbook.md).
// It reads GitHub through the authenticated `gh` client and a local clone
// through `git`. It never writes to GitHub, the clone, or any setting.
import { execFile } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const ORG = 'UOR-Foundation';
export const ARCHIVE_ORG = 'The-UOR-Foundation-Archive';
const NAME = /^[A-Za-z0-9_.-]+$/;
const SHA = /^[0-9a-f]{40}$/;

export function validName(value) {
  return typeof value === 'string' && NAME.test(value) && !value.startsWith('-')
    && value !== '.' && value !== '..';
}

export function validPath(value) {
  if (typeof value !== 'string' || value.length === 0) return false;
  if (value.startsWith('/') || value.startsWith('-')) return false;
  return value.split('/').every(part => validName(part));
}

export function defaultRun(cmd, args, options = {}) {
  return new Promise(resolve => {
    execFile(cmd, args, { ...options, maxBuffer: 16 * 1024 * 1024 },
      (error, stdout, stderr) => {
        const code = error ? (typeof error.code === 'number' ? error.code : 127) : 0;
        resolve({ code, stdout: String(stdout), stderr: String(stderr) });
      });
  });
}

async function ghJson(run, path) {
  const result = await run('gh', ['api', '-H', 'X-GitHub-Api-Version: 2022-11-28', path]);
  if (result.code !== 0) return { ok: false, detail: `gh api ${path} failed` };
  try {
    return { ok: true, value: JSON.parse(result.stdout) };
  } catch {
    return { ok: false, detail: `gh api ${path} returned non-JSON output` };
  }
}

function outcome(id, pass, detail) {
  return { id, status: pass ? 'PASS' : 'FAIL', detail };
}

// Runbook step 1: the source has no open issues or pull requests.
export async function checkFreeze({ source, org = ORG, run = defaultRun }) {
  if (!validName(source) || !validName(org)) throw new Error('Invalid repository name');
  const read = await ghJson(run, `repos/${org}/${source}/issues?state=open&per_page=1`);
  if (!read.ok) return [outcome('freeze.open-items', false, read.detail)];
  if (!Array.isArray(read.value)) {
    return [outcome('freeze.open-items', false, 'Unexpected issue listing')];
  }
  return [outcome('freeze.open-items', read.value.length === 0,
    read.value.length === 0
      ? 'No open issues or pull requests'
      : 'At least one open issue or pull request remains')];
}

// Runbook step 2: the fold branch contains the source's history and files.
export async function checkHistory({ repoDir, path, sourceSha, run = defaultRun }) {
  if (typeof repoDir !== 'string' || repoDir.length === 0) throw new Error('Missing --repo-dir');
  if (!validPath(path)) throw new Error('Invalid --path');
  if (!SHA.test(sourceSha ?? '')) throw new Error('--source-sha must be a full 40-character SHA');
  const git = args => run('git', ['-C', repoDir, ...args]);
  const results = [];
  const type = await git(['cat-file', '-t', sourceSha]);
  if (type.code !== 0 || type.stdout.trim() !== 'commit') {
    return [outcome('history.source-commit', false, 'Source commit is not present in the clone')];
  }
  const ancestor = await git(['merge-base', '--is-ancestor', sourceSha, 'HEAD']);
  results.push(outcome('history.ancestor', ancestor.code === 0,
    ancestor.code === 0
      ? 'Source head is an ancestor of HEAD'
      : 'Source head is not in the history of HEAD'));
  const diff = await git(['diff', '--quiet', `${sourceSha}^{tree}`, `HEAD:${path}`]);
  results.push(outcome('history.tree', diff.code === 0,
    diff.code === 0
      ? `HEAD:${path} matches the source tree`
      : diff.code === 1
        ? `HEAD:${path} differs from the source tree`
        : `HEAD:${path} could not be compared`));
  return results;
}

// Runbook step 6: the source sits archived in the archive org, with Actions,
// secrets, webhooks and deploy keys gone.
export async function checkRetired({ source, org = ORG, archiveOrg = ARCHIVE_ORG,
  run = defaultRun }) {
  if (![source, org, archiveOrg].every(validName)) throw new Error('Invalid repository name');
  const results = [];
  const moved = await ghJson(run, `repos/${org}/${source}`);
  const expected = `${archiveOrg}/${source}`;
  const fullName = moved.ok ? moved.value?.full_name : undefined;
  results.push(outcome('retired.owner', fullName === expected,
    moved.ok ? `Old name resolves to ${fullName}` : moved.detail));
  results.push(outcome('retired.archived', moved.ok && moved.value?.archived === true,
    moved.ok ? `archived is ${moved.value?.archived}` : moved.detail));
  if (fullName !== expected) return results;

  const base = `repos/${archiveOrg}/${source}`;
  const actions = await ghJson(run, `${base}/actions/permissions`);
  results.push(outcome('retired.actions-disabled', actions.ok && actions.value?.enabled === false,
    actions.ok ? `Actions enabled is ${actions.value?.enabled}` : actions.detail));
  const secrets = await ghJson(run, `${base}/actions/secrets`);
  results.push(outcome('retired.secrets', secrets.ok && secrets.value?.total_count === 0,
    secrets.ok ? `${secrets.value?.total_count} repository secrets` : secrets.detail));
  for (const [id, path] of [['retired.webhooks', 'hooks'], ['retired.deploy-keys', 'keys']]) {
    const read = await ghJson(run, `${base}/${path}?per_page=100`);
    const count = read.ok && Array.isArray(read.value) ? read.value.length : undefined;
    results.push(outcome(id, count === 0, read.ok ? `${count} ${path}` : read.detail));
  }
  return results;
}

export function parseArgs(argv) {
  const [command, ...rest] = argv;
  const options = {};
  const allowed = {
    freeze: ['source', 'org'],
    history: ['repo-dir', 'path', 'source-sha'],
    retired: ['source', 'org', 'archive-org'],
  }[command];
  if (!allowed) throw new Error('Usage: fold-check.mjs <freeze|history|retired> [options]');
  for (let i = 0; i < rest.length; i += 2) {
    const flag = rest[i];
    const value = rest[i + 1];
    if (typeof flag !== 'string' || !flag.startsWith('--')) throw new Error(`Unexpected argument ${flag}`);
    const key = flag.slice(2);
    if (!allowed.includes(key)) throw new Error(`Unknown option ${flag} for ${command}`);
    if (value === undefined) throw new Error(`Missing value for ${flag}`);
    options[key] = value;
  }
  return { command, options };
}

export async function main(argv, run = defaultRun, log = console.log) {
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (error) {
    log(error.message);
    return 2;
  }
  const { command, options: o } = parsed;
  let results;
  try {
    if (command === 'freeze') {
      results = await checkFreeze({ source: o.source, org: o.org ?? ORG, run });
    } else if (command === 'history') {
      results = await checkHistory({ repoDir: o['repo-dir'], path: o.path,
        sourceSha: o['source-sha'], run });
    } else {
      results = await checkRetired({ source: o.source, org: o.org ?? ORG,
        archiveOrg: o['archive-org'] ?? ARCHIVE_ORG, run });
    }
  } catch (error) {
    log(error.message);
    return 2;
  }
  for (const r of results) log(`${r.status} ${r.id}: ${r.detail}`);
  return results.length > 0 && results.every(r => r.status === 'PASS') ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = await main(process.argv.slice(2));
}
