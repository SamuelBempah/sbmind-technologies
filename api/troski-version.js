// What the game reads (served as /troski-simulator/version.json, see vercel.json).
import { read } from './_troski-release.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json(await read());
}
