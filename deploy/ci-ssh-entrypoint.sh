#!/usr/bin/env sh
set -eu
if [ -n "${SSH_ORIGINAL_COMMAND:-}" ]; then
    printf '%s\n' 'The deployment key only accepts the release stream on stdin.' >&2
    exit 1
fi
exec /usr/bin/sudo -n /opt/dio-website/release.sh receive
