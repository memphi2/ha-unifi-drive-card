import { describe, expect, it, vi } from "vitest";
import { resolveCurrentFrontend } from "../scripts/ha_frontend_baselines.mjs";

const sha256 = "a".repeat(64);
const wheelUrl = "https://files.pythonhosted.org/packages/frontend.whl";

function metadataFetch(coreVersion = "2026.12.0", wheelLocation = wheelUrl) {
  const fetcher = vi.fn(async (url) => {
    let body;
    if (url === "https://pypi.org/pypi/homeassistant/json") {
      body = { info: { version: coreVersion }, releases: { "2026.12.0b7": [] } };
    } else if (url.includes("/frontend/manifest.json")) {
      body = { requirements: ["home-assistant-frontend==20261125.4"] };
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
    await expect(resolveCurrentFrontend(fetcher)).resolves.toEqual({
      homeassistant: "2026.12.0", version: "20261125.4", url: wheelUrl, sha256,
    });
    expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
      "https://pypi.org/pypi/homeassistant/json",
      "https://raw.githubusercontent.com/home-assistant/core/2026.12.0/homeassistant/components/frontend/manifest.json",
      "https://pypi.org/pypi/home-assistant-frontend/20261125.4/json",
    ]);
  });

  it("rejects prerelease Core versions", async () => {
    await expect(resolveCurrentFrontend(metadataFetch("2026.12.0b7")))
      .rejects.toThrow("Latest HA release must be stable");
  });

  it("rejects wheels outside the trusted PyPI file host", async () => {
    await expect(resolveCurrentFrontend(metadataFetch("2026.12.0", "https://example.com/frontend.whl")))
      .rejects.toThrow();
  });
});
