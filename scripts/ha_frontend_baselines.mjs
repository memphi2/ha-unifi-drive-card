import assert from "node:assert/strict";
import { URL } from "node:url";

/* global AbortSignal */

const coreProjectUrl = "https://pypi.org/pypi/homeassistant/json";

async function getJson(url, fetchImpl) {
  const response = await fetchImpl(url, { signal: AbortSignal.timeout(30000) });
  assert(response.ok, `Metadata download failed: ${url} (${response.status})`);
  return response.json();
}

export async function resolveCurrentFrontend(fetchImpl = fetch) {
  const project = await getJson(coreProjectUrl, fetchImpl);
  const homeassistant = project.info?.version;
  assert.match(homeassistant, /^\d{4}\.\d{1,2}\.\d+$/, "Latest HA release must be stable");

  const manifest = await getJson(
    `https://raw.githubusercontent.com/home-assistant/core/${homeassistant}/homeassistant/components/frontend/manifest.json`,
    fetchImpl,
  );
  const requirement = manifest.requirements?.find((value) =>
    /^home-assistant-frontend==\d+\.\d+$/.test(value),
  );
  assert(requirement, `HA ${homeassistant} has no pinned frontend requirement`);
  const version = requirement.split("==")[1];

  const frontend = await getJson(
    `https://pypi.org/pypi/home-assistant-frontend/${version}/json`,
    fetchImpl,
  );
  const wheel = frontend.urls?.find((file) =>
    file.packagetype === "bdist_wheel" &&
    file.filename === `home_assistant_frontend-${version}-py3-none-any.whl`,
  );
  assert(wheel, `HA frontend ${version} has no universal wheel`);
  assert.match(wheel.digests?.sha256, /^[a-f0-9]{64}$/, "Frontend wheel lacks SHA-256");
  const url = new URL(wheel.url);
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname, "files.pythonhosted.org");

  return { homeassistant, version, url: url.href, sha256: wheel.digests.sha256 };
}
