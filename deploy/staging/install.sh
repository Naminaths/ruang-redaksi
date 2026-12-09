#!/bin/bash
set -euo pipefail
# Run from a verified checkout as root on the staging host.
if [[ $EUID != 0 || $# != 2 ]]; then
  echo "Usage: sudo bash install.sh public-key-file google-web-client-id" >&2
  exit 2
fi
source_dir=$(cd -- "$(dirname -- "$0")" && pwd)
key=$(awk 'NR == 1 {print $1 " " $2}' "$1")
[[ $key =~ ^ssh-ed25519[[:space:]][A-Za-z0-9+/=]+$ ]]
ssh-keygen -l -f "$1" >/dev/null
[[ $2 =~ ^[a-zA-Z0-9-]+\.apps\.googleusercontent\.com$ ]]
runtime=/usr/local/lib/ruang-redaksi-staging
deploy_home=/var/lib/rr-stage-deploy
base=/srv/ruang-redaksi-staging
getent passwd rr-stage >/dev/null || useradd --system --user-group --no-create-home --home-dir /nonexistent --shell /usr/sbin/nologin rr-stage
getent passwd rr-stage-deploy >/dev/null || useradd --system --user-group --no-create-home --home-dir "$deploy_home" --shell /bin/sh --password '*' rr-stage-deploy
[[ $(getent passwd rr-stage-deploy | cut -d: -f6) == "$deploy_home" ]]
install -d -m0755 -o root -g root "$runtime" "$deploy_home" "$deploy_home/.ssh"
install -d -m0755 -o rr-stage-deploy -g rr-stage-deploy "$base" "$base/releases"
install -m0755 /usr/local/bin/bun "$runtime/bun"
install -m0755 "$source_dir/receive.py" "$runtime/receive.py"
install -m0644 "$source_dir/ruang-redaksi-staging.service" /etc/systemd/system/ruang-redaksi-staging.service
tmp=$(mktemp -d)
trap 'rm -f "$tmp"/{env,sudoers,authorized_keys}; rmdir "$tmp"' EXIT
printf 'RUANG_REDAKSI_ORIGIN=https://staging-dashboard-tim.pandanganjogja.com\nGOOGLE_CLIENT_ID=%s\n' "$2" > "$tmp/env"
install -m0600 "$tmp/env" /etc/ruang-redaksi-staging.env
printf 'rr-stage-deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart ruang-redaksi-staging.service\n' > "$tmp/sudoers"
visudo -cf "$tmp/sudoers"
install -m0440 "$tmp/sudoers" /etc/sudoers.d/ruang-redaksi-staging
printf 'restrict,command="%s/receive.py" %s\n' "$runtime" "$key" > "$tmp/authorized_keys"
install -m0644 "$tmp/authorized_keys" "$deploy_home/.ssh/authorized_keys"
systemctl daemon-reload
systemctl enable ruang-redaksi-staging.service
