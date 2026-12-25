# Fedora Package Review request — rewuu-cli

Ready-to-file text for a Fedora Package Review bug on Bugzilla
(https://bugzilla.redhat.com/bugzilla/enter_bug.cgi?product=Fedora&format=fedora-review).

The public Spec URL and SRPM URL below point at the GitHub release assets
built by GitHub Actions on `fedora:42` (`madashti23/rewuu-fedora-rpm` release
`v1.0.0-1`). Confirm the Fedora Account System username before filing.
Nothing in this file has been sent.

## Bugzilla fields

- **Product:** Fedora
- **Component:** Package Review
- **Summary:** Review Request: rewuu-cli - CLI for Rewuu Feedback Forms
- **Flags:** fedora-review+

## Description (paste into the Bugzilla comment)

```text
Spec URL: https://github.com/madashti23/rewuu-fedora-rpm/releases/download/v1.0.0-1/rewuu-cli.spec
SRPM URL: https://github.com/madashti23/rewuu-fedora-rpm/releases/download/v1.0.0-1/rewuu-cli-1.0.0-1.fc42.src.rpm
Description:
rewuu-cli is a small command-line helper for the Rewuu Feedback Forms API.
It lists recent customer conversations, reads one conversation with its
questions and answers, and sends an event to a published form from a terminal.
Rewuu Feedback Forms is AI customer feedback software from Rewuu.

The package is a noarch RPM containing the POSIX shell client bin/rewuu,
installed as /usr/bin/rewuu. It requires curl and jq at runtime and ships no
credentials or configuration. Upstream is MIT licensed at
https://github.com/madashti23/rewuu-cli-docker, pinned to commit
ecbe00ccd93b3acc4619a4031e7a800289110d68; the spec URL tag is
https://rewuu.com.

Fedora Account System Username: madashti23

AI assistance disclosure:
This spec file and review request were drafted with assistance from the AI
coding assistant OpenClaw and reviewed by the submitter, Mohammed Ali Dashti,
before submission. Per the Fedora Council AI-Assisted Contributions Policy
v1.0 (https://docs.fedoraproject.org/en-US/council/policy/ai-contribution-policy/),
this assistance is disclosed here and in the commit message trailer:

Assisted-by: OpenClaw
```
