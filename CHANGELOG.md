# Changelog

## 1.3.0 - 2026-12-13

- `bash install.sh all` now includes the companion bar plugin, so a fresh
  install gets the Muse icon in the top bar without a separate step.
- New `muse-ai plugin-install --if-missing` mode: keeps an existing plugin
  and re-enables it instead of failing or backing it up.
- New `muse-ai update` command (`--check`, `--no-plugin`): pulls the repo,
  refreshes the CLI, launcher, and plugin source, and reinstalls the bar
  plugin. Refuses to run with uncommitted changes in the clone.
- `muse-ai doctor` and `muse-ai status` now report whether the bar plugin
  is installed and enabled.
- `muse-ai doctor --verify-pairing` verifies the saved gadget pairing via
  `sudo musegadget doctor`; without the flag, doctor and status explain
  that the saved pairing is root-owned and how to verify it.
- Plugin force reinstalls now prune old plugin backups, keeping only the
  newest one.
- Bar plugin tooltip for the active state now reads "Muse linked" instead
  of "pairing not verified".
- PKGBUILD now packages the plugin Safety.js and i18n strings it was
  missing, and its version base matches the CLI version.

## 1.2.0

- Tooltip safety sanitizing and i18n strings for the bar plugin, plus the
  reviewed gadget installer script.
