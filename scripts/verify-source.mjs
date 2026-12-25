#!/usr/bin/env node
// Verifies the Fedora spec against the real pinned GitHub source archive.
//
// Checks:
// - required spec tags: Name, Version, Release, Summary, License, URL,
//   BuildArch, Source0, Requires curl/jq, %prep/%install/%check/%files/%changelog
// - Source0 resolves (expand %{commit}, %{name}, %{version}) and downloads
// - tarball SHA-256 matches the pinned value
// - archive top-level directory matches the %autosetup -n value
// - bin/rewuu passes `sh -n` and prints the expected version
//
// Run: node scripts/verify-source.mjs
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const spec = readFileSync(join(root, 'rewuu-cli.spec'), 'utf8');

const failures = [];
const check = (ok, label) => {
  if (!ok) failures.push(label);
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${label}`);
};

const tag = (name) => {
  const m = spec.match(new RegExp('^' + name + ':\\s*(.+?)\\s*$', 'm'));
  return m ? m[1] : null;
};

const commit = (spec.match(/^%global\s+commit\s+([0-9a-f]{40})\s*$/m) || [])[1];
const name = tag('Name');
const version = tag('Version');
const release = tag('Release');
const summary = tag('Summary');
const license = tag('License');
const url = tag('URL');
const buildArch = tag('BuildArch');
const source0 = tag('Source0');
const requires = [...spec.matchAll(/^Requires:\s*(.+?)\s*$/gm)].map((m) => m[1]);

check(commit === 'ecbe00ccd93b3acc4619a4031e7a800289110d68', 'commit pinned to ecbe00ccd93b3acc4619a4031e7a800289110d68');
check(name === 'rewuu-cli', 'Name: rewuu-cli');
check(version === '1.0.0', 'Version: 1.0.0');
check(release === '1%{?dist}', 'Release: 1%{?dist}');
check(summary === 'CLI for Rewuu Feedback Forms', 'Summary: CLI for Rewuu Feedback Forms');
check(license === 'MIT', 'License: MIT');
check(url === 'https://rewuu.com', 'URL: https://rewuu.com');
check(buildArch === 'noarch', 'BuildArch: noarch');
check(requires.includes('curl') && requires.includes('jq'), 'Requires: curl and jq');
check(/^%prep$/m.test(spec) && /^%install$/m.test(spec) && /^%check$/m.test(spec) && /^%files$/m.test(spec) && /^%changelog$/m.test(spec), 'spec sections %prep/%install/%check/%files/%changelog present');
check(/^%check\n(?:.*\n)*?sh -n bin\/rewuu/m.test(spec), '%check runs sh -n bin/rewuu');
check(/^%changelog\n\* Sat Dec 26 2026 Mohammed Ali Dashti <madashti23@gmail\.com> - 1\.0\.0-1/m.test(spec), '%changelog entry present with maintainer and 1.0.0-1');

if (!source0 || !commit) {
  console.error('cannot expand Source0 without Source0 tag and commit');
  process.exit(1);
}

const expanded = source0
  .replace(/%\{commit\}/g, commit)
  .replace(/%\{name\}/g, name)
  .replace(/%\{version\}/g, version);
check(expanded.startsWith('https://github.com/madashti23/rewuu-cli-docker/archive/'), 'Source0 points at pinned GitHub archive');

const expectedSha = '2a41168c7fa35dcc02cd6846d335b5990931e965f63829a29b268afc3c407944';
const work = mkdtempSync(join(tmpdir(), 'rewuu-fedora-rpm-'));
try {
  const tarPath = join(work, 'src.tar.gz');
  console.log('downloading', expanded);
  execFileSync('curl', ['-fsSL', '-o', tarPath, expanded]);
  const actualSha = createHash('sha256').update(readFileSync(tarPath)).digest('hex');
  check(actualSha === expectedSha, `tarball sha256 matches ${expectedSha} (got ${actualSha})`);

  const extract = join(work, 'x');
  execFileSync('mkdir', ['-p', extract]);
  execFileSync('tar', ['-xzf', tarPath, '-C', extract]);
  const top = 'rewuu-cli-docker-' + commit;
  const autosetup = (spec.match(/^%autosetup\s+-n\s+(\S+)\s*$/m) || [])[1]?.replace(/%\{commit\}/g, commit);
  check(autosetup === top, `%autosetup -n ${top} (got ${autosetup})`);
  check(readFileSync(join(extract, top, 'bin', 'rewuu'), 'utf8').length > 0, 'archive contains bin/rewuu');

  execFileSync('sh', ['-n', join(extract, top, 'bin', 'rewuu')]);
  check(true, 'sh -n bin/rewuu');
  const ver = execFileSync('sh', [join(extract, top, 'bin', 'rewuu'), 'version'], { encoding: 'utf8' }).trim();
  check(ver === `rewuu ${version}`, `bin/rewuu version prints "rewuu ${version}" (got "${ver}")`);
} finally {
  rmSync(work, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`Verification failed (${failures.length}):`);
  for (const f of failures) console.error('- ' + f);
  process.exit(1);
}
console.log('Source/spec verification passed.');
