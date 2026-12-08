/**
 * Tell Bing (and the other IndexNow search engines) that the site changed.
 * ChatGPT search relies on Bing, so this helps new pages show up sooner.
 *
 * Run it AFTER publishing:  npm run indexnow
 *
 * It reads the live sitemap and sends every page address to IndexNow.
 * The key below is public on purpose: it must also be served at
 * https://santiago-architecture.com/<key>.txt (file in public/).
 */
const SITE = "https://santiago-architecture.com";
const KEY = "a76c3215c2af996a3d9b06eb13154584";

const sitemap = await fetch(`${SITE}/sitemap.xml`).then((res) => {
  if (!res.ok) throw new Error(`Could not read the sitemap (${res.status}).`);
  return res.text();
});

const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
  m[1].replace(/&amp;/g, "&"),
);
if (urls.length === 0) throw new Error("The sitemap has no pages.");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: urls,
  }),
});

// 200 and 202 both mean the list was accepted.
if (res.ok) {
  console.log(`IndexNow: sent ${urls.length} pages (status ${res.status}).`);
} else {
  console.error(`IndexNow failed: ${res.status} ${await res.text()}`);
  process.exit(1);
}
