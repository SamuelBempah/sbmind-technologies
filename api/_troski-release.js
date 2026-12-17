// The game's "latest version" record. Kept in Vercel Blob so the admin panel can change it without a redeploy.
import { put, head, del } from '@vercel/blob';

const NAME = 'troski/release.json';
const DEFAULT = {
  version: '2.9',
  title: 'New mods, paints, 50 achievements and better lights',
  url: 'https://play.google.com/store/apps/details?id=com.SBMindTechnologies.TroskiSimulator',
  notes: ['Mods now fit every troski, with new add-ons and benefits', 'Paint shop: body, roof, stripes, tyres and rims', '50 Google Play achievements that also pay cash and XP', 'New badge missions with prize paints', 'Traffic headlights, tail lights and blinkers fixed'],
  image: '',
};

export async function read() {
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

export async function write(release) {
  await put(NAME, JSON.stringify(release), {
    access: 'public', addRandomSuffix: false, allowOverwrite: true,
    contentType: 'application/json', cacheControlMaxAge: 60,
  });
}

// The optional picture on the game's update popup. Only JPEGs we stored ourselves are ever handed to the game.
const PICTURE = /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/troski\/update-\d+\.jpg$/;

export async function savePicture(dataUrl) {
  const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/]+={0,2})$/.exec(String(dataUrl));
  const bytes = m && Buffer.from(m[1], 'base64');
  if (!bytes || bytes.length > 1500000 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  const blob = await put('troski/update-' + Date.now() + '.jpg', bytes, { access: 'public', addRandomSuffix: false, contentType: 'image/jpeg' });
  return blob.url;
}

export async function dropPicture(url) {
  if (PICTURE.test(String(url || ''))) await del(url).catch((e) => console.warn('old picture:', e.message));
}

// Returns { release } or { error }. Only these five fields are ever stored.
export function clean(input) {
  const s = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
  const version = s(input && input.version, 20);
  const url = s(input && input.url, 300);
  if (!/^\d{1,4}(\.\d{1,4}){1,3}$/.test(version)) return { error: 'Version must look like 2.4 or 2.4.1' };
  if (url && !/^(https:\/\/|market:\/\/)\S+$/.test(url)) return { error: 'The download link must start with https:// or market://' };
  const notes = (Array.isArray(input.notes) ? input.notes : []).map((n) => s(n, 90)).filter(Boolean).slice(0, 5);
  const image = PICTURE.test(s(input.image, 300)) ? s(input.image, 300) : '';
  return { release: { version, title: s(input.title, 60), url, notes, image } };
}

