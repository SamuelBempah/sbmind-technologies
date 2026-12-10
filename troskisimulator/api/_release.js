// The game's "latest version" record. Kept in Vercel Blob so the admin panel can change it without a redeploy.
const { put, head } = require('@vercel/blob');

const NAME = 'troski/release.json';
const DEFAULT = {
  version: '2.4',
  title: 'The mate steps out',
  url: 'https://troskisimulator.sbmindtechnologies.com',
  notes: ['The mate now walks about while he calls', 'Update alerts right on the main menu', 'Rate the game from Settings'],
};

async function read() {
  try {
    const file = await head(NAME);
    const res = await fetch(file.url + '?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) throw new Error('blob ' + res.status);
    return await res.json();
  } catch (e) {
    if (e && e.name !== 'BlobNotFoundError') console.warn('release read:', e.message);
    return DEFAULT;
  }
}

async function write(release) {
  await put(NAME, JSON.stringify(release), {
    access: 'public', addRandomSuffix: false, allowOverwrite: true,
    contentType: 'application/json', cacheControlMaxAge: 60,
  });
}

// Returns { release } or { error }. Only these four fields are ever stored.
function clean(input) {
  const s = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
  const version = s(input && input.version, 20);
  const url = s(input && input.url, 300);
  if (!/^\d{1,4}(\.\d{1,4}){1,3}$/.test(version)) return { error: 'Version must look like 2.4 or 2.4.1' };
  if (url && !/^(https:\/\/|market:\/\/)\S+$/.test(url)) return { error: 'The download link must start with https:// or market://' };
  const notes = (Array.isArray(input.notes) ? input.notes : []).map((n) => s(n, 90)).filter(Boolean).slice(0, 5);
  return { release: { version, title: s(input.title, 60), url, notes } };
}

module.exports = { read, write, clean };
