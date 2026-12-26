# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.2] - 2026-12-26

### Changed

- Every schema is built with pi-schema instead of TypeBox. pi-durable 1.5.0 dropped TypeBox for its own library, and 1.12.0's tool and published-hook contracts are typed through `JsonSchema` and validated with pi-schema's `compile`, so the host no longer carries a compatible TypeBox copy. No behaviour change: objects stay open, and the emitted JSON Schema keeps the same shape apart from pi-schema's own rendering of a literal union (`{ enum }` where TypeBox wrote an `anyOf` of consts). `typebox` is no longer a dependency.

## [0.3.1] - 2026-12-26

### Changed

- pi-durable 1.12.0, pi-ai 1.12.0 and chord 1.12.0, with the declared peers moved to `~1.12.0` and the dev pins to `1.12.0` — the shape a 1.12.0 host requires, since its loader quarantines an extension whose declared peer excludes the running host and treats pi-durable as an EXACT host module.
- The dev toolchain moves with the family: TypeScript 7.1.2 and vitest 5.1.2.

## [0.3.0] - 2026-11-24

### Changed

- pi-durable 1.6.0 (and the chord 1.6.0 it pulls in). chord moved `Context`,
  `Draft`, `JsonValue` and `copyJson` off its root into
  `@earendil-works/chord/context`, `/delta` and `/json`, so imports point
  there; a tool's `execute()` may now return a `ToolPark` instead of a
  result, so callers that annotate or read a result handle the union.
  The declared `@earendil-works/*` peers are raised to `~1.6.0`, which is
  what makes this release installable under a 1.6.0 host.

## [0.2.1] - 2026-11-12

### Added
- The factory result declares the display title `Pareto` (the extensions
  list and settings page show it).
- The @sigrun/shared peer gains the 0.16.0 line (companion to core 0.16.0).

## [Unreleased]

### Added
- The factory result declares the display title `Pareto` (core 0.15.0's
  `SigrunExtensionResult.title`). The slug stays `provider-pareto`.

### Changed

- Peer floor `@sigrun/sigrun >=0.15.0` (the display title).

## [0.2.0] - 2026-11-10

### Added
- `src/settings-schema.ts`: the plugin's scoped settings are DECLARED as JSON
  Schema through `host.settings.declare`, so core generates the settings page's
  form, applies the defaults and repairs a malformed stored value.
  `ParetoProviderSettings` is the schema's `Static`.

### Changed

- `baseUrl` now overrides the endpoint through the declared settings handle;
  the hand-written `resolveParetoBaseUrl` parser and its `stores.settings.get()`
  read are gone. The key is `restart` (the URL is baked into every published
  model at construction), exactly as before.
- POSTURE CHANGE: a malformed `baseUrl` no longer quarantines the plugin. The
  deleted parser THREW (the whole provider failed to load on a typo); core now
  repairs the value away — one boot-time warning — and the
  plugin boots on `https://api.paretoinference.com/v1`. The form refuses a
  malformed value at save (`format: "uri"`), so only a hand-edited file reaches
  the repair path.
- `baseUrl` is strict about scheme and whitespace: a value that is not a URI
  (including one with surrounding whitespace) is malformed. The deleted parser
  trimmed and accepted any non-empty string.
- peer `@sigrun/sigrun >=0.13.0` (the release carrying `host.settings.declare`),
  dev-pinned to the REGISTRY release `0.13.0` because this repo's CI runs
  without a core checkout; `typebox` `1.3.27` is now a peer as well as the dev
  pin. `scripts/check-manifest.mjs` pins both.

## [0.1.4] - 2026-11-08
- CI: grant actions: read to the release workflow (the release-test skip lookup). No code change.

## [0.1.3] - 2026-11-07

## [Unreleased]

### Changed

- peer pi-durable/pi-ai/chord ~1.5.0 (requires sigrun 0.11.0).

## [0.1.1] - 2026-10-27
### Changed

- Re-released through CI trusted publishing; this version carries SLSA
  provenance. No functional change from 0.1.0.

## [Unreleased]
### Changed

- Forward-compatible with pi-durable 1.4.0 (widened peer range). No behaviour change.

## [0.1.0] - 2026-10-18
### Changed

- Renamed to `@sigrun/provider-pareto` for the 0.1.0 release (GitHub
  repo `sigrun-ai/sigrun-provider-pareto`): published package metadata
  (`publishConfig` access/provenance), host modules
  (`@earendil-works/pi-ai`, `@earendil-works/pi-durable`) moved to
  `peerDependencies` mirrored in `devDependencies` at exact `1.3.0`,
  CHANGELOG.md joined the files whitelist, and a manifest hygiene check
  wired into `npm test`.
### Added
- Sigrun provider plugin: Pareto paygo
  (`https://api.paretoinference.com/v1`, live-verified 2026-10-18) as
  one dynamic OpenAI-compatible provider (`provider: "pareto"` stamped
  on every catalog entry so persisted catalogs survive cold-boot
  restore).
- Provider-only contributor factory: `{ name: "provider-pareto",
  providers: [{ provider, readiness }], health }` — no pi-durable
  extension surface.
- Deployment-configurable base URL: the async factory reads `baseUrl`
  from the plugin's scoped settings with the constant as fallback; a
  malformed override fails the factory loudly instead of silently
  falling back.
- Credential resolution through sigrun's auth.json bridge with
  `PARETO_API_KEY` as the ambient fallback (bridge credential always
  wins).
- Three-state readiness tracker (`not_configured` / `degraded` /
  `ready`) seeded from credential resolution and updated per refresh
  outcome; `console.warn` on state transitions only. `health()` maps
  `not_configured` to `"ok"` and configured-and-failing to
  `"degraded"`.
- `fetchModels` throws on unconfigured and on failure — never returns
  `[]` (an empty array would publish and wipe the persisted catalog).
