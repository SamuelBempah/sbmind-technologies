// Runs after `vite build`. The site is a single-page app, so every URL would otherwise answer with the same empty page.
// This writes a real HTML file for /troski-simulator with its own title, description, canonical link, structured data and
// readable text, so search engines see the page without having to run JavaScript. React replaces the text when it loads.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import shots from '../src/data/troskiShots.js';
import {
  A, DESCRIPTION, FAQ, KEYWORDS, OG_ALT, OG_IMAGE, PAGE_PATH, PAGE_URL, TITLE, jsonLd,
} from '../src/seo/troski.js';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
let html = readFileSync(join(dist, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// drop the home page's own tags, then add this page's (data-rh lets react-helmet-async take them over without duplicates)
html = html
  .replace(/<link rel="canonical"[^>]*>\s*/g, '')
  .replace(/<meta (?:property="og:[^"]*"|name="twitter:[^"]*"|name="keywords"|name="robots")[^>]*>\s*/g, '');
const head = [
  `<title data-rh="true">${esc(TITLE)}</title>`,
  `<meta data-rh="true" name="description" content="${esc(DESCRIPTION)}">`,
  `<meta data-rh="true" name="keywords" content="${esc(KEYWORDS)}">`,
  `<meta data-rh="true" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`,
  `<link data-rh="true" rel="canonical" href="${PAGE_URL}">`,
  `<meta data-rh="true" property="og:type" content="website">`,
  `<meta data-rh="true" property="og:site_name" content="Troski Simulator">`,
  `<meta data-rh="true" property="og:title" content="${esc(TITLE)}">`,
  `<meta data-rh="true" property="og:description" content="${esc(DESCRIPTION)}">`,
  `<meta data-rh="true" property="og:url" content="${PAGE_URL}">`,
  `<meta data-rh="true" property="og:locale" content="en_GH">`,
  `<meta data-rh="true" property="og:image" content="${OG_IMAGE}">`,
  `<meta data-rh="true" property="og:image:width" content="1200">`,
  `<meta data-rh="true" property="og:image:height" content="630">`,
  `<meta data-rh="true" property="og:image:alt" content="${esc(OG_ALT)}">`,
  `<meta data-rh="true" name="twitter:card" content="summary_large_image">`,
  `<meta data-rh="true" name="twitter:title" content="${esc(TITLE)}">`,
  `<meta data-rh="true" name="twitter:description" content="${esc(DESCRIPTION)}">`,
  `<meta data-rh="true" name="twitter:image" content="${OG_IMAGE}">`,
  `<script data-rh="true" type="application/ld+json">${JSON.stringify(jsonLd()).replace(/</g, '\\u003c')}</script>`,
].join('\n    ');
html = html.replace('</head>', `    ${head}\n  </head>`);

const body = `<div id="root"><main style="max-width:860px;margin:0 auto;padding:96px 20px;font-family:system-ui,sans-serif;color:#222">
<h1>Troski Simulator: tro tro driving game set in Gold Coast City, Ghana</h1>
<p>${esc(DESCRIPTION)}</p>
<p><a href="${PAGE_PATH}#trailer">Watch the trailer</a> · <a href="${PAGE_PATH}#wallpapers">Get 4K wallpapers</a> · <a href="${PAGE_PATH}/privacy-policy">Privacy policy</a> · <a href="/">SBMind Technologies</a></p>
<img src="${A}/media/troski-simulator-key-art-1024.webp" alt="${esc(OG_ALT)}" width="1024" height="500">
<h2>What is Troski Simulator?</h2>
<p>Troski Simulator is an open-world tro tro (troski) driving game for Android, made in Ghana by SBMind Interactive. You drive a Ghanaian minibus through Gold Coast City, pick up passengers, haul cargo, pay fines at police checkpoints, buy and upgrade vans and work your way up the career ladder.</p>
${FAQ.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join('\n')}
<h2>Troski Simulator screenshots and 4K wallpapers</h2>
<ul>${shots.map((s) => `<li><a href="${A}/downloads/troski-simulator-${s.id}-4k.jpg">${esc(s.title)}</a>: ${esc(s.blurb)}</li>`).join('')}</ul>
</main></div>`;
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: root element not found in dist/index.html');
html = html.replace('<div id="root"></div>', body);

const out = join(dist, PAGE_PATH.slice(1), 'index.html');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
console.log('prerendered', PAGE_PATH, '->', out);

// sitemap.xml (written here so the screenshot list never drifts from the page)
const today = new Date().toISOString().slice(0, 10);
const plain = ['/', '/about-company', '/support', '/request', '/privacy-policy', '/tax-laws-ghana', '/ag-manual/privacy-policy', '/veltoq/privacy-policy', '/troski-simulator/privacy-policy', '/deaddeck/privacy-policy', '/deaddeck/delete-account'];
const images = shots.map((s) => `    <image:image><image:loc>${A}/downloads/troski-simulator-${s.id}-4k.jpg</image:loc><image:title>${esc(s.title)} - Troski Simulator 4K wallpaper</image:title><image:caption>${esc(`${s.title}: ${s.blurb}`)}</image:caption></image:image>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url><loc>${PAGE_URL}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority>
    <image:image><image:loc>${A}/media/troski-simulator-key-art.jpg</image:loc><image:title>Troski Simulator key art</image:title><image:caption>Troski Simulator, a tro tro driving game set in Gold Coast City, Ghana</image:caption></image:image>
    <image:image><image:loc>${OG_IMAGE}</image:loc><image:title>Troski Simulator</image:title></image:image>
${images}
    <image:image><image:loc>${A}/media/troski-simulator-brochure.jpg</image:loc><image:title>Visit Gold Coast City brochure</image:title></image:image>
    <video:video><video:thumbnail_loc>${A}/media/trailer-poster.jpg</video:thumbnail_loc><video:title>Troski Simulator official trailer</video:title><video:description>Official Troski Simulator trailer: the tro tro driving game set in Gold Coast City, Ghana, coming to Android on 1 January 2027.</video:description><video:content_loc>https://www.sbmindtechnologies.com/videos/troski-simulator-trailer.mp4</video:content_loc><video:duration>40</video:duration></video:video>
  </url>
${plain.map((p) => `  <url><loc>https://www.sbmindtechnologies.com${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : '0.5'}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log('wrote sitemap.xml with', plain.length + 1, 'urls');
