// The admin panel's only door. The password is the ADMIN_PASSWORD environment variable set in Vercel; it is never in this code.
import crypto from 'node:crypto';
import { read, write, clean, savePicture, dropPicture } from './_troski-release.js';

const hash = (v) => crypto.createHash('sha256').update(String(v)).digest();

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const secret = process.env.ADMIN_PASSWORD || '';
  if (secret.length < 8) return res.status(500).json({ error: 'Set ADMIN_PASSWORD (8 characters or more) in Vercel, then redeploy.' });

  const body = req.body || {};
  if (!crypto.timingSafeEqual(hash(body.password || ''), hash(secret))) {
    await new Promise((r) => setTimeout(r, 1200)); // slows down guessing
    return res.status(401).json({ error: 'Wrong password' });
  }

  if (body.action !== 'save') return res.status(200).json({ release: await read() });

  const { release, error } = clean(body.release);
  if (error) return res.status(400).json({ error });
  try {
    const before = (await read()).image;
    if (body.picture) {
      release.image = await savePicture(body.picture);
      if (!release.image) return res.status(400).json({ error: 'That picture could not be used. Try another one.' });
    }
    await write(release);
    if (before && before !== release.image) await dropPicture(before);
  } catch (e) {
    console.error('release write:', e.message);
    return res.status(500).json({ error: 'Could not save. Is a public Blob store connected to this Vercel project?' });
  }
  return res.status(200).json({ release });
}
