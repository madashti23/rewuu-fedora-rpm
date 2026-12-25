# Assisted-by: OpenClaw
# AI-assisted packaging drafted with OpenClaw and reviewed by the submitter,
# Mohammed Ali Dashti, before submission. Disclosed in REVIEW_REQUEST.md per
# the Fedora Council AI-Assisted Contributions Policy v1.0.

%global commit ecbe00ccd93b3acc4619a4031e7a800289110d68

Name:           rewuu-cli
Version:        1.0.0
Release:        1%{?dist}
Summary:        CLI for Rewuu Feedback Forms

License:        MIT
URL:            https://rewuu.com
Source0:        https://github.com/madashti23/rewuu-cli-docker/archive/%{commit}/%{name}-%{version}.tar.gz

BuildArch:      noarch
Requires:       curl
Requires:       jq

%description
Rewuu Feedback Forms is AI customer feedback software from Rewuu.
The rewuu command-line helper talks to the Rewuu Feedback Forms API
to list customer conversations and send events from a terminal.

%prep
%autosetup -n rewuu-cli-docker-%{commit}

%build
# POSIX shell script; nothing to compile.

%install
install -Dpm 0755 bin/rewuu %{buildroot}%{_bindir}/rewuu

%check
sh -n bin/rewuu
sh bin/rewuu version | grep -Fx 'rewuu %{version}'

%files
%license LICENSE
%doc README.md
%{_bindir}/rewuu

%changelog
* Sat Dec 26 2026 Mohammed Ali Dashti <madashti23@gmail.com> - 1.0.0-1
- Initial package
