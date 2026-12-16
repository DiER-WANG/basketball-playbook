#!/usr/bin/env bash
set -euo pipefail

# Defaults verified against the existing Fitloop static site.
SERVER="${SERVER:-root@47.94.107.33}"
PORT="${PORT:-22}"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="$(date -u +%Y%m%dT%H%M%SZ)"
ARCHIVE="$(mktemp -t courtbook-release)"
trap 'rm -f "$ARCHIVE"' EXIT

cd "$REPO_DIR"
npm run build -- --base=/basketball/
COPYFILE_DISABLE=1 tar --no-xattrs -czf "$ARCHIVE" -C dist .
scp -P "$PORT" -o BatchMode=yes -o ConnectTimeout=15 "$ARCHIVE" "$SERVER:/tmp/courtbook-$VERSION.tgz"
ssh -p "$PORT" -o BatchMode=yes -o ConnectTimeout=15 "$SERVER" bash -s -- "$VERSION" <<'REMOTE'
set -euo pipefail
VERSION="$1"
[[ "$VERSION" =~ ^[0-9]{8}T[0-9]{6}Z$ ]] || exit 1
RELEASE="/var/www/courtbook/releases/$VERSION"
LIVE="/var/www/fitlooop/basketball"
ARCHIVE="/tmp/courtbook-$VERSION.tgz"
if [ -e "$LIVE" ] && [ ! -L "$LIVE" ]; then
  echo 'Refusing to replace an existing non-symlink site directory.' >&2
  exit 1
fi
mkdir -p "$RELEASE"
tar -xzf "$ARCHIVE" -C "$RELEASE"
chown -R www-data:www-data /var/www/courtbook
find /var/www/courtbook -type d -exec chmod 755 {} +
find "$RELEASE" -type f -exec chmod 644 {} +
test -s "$RELEASE/index.html"
PREVIOUS="$(readlink "$LIVE" || true)"
printf '%s\n' "$PREVIOUS" > "$RELEASE/previous-release.txt"
ln -s "$RELEASE" "/var/www/courtbook/live-$VERSION"
mv -Tf "/var/www/courtbook/live-$VERSION" "$LIVE"
rm -f "$ARCHIVE"

if ! curl --fail --silent --show-error --max-time 20 --resolve fitlooop.com:443:127.0.0.1 \
  https://fitlooop.com/basketball/ | grep -q 'COURTBOOK'; then
  if [ -n "$PREVIOUS" ]; then
    ln -s "$PREVIOUS" "/var/www/courtbook/rollback-$VERSION"
    mv -Tf "/var/www/courtbook/rollback-$VERSION" "$LIVE"
  else
    rm -f "$LIVE"
  fi
  echo 'Site check failed; restored the previous site.' >&2
  exit 1
fi
printf 'Deployed release: %s\nURL: https://fitlooop.com/basketball/\n' "$VERSION"
REMOTE
