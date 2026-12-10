# Changelog

## Unreleased

### Changed

- None pending.

## 0.3.7 - 2026-12-10

### Changed

- Simplified the README around installation, first use and card settings. The
  Marketplace hides GitHub-only installation instructions on HA 2026.12 and
  newer.
- Test the latest stable Home Assistant frontend alongside the fixed minimum
  on every CI run and weekly, without relying on GitHub Raw downloads.
- Refresh locked development dependencies to resolve the `cross-spawn`,
  `minimatch` and `ws` audit findings, and check npm updates weekly.
- Clarified ZIP installation on HA 2026.12 and the JavaScript fallback for
  earlier supported versions. The card's runtime behavior is unchanged.

## 0.3.6 - 2026-11-06

### Changed

- Updated the CI and test toolchain to current compatible releases.
- Pinned transitive `minimatch` resolution to the patched 11.x line, removing
  development-tooling audit findings from the ESLint and TypeScript-ESLint
  dependency paths.
- Renamed the Marketplace and card-picker display name to `Unifi Drive / UNAS Card`.
- Added the Home Assistant Marketplace installation path and its automatic
  resource versioning documentation.
- Added a real-integration entity contract fixture to protect discovery and
  dynamic group compatibility.
- Hardened CI and release automation with Node 26, pinned GitHub Actions,
  dependency auditing and Dependabot security updates.
- Added checks against original HA 2026.11 frontend components and byte-exact
  release archive validation, following the DHE Connect Card test approach.
- Corrected default-catalog installation instructions and limited supported
  Node versions to the maintained 22, 24 and 26 lines.
- Added a Node 22/24/26 CI matrix and scheduled JavaScript/TypeScript CodeQL analysis.
- Validated the minimum HA 2026.4.0 frontend alongside 2026.11.0 and declared
  that minimum in Marketplace metadata.
- Added locked-package deprecation, source-map integrity and release-tag checks.
- Aligned quarterly grouped Dependabot maintenance with the integration repos,
  retaining separate immediate security updates and reviewed npm major changes.
- Isolated release publication from read-only builds and added workflow policy
  tests, bounded jobs and a stable protected Node-matrix result check.
- Share discovery state projections across cards and ignore state-map ordering
  changes to avoid redundant discovery work.
- Updated the locked transitive `undici` dependency to its current patched 8.x
  version before release.
- Make editor help available through keyboard focus and touch, with visible
  tooltips that fit mobile and desktop viewports.

### Fixed

- Cancel pending tap and hold gestures when card configuration changes so an
  interaction started under the old configuration cannot run a new action.
- Preserve explicitly empty section selections, invalidate discovery on dynamic
  group attribute changes, and preserve new service locks after reconnects.
- Refresh cached section values and names when Home Assistant replaces its
  formatting helpers without a state change.
- Never substitute an auto-discovered entity for a missing or wrong-domain
  explicit override, including system action buttons.
- Prefer registry translation keys over misleading entity ID suffixes so pool
  readings and renamed actions cannot be mistaken for aggregate values or other
  controls.
- Keep switch labels clickable and help controls independent of their switches.
- Close hover-only help when the pointer leaves while keeping keyboard-focused
  help open.
- Label tap, hold and double-tap settings as card actions, not backups.

## 0.3.5 - 2026-10-13

### Fixed

- Recognize the current UniFi Drive `restart` and `backup_task` translation
  keys when discovering system and backup actions.
- Prefer integration translation keys for dynamic entities, preventing partial
  alias collisions between pool, drive and snapshot entity definitions.

### Changed

- Added a full current-integration entity contract test for aggregate, pool,
  drive, snapshot, backup and update entities.

## 0.3.4 - 2026-08-22

### Changed

- Updated the visual editor for current Home Assistant input components and
  improved its compatibility with current frontend releases.
- Added focused card-picker suggestions for UniFi Drive entities and a direct
  documentation link from the picker.
- Refined metric and entity-row typography for a clearer, more native
  Home Assistant appearance.
- Added Sections View grid sizing and refreshed development dependencies for
  current Home Assistant and Node tooling compatibility.

## 0.3.3 - 2026-05-29

### Fixed

- Improved overview metric text stability by explicitly separating metric label
  and value rendering classes, avoiding cramped/overlap behavior in narrow
  card widths.
- Aligned regular entity-row label typography with Home Assistant body text
  tokens so labels match native HA styling while keeping value readability.
