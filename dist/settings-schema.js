/**
 * @sigrun/provider-pareto's declared settings (settings rework, Task 11): the
 * whole scoped surface — one key, `baseUrl` — as one JSON Schema, declared
 * through `host.settings.declare`. Core draws the settings page's form from
 * it, applies the defaults and repairs a malformed stored value back to its
 * default.
 *
 * THE POSTURE CHANGE. The deleted `resolveParetoBaseUrl` THREW on a malformed
 * `baseUrl`, quarantining the whole plugin on a typo. Core's checked read now
 * repairs the value to its default (one logged boot-time warning), so
 * the plugin boots on {@link PARETO_BASE_URL} instead. The form refuses a
 * malformed value at save (`format: "uri"`), so only a hand-edited file can
 * reach the repair path.
 *
 * The key is `restart` (`x-sigrun-apply`): the factory reads it ONCE and bakes
 * it into the base URL every published model is stamped with, so an edited
 * value lands at the next boot — the contract this package already documents.
 */
import { obj, opt, str } from "@earendil-works/pi-schema";
export const PARETO_BASE_URL = "https://api.paretoinference.com/v1";
const pSettingsSource = obj({
    baseUrl: opt(str({
        title: "Base URL",
        description: "The [OI]-compatible `/v1` base URL the catalog is fetched from (`<base>/models`) — a deployment-specific endpoint or a proxy in front of one. Pareto's documented endpoint is the default.",
        // The deleted resolver trimmed the value before its non-empty
        // test; JSON Schema cannot trim, so `\S` is that same "not blank"
        // test — and `format: "uri"` adds the check the resolver never
        // made, so a padded or scheme-less value is malformed (repaired to
        // the default) instead of silently trimmed or
        // passed to the client.
        minLength: 1,
        pattern: "\\S",
        format: "uri",
        // The deleted resolver's "absent → the constant", made
        // declarative: core materialises it on every checked read, so the
        // page shows the endpoint and a repaired value lands back on it.
        default: PARETO_BASE_URL,
        "x-sigrun-apply": "restart",
    })),
}, { open: true });
/**
 * The exported schema. The annotation is for DECLARATION EMIT: pi-schema brands
 * a schema with a private `STATIC` symbol that `tsc --declaration` cannot name
 * on an exported const (TS4023). The settings TYPE derives from the unexported
 * `pSettingsSource`, so `Static<>` still describes the settings object.
 */
export const PARETO_SETTINGS_SCHEMA = pSettingsSource;
