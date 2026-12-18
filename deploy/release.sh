#!/usr/bin/env bash
set -Eeuo pipefail
umask 077

export DIO_WEBSITE_HOME=/opt/dio-website
cd "$DIO_WEBSITE_HOME"
readonly domain=www.dewshire.com
readonly upstream_file=/etc/nginx/upstreams/dio-website.conf

fail() { printf '%s\n' "$*" >&2; exit 1; }

use_slot() {
    slot=$1
    export DIO_REVISION=$2
    case "$slot" in
        blue) export DIO_WEBSITE_PORT=18091 ;;
        green) export DIO_WEBSITE_PORT=18092 ;;
        *) fail 'Invalid deployment slot' ;;
    esac
}

release() {
    docker compose --project-name "dio-website-$slot" -f compose.release.yaml "$@"
}

verify_image() {
    local info
    info=$(docker image inspect --format '{{.Os}}/{{.Architecture}} {{.Config.User}} {{index .Config.Labels "org.opencontainers.image.revision"}}' "dio-website:$revision")
    [[ "$info" == "linux/amd64 101:101 $revision" ]] || fail 'Invalid website image metadata'
}

[[ $(id -u) == 0 ]] || fail 'Host deployment requires root privileges'
exec 9>release.lock
flock -w 600 9 || fail 'Another release is still running'

mode=${1:-receive}
case "$mode" in
    receive|stage)
        [[ -z ${SSH_ORIGINAL_COMMAND:-} ]] || fail 'Remote commands are disabled'
        IFS= read -r -n 41 revision || fail 'Missing deployment revision'
        ;;
    activate) revision=${2:-} ;;
    *) fail 'Unknown deployment mode' ;;
esac
[[ "$revision" =~ ^[0-9a-f]{40}$ ]] || fail 'Invalid deployment revision'

if [[ "$mode" == receive || "$mode" == stage ]]; then
    bundle=$(mktemp "$DIO_WEBSITE_HOME/image-bundle.XXXXXXXX.tar.gz")
    trap 'rm -f -- "$bundle"' EXIT
    timeout 600 head -c 268435457 > "$bundle"
    [[ $(stat -c %s "$bundle") -le 268435456 ]] || fail 'Image bundle exceeds 256 MiB'
    timeout 120 tar -xOzf "$bundle" -- manifest.json | python3 -c '
import json, sys
manifest = json.load(sys.stdin)
expected = [f"dio-website:{sys.argv[1]}"]
if not isinstance(manifest, list) or len(manifest) != 1:
    raise SystemExit("image bundle must contain one image")
tags = sorted(tag for entry in manifest for tag in entry.get("RepoTags", []))
if tags != expected:
    raise SystemExit("image bundle tags do not match the release")
' "$revision"
    if docker image inspect "dio-website:$revision" >/dev/null 2>&1; then
        printf 'Using staged image for %s\n' "$revision"
    else
        docker image load --input "$bundle"
    fi
    rm -f -- "$bundle"
    trap - EXIT
fi

verify_image
[[ "$mode" != stage ]] || exit 0

previous_slot= previous_revision=
if [[ -f "$upstream_file" && $(head -n 1 "$upstream_file") == '# dio-website-slot '* ]]; then
    read -r _ _ previous_slot previous_revision < "$upstream_file"
    [[ "$previous_revision" =~ ^[0-9a-f]{40}$ ]] || fail 'Invalid current deployment marker'
fi

if [[ "$revision" == "$previous_revision" ]]; then
    use_slot "$previous_slot" "$previous_revision"
    if [[ -n $(release ps -q --status running website) ]]; then
        curl -fsS --max-time 8 "https://$domain/healthz" >/dev/null
        printf 'Release %s is already active and healthy in %s\n' "$revision" "$previous_slot"
        exit 0
    fi
fi

case "$previous_slot" in
    blue) candidate=green ;;
    ''|green) candidate=blue ;;
    *) fail 'Invalid current deployment slot' ;;
esac

upstream_dir=$(dirname "$upstream_file")
mkdir -p "$upstream_dir"
candidate_upstream=$(mktemp "$upstream_dir/.dio-website.candidate.XXXXXXXX")
backup_upstream=$(mktemp "$upstream_dir/.dio-website.backup.XXXXXXXX")
had_upstream=0
if [[ -f "$upstream_file" ]]; then
    cp -p -- "$upstream_file" "$backup_upstream"
    had_upstream=1
else
    rm -f -- "$backup_upstream"
fi
upstream_swapped=0
release_succeeded=0

rollback() {
    local status=$?
    trap - EXIT
    if (( ! release_succeeded )); then
        set +e
        if (( upstream_swapped )); then
            if (( had_upstream )); then
                mv -T -- "$backup_upstream" "$upstream_file" && nginx -t && systemctl reload nginx
            else
                rm -f -- "$upstream_file" && nginx -t && systemctl reload nginx
            fi
        fi
        use_slot "$candidate" "$revision"
        release down --remove-orphans >/dev/null 2>&1 || release stop website >/dev/null 2>&1
    fi
    rm -f -- "$candidate_upstream" "$backup_upstream"
    exit "$status"
}
trap rollback EXIT
trap 'exit 130' INT
trap 'exit 143' TERM HUP

use_slot "$candidate" "$revision"
release up -d --wait --wait-timeout 60 website
curl -fsS --retry 5 --retry-all-errors --retry-delay 1 --max-time 4 "http://127.0.0.1:$DIO_WEBSITE_PORT/healthz" >/dev/null

cat > "$candidate_upstream" <<EOF
# dio-website-slot $candidate $revision
upstream dio_website { server 127.0.0.1:$DIO_WEBSITE_PORT; keepalive 16; }
EOF
chmod 0644 "$candidate_upstream"

mv -T -- "$candidate_upstream" "$upstream_file"
upstream_swapped=1
nginx -t
systemctl reload nginx
curl -fsS --retry 8 --retry-all-errors --retry-delay 2 --connect-timeout 5 --max-time 8 "https://$domain/healthz" >/dev/null

release_succeeded=1

if [[ -n "$previous_slot" && "$previous_slot" != "$candidate" ]]; then
    use_slot "$previous_slot" "${previous_revision:-$revision}"
    release down --remove-orphans >/dev/null 2>&1 || release stop website >/dev/null 2>&1 || true
fi

while IFS= read -r img_ref; do
    [[ -n "$img_ref" ]] || continue
    img_tag=${img_ref#dio-website:}
    if [[ "$img_tag" == "$revision" ]] || [[ -n "$previous_revision" && "$img_tag" == "$previous_revision" ]]; then
        continue
    fi
    docker image rm "$img_ref" >/dev/null 2>&1 || true
done < <(docker image ls --format '{{.Repository}}:{{.Tag}}' dio-website | grep -v ':<none>$' || true)
docker image prune -f >/dev/null 2>&1 || true

printf 'Active release %s in %s\n' "$revision" "$candidate"
