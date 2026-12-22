import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  checkFreeze, checkHistory, checkRetired, defaultRun, main, parseArgs, validPath,
} from './fold-check.mjs';

const ok = body => ({ code: 0, stdout: JSON.stringify(body), stderr: '' });
const fail = () => ({ code: 1, stdout: '', stderr: 'HTTP 404' });

function ghFake(responses) {
  const calls = [];
  const run = async (cmd, args) => {
    assert.equal(cmd, 'gh');
    assert.equal(args[0], 'api');
    const path = args.at(-1);
    calls.push(path);
    return responses[path] ?? fail();
  };
  return { run, calls };
}

test('freeze passes only when the source has no open issues or pull requests', async () => {
  const empty = ghFake({ 'repos/UOR-Foundation/src/issues?state=open&per_page=1': ok([]) });
  assert.equal((await checkFreeze({ source: 'src', run: empty.run }))[0].status, 'PASS');
  const open = ghFake({ 'repos/UOR-Foundation/src/issues?state=open&per_page=1': ok([{ number: 1 }]) });
  assert.equal((await checkFreeze({ source: 'src', run: open.run }))[0].status, 'FAIL');
  const unreadable = ghFake({});
  assert.equal((await checkFreeze({ source: 'src', run: unreadable.run }))[0].status, 'FAIL');
});

const retiredOk = {
  'repos/UOR-Foundation/src': ok({ full_name: 'The-UOR-Foundation-Archive/src', archived: true }),
  'repos/The-UOR-Foundation-Archive/src/actions/permissions': ok({ enabled: false }),
  'repos/The-UOR-Foundation-Archive/src/actions/secrets': ok({ total_count: 0, secrets: [] }),
  'repos/The-UOR-Foundation-Archive/src/hooks?per_page=100': ok([]),
  'repos/The-UOR-Foundation-Archive/src/keys?per_page=100': ok([]),
};

test('retired passes when the source is archived in the archive org with nothing left', async () => {
  const { run } = ghFake(retiredOk);
  const results = await checkRetired({ source: 'src', run });
  assert.equal(results.length, 6);
  assert.ok(results.every(r => r.status === 'PASS'), JSON.stringify(results));
});

test('retired fails closed on each leftover, wrong owner or unreadable setting', async () => {
  const cases = [
    ['repos/UOR-Foundation/src', ok({ full_name: 'UOR-Foundation/src', archived: false })],
    ['repos/UOR-Foundation/src', ok({ full_name: 'The-UOR-Foundation-Archive/src', archived: false })],
    ['repos/The-UOR-Foundation-Archive/src/actions/permissions', ok({ enabled: true })],
    ['repos/The-UOR-Foundation-Archive/src/actions/secrets', ok({ total_count: 1 })],
    ['repos/The-UOR-Foundation-Archive/src/hooks?per_page=100', ok([{ id: 1 }])],
    ['repos/The-UOR-Foundation-Archive/src/keys?per_page=100', fail()],
  ];
  for (const [path, response] of cases) {
    const { run } = ghFake({ ...retiredOk, [path]: response });
    const results = await checkRetired({ source: 'src', run });
    assert.ok(results.some(r => r.status === 'FAIL'), `${path} should fail`);
  }
});

test('arguments are validated before any command runs', async () => {
  assert.equal(validPath('crates/uor-addr'), true);
  for (const bad of ['', '/abs', '../up', 'a/../b', '-flag', 'a b']) {
    assert.equal(validPath(bad), false, bad);
  }
  assert.throws(() => parseArgs(['delete', '--source', 'x']));
  assert.throws(() => parseArgs(['freeze', '--apply', 'yes']));
  assert.throws(() => parseArgs(['freeze', '--source']));
  const never = async () => { throw new Error('must not run'); };
  const lines = [];
  assert.equal(await main(['freeze', '--source', '../x'], never, l => lines.push(l)), 2);
  assert.equal(await main(['history', '--repo-dir', '.', '--path', 'p', '--source-sha', 'abc'],
    never, l => lines.push(l)), 2);
});

function git(dir, ...args) {
  return execFileSync('git', ['-C', dir, ...args], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.invalid',
      GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.invalid' },
  }).trim();
}

test('history check proves a subtree fold and catches a changed file', async t => {
  const root = mkdtempSync(join(tmpdir(), 'fold-check-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, 'source');
  const target = join(root, 'target');
  for (const dir of [source, target]) execFileSync('git', ['init', '-q', '-b', 'main', dir]);
  writeFileSync(join(source, 'lib.rs'), 'pub fn one() -> u8 { 1 }\n');
  git(source, 'add', '.');
  git(source, 'commit', '-q', '-m', 'source');
  const sourceSha = git(source, 'rev-parse', 'HEAD');
  writeFileSync(join(target, 'README.md'), 'target\n');
  git(target, 'add', '.');
  git(target, 'commit', '-q', '-m', 'target');
  git(target, 'fetch', '-q', source, 'main');
  git(target, 'merge', '-q', '-s', 'ours', '--no-commit', '--allow-unrelated-histories', 'FETCH_HEAD');
  git(target, 'read-tree', '--prefix=crates/source/', '-u', 'FETCH_HEAD');
  git(target, 'commit', '-q', '-m', 'fold source');

  const pass = await checkHistory({ repoDir: target, path: 'crates/source', sourceSha, run: defaultRun });
  assert.ok(pass.every(r => r.status === 'PASS'), JSON.stringify(pass));

  writeFileSync(join(target, 'crates/source/lib.rs'), 'pub fn one() -> u8 { 2 }\n');
  git(target, 'commit', '-q', '-am', 'drift');
  const drift = await checkHistory({ repoDir: target, path: 'crates/source', sourceSha, run: defaultRun });
  assert.equal(drift.find(r => r.id === 'history.tree').status, 'FAIL');

  const missing = await checkHistory({ repoDir: target, path: 'crates/source',
    sourceSha: 'f'.repeat(40), run: defaultRun });
  assert.equal(missing[0].status, 'FAIL');
});
