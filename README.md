# Unifi Drive / UNAS Card

<!-- ha-marketplace:exclude-start -->
[![CI](https://github.com/memphi2/ha-unifi-drive-card/actions/workflows/ci.yml/badge.svg)](https://github.com/memphi2/ha-unifi-drive-card/actions/workflows/ci.yml)
[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/default/blob/master/plugin)
[![Marketplace](https://img.shields.io/badge/Home_Assistant-Marketplace-41BDF5?style=flat-square)](https://contributors.home-assistant.io/marketplace/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
<!-- ha-marketplace:exclude-end -->

A Home Assistant dashboard card for the [`unifi_unas` integration](https://github.com/memphi2/ha-unifi-drive). See storage, pools, drives, snapshots and system status together. The card starts in compact mode and adjusts its blocks to the available dashboard width.

<!-- ha-marketplace:exclude-start -->
## Install

First, install the `unifi_unas` integration and confirm its entities appear in Home Assistant. The card displays those entities; it does not connect to the UNAS directly.

[![Open in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=memphi2&repository=ha-unifi-drive-card&category=plugin)

On Home Assistant 2026.11 or newer, use the button above or find **Unifi Drive / UNAS Card** under **Settings > Marketplace > Dashboard**. On earlier supported versions, find it in **HACS > Dashboard**. It is in the default catalog, so you do not need to add a custom repository. Refresh the dashboard page after installation. Do not install both methods or add a duplicate resource.

For manual installation or resource troubleshooting, see the [installation guide](docs/installation.md). The supported minimum is Home Assistant 2026.4.0.
<!-- ha-marketplace:exclude-end -->

## Add Your Card

1. Open a dashboard, choose **Edit dashboard**, then **Add card**.
2. Select **Unifi Drive / UNAS Card** and choose your Home Assistant UNAS device in the visual editor.
3. Save the card. Leave **Compact** enabled for the default layout.

If you manage more than one UNAS, select the intended device explicitly. You can change the card title, visible sections and entities in the visual editor later.

For a YAML dashboard, the smallest configuration is:

```yaml
type: custom:unifi-drive-card
```

With multiple devices, add the Home Assistant device ID:

```yaml
type: custom:unifi-drive-card
device_id: your_home_assistant_device_id
```

The [configuration guide](docs/configuration.md) covers section order, entity overrides, actions and other YAML options.

## What You Can Control

- Storage and health: aggregate usage, throughput, pools and drives.
- Snapshots and backups: target settings and task buttons when exposed by the integration.
- System and updates: fan mode, Wake-on-LAN and available update controls.
- Dashboard layout: compact or roomier spacing, selected sections and a width-aware arrangement.

Restart and shutdown buttons are hidden by default. Enable **System actions** only when you need them; the card asks for confirmation before pressing them.

## Screenshots

| Compact overview | Snapshot controls |
| --- | --- |
| <img src="assets/screenshot-card.png" alt="Compact storage overview" width="320"> | <img src="assets/screenshot2-card.png" alt="Snapshot controls" width="320"> |
| System controls | Updates and diagnostics |
| <img src="assets/screenshot3-card.png" alt="System controls with private address redacted" width="320"> | <img src="assets/screenshot4-card.png" alt="Update and diagnostic entities" width="320"> |

## Help And Project Info

- [Installation and missing card](docs/installation.md) | [Troubleshooting](docs/troubleshooting.md)
- [Configuration](docs/configuration.md) | [Development and tests](docs/development.md)
- [Security reporting](SECURITY.md) | [Changelog](CHANGELOG.md) | [Latest release notes](release-notes/v0.3.7.md)
- [License](LICENSE) | [Third-party notices](THIRD_PARTY_NOTICES.md) | [Legal and acknowledgements](docs/legal.md)

Built with Codex.

## Trademark Notice

This independent, MIT-licensed card is not affiliated with, sponsored by or endorsed by Ubiquiti, Home Assistant, HACS or Mushroom. Their names are used only to identify compatible products and services. See the [full legal and trademark notice](docs/legal.md).
