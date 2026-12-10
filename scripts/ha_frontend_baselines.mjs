import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { URL } from "node:url";
import { promisify } from "node:util";

/* global AbortSignal */

const coreProjectUrl = "https://pypi.org/pypi/homeassistant/json";
const exec = promisify(execFile);

async function getJson(url, fetchImpl) {
  const response = await fetchImpl(url, { signal: AbortSignal.timeout(30000) });
  assert(response.ok, `Metadata download failed: ${url} (${response.status})`);
  return response.json();
}

function verifiedArtifact(file) {
  assert.match(file.digests?.sha256, /^[a-f0-9]{64}$/, "PyPI artifact lacks SHA-256");
  const url = new URL(file.url);
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname, "files.pythonhosted.org");
  return url.href;
}

export async function readCoreManifest(archive, homeassistant) {
  const temporary = await mkdtemp(path.join(os.tmpdir(), "ha-core-"));
  try {
    const file = path.join(temporary, "core.tar.gz");
    await writeFile(file, archive);
    const { stdout } = await exec("tar", [
      "-xOzf", file,
      `homeassistant-${homeassistant}/homeassistant/components/frontend/manifest.json`,
    ]);
    return JSON.parse(stdout);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

export async function resolveCurrentFrontend(fetchImpl = fetch, extractManifest = readCoreManifest) {
  const project = await getJson(coreProjectUrl, fetchImpl);
  const homeassistant = project.info?.version;
  assert.match(homeassistant, /^\d{4}\.\d{1,2}\.\d+$/, "Latest HA release must be stable");

  const source = project.urls?.find((file) =>
    file.packagetype === "sdist" &&
    file.filename === `homeassistant-${homeassistant}.tar.gz`,
  );
  assert(source, `HA ${homeassistant} has no source archive`);
  const sourceUrl = verifiedArtifact(source);
  const response = await fetchImpl(sourceUrl, { signal: AbortSignal.timeout(120000) });
  assert(response.ok, `Core source download failed: ${response.status}`);
  const archive = Buffer.from(await response.arrayBuffer());
  assert.equal(createHash("sha256").update(archive).digest("hex"), source.digests.sha256,
    "Core source SHA-256 mismatch");
  const manifest = await extractManifest(archive, homeassistant);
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
  const url = verifiedArtifact(wheel);

  return { homeassistant, version, url, sha256: wheel.digests.sha256 };
}
