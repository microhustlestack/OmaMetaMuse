#!/usr/bin/env bash
set -euo pipefail
trap 'rc=$?; echo; echo "Installer exit status: $rc"; read -r -p "Press Enter to close this terminal… " || true' EXIT
"$HOME/.local/bin/muse-ai" security
printf '\nThis installs /opt/musegadget, a boot-enabled system service, and any missing dependencies.\n'
printf 'It changes Bluetooth settings and may disconnect Bluetooth devices briefly.\n'
printf 'Muse commands will run with your account permissions.\n'
printf 'Enter your SDK token ONLY at the hidden local prompt; never paste it in chat.\n\n'
read -r -p 'Type INSTALL to accept the notices and install on this machine: ' answer
[[ $answer == INSTALL ]] || { echo 'Cancelled.'; exit 1; }
installer="$HOME/.cache/muse-ai/upstream-install.sh"
printf '%s  %s\n' '934057b0575b821e075b72c0b5ff80d075d8d08cabfc55c68a0982826625f6c3' "$installer" | sha256sum --check --status
bash "$installer" --run-as "$(id -un)"
"$HOME/.local/bin/muse-ai" status
omarchy-shell io.github.microhustlestack.muse refresh || true
