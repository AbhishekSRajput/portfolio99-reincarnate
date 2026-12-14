// Tell IndexNow search engines (Bing, Yandex and others) about every URL in each
// host's live sitemap. Run after a production deploy, never during the build:
// the URLs must already serve the new content. The key is public by design;
// its file, public/<key>.txt, is served at the root of every host.
// Usage: node scripts/indexnow.mjs [--dry-run]
import { readdir } from "node:fs/promises";

const hosts = ["www.codecube99.com", "pixelghost.codecube99.com", "youscroll.codecube99.com"];
const dryRun = process.argv.includes("--dry-run");

const keyFile = (await readdir("public")).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error("No IndexNow key file (public/<32 hex>.txt) found");
const key = keyFile.slice(0, -4);

let failed = false;
for (const host of hosts) {
  const keyLocation = `https://${host}/${keyFile}`;
  const served = await fetch(keyLocation).then((response) => (response.ok ? response.text() : ""));
  if (served.trim() !== key) {
    console.error(`${host}: key file is not live at ${keyLocation}; skipped`);
    failed = true;
    continue;
  }
  const sitemap = await fetch(`https://${host}/sitemap.xml`).then((response) => response.text());
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => url.trim())
    .filter((url) => new URL(url).host === host);
  if (urlList.length === 0) {
    console.error(`${host}: sitemap lists no URLs; skipped`);
    failed = true;
    continue;
  }
  if (dryRun) {
    console.log(`${host}: would submit ${urlList.length} URLs`);
    continue;
  }
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });
  // 200 and 202 both mean accepted; anything else is reported, not retried.
  console.log(`${host}: ${urlList.length} URLs, HTTP ${response.status}`);
  if (response.status !== 200 && response.status !== 202) failed = true;
}
if (failed) process.exitCode = 1;