- Refined non-overview value sizing for better scanability without changing row
  control behavior.

## 0.3.2 - 2026-05-29

### Fixed

- Corrected dangerous-action editor behavior so enabling one dangerous entity
  while `show_dangerous_actions` is off keeps the other dangerous entities
  hidden instead of enabling them implicitly.
- Updated editor tests to cover the dangerous-entity single-selection flow and
  prevent regressions for this state transition.

## 0.3.1 - 2026-05-29

### Changed

- Fixed editor visibility behavior for dangerous entities so shutdown/restart
  toggles and `show_dangerous_actions` stay synchronized in GUI mode.
- Added editor coverage to assert dangerous-action visibility and toggle flow
  behavior.
- Hardened Home Assistant deploy smoke for GVFS/CIFS targets by falling back
  from `copyFile` to buffered write when the target filesystem rejects
  copyfile operations.

## 0.3.0 - 2026-05-25

### Changed

- Aligned editor behavior and structure with the current `ha-dhe-connect-card`
  baseline, including section/entity management flow and interaction parity.
- Refactored section and overview editor internals to reduce duplication and
  keep rendering logic modular and easier to maintain.
- Hardened runtime/editor hot paths with targeted caching for hidden entities,
  entity overrides and discovery-config signatures.
- Improved shared editor event handling to robustly parse `value`, `device_id`
  and `deviceId` payload variants.
- Expanded tests for shared editor helpers and parity-sensitive editor/render
  behavior.
- Revalidated release readiness with full CI checks, browser smoke and Home
  Assistant install/uninstall plus live entity audit checks.

## 0.2.3 - 2026-05-23

### Changed

- Fixed section render-cache invalidation for busy action states so row/button
  busy and disabled indicators stay in sync during service calls.
- Kept entities without registry `device_id` discoverable when a card `device_id`
  is configured, filtering only explicit device mismatches.
- Extended section cache signatures with locale and formatter dependencies so
  language/format updates re-render immediately.
- Improved user-facing documentation with clearer setup, configuration recipes
  and troubleshooting checklists.
- Completed CI, compatibility, anonymization, security audit, browser smoke and
  HA install/uninstall smoke validation before release publication.

## 0.2.2 - 2026-05-19

### Changed

- Removed redundant internal exports to reduce surface area for HACS packaging.
- Refactored internal discovery/render helpers to avoid duplicate code paths.
- Kept compact and responsive card behavior aligned with DHE-connect parity while
  preserving dashboard resize-driven layout updates.
- Updated release readiness and compliance checks as part of the final HACS
  release prep.

## 0.2.1 - 2026-05-18

### Changed

- Removed obsolete `max_sensor_rows` setting and stopped truncating list/button rows.
- Made the device picker in the editor the required discovery selector for multi-device setups.
- Swapped at-risk drive icon assignments to non-empty Material Design Icons to avoid blank icon rendering.
- Kept release metadata and discovery behavior in sync with the next patch release.

## 0.2.0 - 2026-05-18

### Changed

- Deepened editor modularization by extracting shared parsing helpers and common
  action/render helpers, keeping behavior aligned to DHE-style editor patterns.
- Refined entity and action editing paths to use shared selector parsing and safer
  event handling.
- Reworked overview and section order controls into reusable UI handlers while
  preserving drag/drop and move behavior.
- Consolidated editor unit tests with shared helpers and clearer setup helpers.
- Improved release validation resilience by making release checks version-aware.
- Refined editor test stability for action/configuration workflows and drop targets.

## 0.1.0 - 2026-05-17

### Added

- Initial UniFi Drive / UNAS Lovelace card.
- Automatic entity discovery for aggregate storage, system and update entities.
- Dynamic grouping for pools, drives, snapshot targets and backup task buttons.
- Native controls for switches, buttons, numbers, selects, time entities and updates.
- Safe dangerous-action handling for restart and shutdown.
- Width-aware responsive layout that reorders blocks for narrow and wide dashboard cards.
- Visual editor for sections, actions, entity overrides and hidden entities.
- Local validation with TypeScript, ESLint, Vitest, Vite, HACS compatibility,
  license checks and Chromium render smoke.
- Live Home Assistant smoke with install/uninstall support.
- Release notes, license notices, trademark hygiene and release metadata checks.

### Notes

- Built with Codex.
