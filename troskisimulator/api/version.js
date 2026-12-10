// What the game reads (served as /version.json, see vercel.json).
const { read } = require('./_release');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json(await read());
};
