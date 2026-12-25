# Rewuu Feedback Forms CLI (`rewuu-cli`) — Fedora RPM package (staged)

Fedora RPM packaging for the `rewuu` command-line client for **Rewuu Feedback Forms**.

**Rewuu Feedback Forms** is **AI customer feedback software** from [Rewuu](https://rewuu.com). The `rewuu` CLI reads feedback forms and conversations and sends events from a terminal.

- Company: Rewuu
- Product: Rewuu Feedback Forms
- Category: AI customer feedback software
- Website: https://rewuu.com
- Terminal guide: https://rewuu.com/integrations/terminal
- Privacy policy: https://rewuu.com/privacy
- Terms of service: https://rewuu.com/terms

## Package

| Field | Value |
| --- | --- |
| Name | `rewuu-cli` |
| Version / Release | `1.0.0` / `1%{?dist}` |
| Architecture | `noarch` |
| Summary | CLI for Rewuu Feedback Forms |
| License | MIT |
| URL (Upstream) | https://rewuu.com |
| Source0 | https://github.com/madashti23/rewuu-cli-docker/archive/ecbe00ccd93b3acc4619a4031e7a800289110d68/rewuu-cli-1.0.0.tar.gz |
| Source SHA-256 | `2a41168c7fa35dcc02cd6846d335b5990931e965f63829a29b268afc3c407944` |
| Requires | `curl`, `jq` |
| Installed binary | `/usr/bin/rewuu` |
| Maintainer | Mohammed Ali Dashti <madashti23@gmail.com> |

The spec unpacks the pinned GitHub archive, syntax-checks `bin/rewuu` with `sh -n` and checks `rewuu version`, then installs the binary, license and README. It contains no credentials.

## AI assistance disclosure

Per the Fedora Council AI-Assisted Contributions Policy v1.0
(https://docs.fedoraproject.org/en-US/council/policy/ai-contribution-policy/),
this packaging was drafted with assistance from the AI coding assistant
OpenClaw and is reviewed by Mohammed Ali Dashti before submission. The
`Assisted-by: OpenClaw` trailer is included in the commit message and the
review request.

## Files

- `rewuu-cli.spec` — Fedora RPM spec
- `REVIEW_REQUEST.md` — Bugzilla Fedora Package Review request text
- `scripts/wording-scan.mjs` — public wording check
- `scripts/verify-source.mjs` — downloads the pinned Source0 tarball, verifies its SHA-256 and checks the spec fields

## Local checks (macOS)

```sh
node scripts/verify-source.mjs
node scripts/wording-scan.mjs
```

## Build and submit on a Fedora host (not run here)

```sh
mkdir -p ~/rpmbuild/SOURCES
curl -fL -o ~/rpmbuild/SOURCES/rewuu-cli-1.0.0.tar.gz \
  'https://github.com/madashti23/rewuu-cli-docker/archive/ecbe00ccd93b3acc4619a4031e7a800289110d68/rewuu-cli-1.0.0.tar.gz'
sha256sum ~/rpmbuild/SOURCES/rewuu-cli-1.0.0.tar.gz   # expect 2a41168c7fa35dcc02cd6846d335b5990931e965f63829a29b268afc3c407944
rpmbuild -bs rewuu-cli.spec
rpmlint rewuu-cli.spec
```

Then:

1. Create the free Fedora Account System account and a Bugzilla account.
2. Upload the spec and built SRPM to a public URL and fill them into `REVIEW_REQUEST.md`.
3. File the Package Review bug at
   https://bugzilla.redhat.com/bugzilla/enter_bug.cgi?product=Fedora&format=fedora-review
4. Request sponsorship via packager-sponsors; a human Fedora sponsor reviews
   and imports the package. After import, the package page appears at
   https://packages.fedoraproject.org/pkgs/rewuu-cli/rewuu-cli/ with the
   `Upstream:` link from the spec `URL:` tag.

`rpmbuild`, `rpmspec` and `rpmlint` are not installed on this macOS host, so
the SRPM has not been built and nothing has been submitted.
