import { Buffer } from "node:buffer";
import { createHash } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { resolveCurrentFrontend } from "../scripts/ha_frontend_baselines.mjs";

const sha256 = "a".repeat(64);
const wheelUrl = "https://files.pythonhosted.org/packages/frontend.whl";
const sourceUrl = "https://files.pythonhosted.org/packages/homeassistant.tar.gz";
const archive = Buffer.from("core source fixture");
const sourceSha256 = createHash("sha256").update(archive).digest("hex");
const extractManifest = vi.fn(async () => ({
  requirements: ["home-assistant-frontend==20261125.4"],
}));

function metadataFetch(coreVersion = "2026.12.0", wheelLocation = wheelUrl,
  sourceDigest = sourceSha256) {
  const fetcher = vi.fn(async (url) => {
    let body;
    if (url === "https://pypi.org/pypi/homeassistant/json") {
      body = { info: { version: coreVersion }, releases: { "2026.12.0b7": [] },
        urls: [{ packagetype: "sdist", filename: `homeassistant-${coreVersion}.tar.gz`,
          url: sourceUrl, digests: { sha256: sourceDigest } }] };
    } else if (url === sourceUrl) {
      return { ok: true, arrayBuffer: async () => archive };
    } else {
      body = { urls: [{ packagetype: "bdist_wheel", filename: "home_assistant_frontend-20261125.4-py3-none-any.whl", url: wheelLocation, digests: { sha256 } }] };
    }
    return { ok: true, json: async () => body };
  });
  return fetcher;
}

describe("current HA frontend baseline", () => {
  it("resolves the latest stable Core release to its pinned, verified frontend wheel", async () => {
    const fetcher = metadataFetch();
    await expect(resolveCurrentFrontend(fetcher, extractManifest)).resolves.toEqual({
      homeassistant: "2026.12.0", version: "20261125.4", url: wheelUrl, sha256,
    });
    expect(extractManifest).toHaveBeenCalledWith(archive, "2026.12.0");
    expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
      "https://pypi.org/pypi/homeassistant/json",
      sourceUrl,
      "https://pypi.org/pypi/home-assistant-frontend/20261125.4/json",
    ]);
  });

  it("rejects prerelease Core versions", async () => {
    await expect(resolveCurrentFrontend(metadataFetch("2026.12.0b7")))
      .rejects.toThrow("Latest HA release must be stable");
  });

  it("rejects wheels outside the trusted PyPI file host", async () => {
    await expect(resolveCurrentFrontend(metadataFetch("2026.12.0", "https://example.com/frontend.whl"), extractManifest))
      .rejects.toThrow();
  });

  it("rejects a Core archive with a mismatched SHA-256", async () => {
    await expect(resolveCurrentFrontend(metadataFetch("2026.12.0", wheelUrl, sha256), extractManifest))
      .rejects.toThrow("Core source SHA-256 mismatch");
  });
});
