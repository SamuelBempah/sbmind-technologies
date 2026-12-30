// Tells IndexNow search engines (Bing and others) about new or updated pages, once they are live.
import { ARTICLES, NEWS_URL, SITE, articleUrl } from '../src/data/articles.js';

const KEY = 'd653ddfeb54ea9f6e62f551495f2e30c';
const latest = ARTICLES.map((a) => a.modified).sort().at(-1);
const changed = ARTICLES.filter((a) => a.modified === latest);

async function waitUntilLive(url, marker) {
  for (let i = 0; i < 40; i++) {
    const res = await fetch(url, { cache: 'no-store' }).catch(() => null);
    if (res?.ok && (await res.text()).includes(marker)) return;
    await new Promise((r) => setTimeout(r, 15000));
  }
  throw new Error('Not live after 10 minutes: ' + url);
}

await waitUntilLive(`${SITE}/${KEY}.txt`, KEY);
for (const a of changed) await waitUntilLive(articleUrl(a), `article:modified_time" content="${a.modified}`);

const urlList = [...changed.map(articleUrl), NEWS_URL, `${SITE}/troski-simulator`];
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
if (!res.ok) throw new Error(`IndexNow replied ${res.status}`);
console.log('Submitted', urlList);
