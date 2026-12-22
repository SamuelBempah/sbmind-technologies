// Runs after `vite build`. The site is a single-page app, so every URL would otherwise answer with the same empty page.
// This writes a real HTML file for /troski-simulator with its own title, description, canonical link, structured data and
// readable text, so search engines see the page without having to run JavaScript. React replaces the text when it loads.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import shots from '../src/data/troskiShots.js';
import { ARTICLES, NEWS_DESCRIPTION, NEWS_PATH, NEWS_TITLE, NEWS_URL, SITE as SITE_URL, articleJsonLd, articlePath, articleUrl, fmtDate, newsJsonLd } from '../src/data/articles.js';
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
<p><a href="${PAGE_PATH}#trailer">Watch the trailer</a> · <a href="${PAGE_PATH}#gameplay">See real gameplay</a> · <a href="${PAGE_PATH}#wallpapers">Get 4K wallpapers</a> · <a href="${PAGE_PATH}/privacy-policy">Privacy policy</a> · <a href="/">SBMind Technologies</a></p>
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

// ---- news section: /news and one page per article (real HTML for search engines, React takes over in the browser)
const baseHtml = readFileSync(join(dist, 'index.html'), 'utf8');
function writeStatic(path, title, description, ogType, ogImage, extraMeta, ld, bodyHtml) {
  let h = baseHtml.replace(/<link rel="canonical"[^>]*>\s*/g, '').replace(/<meta (?:property="og:[^"]*"|name="twitter:[^"]*"|name="keywords"|name="robots")[^>]*>\s*/g, '');
  const tags = [
    `<title data-rh="true">${esc(title)}</title>`,
    `<meta data-rh="true" name="description" content="${esc(description)}">`,
    `<meta data-rh="true" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`,
    `<link data-rh="true" rel="canonical" href="${SITE_URL + path}">`,
    `<link data-rh="true" rel="alternate" type="application/rss+xml" title="SBMind Technologies news" href="${SITE_URL}/rss.xml">`,
    `<meta data-rh="true" property="og:type" content="${ogType}">`,
    `<meta data-rh="true" property="og:site_name" content="SBMind Technologies">`,
    `<meta data-rh="true" property="og:title" content="${esc(title)}">`,
    `<meta data-rh="true" property="og:description" content="${esc(description)}">`,
    `<meta data-rh="true" property="og:url" content="${SITE_URL + path}">`,
    `<meta data-rh="true" property="og:image" content="${SITE_URL + ogImage}">`,
    `<meta data-rh="true" property="og:image:width" content="1200">`,
    `<meta data-rh="true" property="og:image:height" content="630">`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image">`,
    `<meta data-rh="true" name="twitter:title" content="${esc(title)}">`,
    `<meta data-rh="true" name="twitter:description" content="${esc(description)}">`,
    `<meta data-rh="true" name="twitter:image" content="${SITE_URL + ogImage}">`,
    ...extraMeta,
    `<script data-rh="true" type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
  h = h.replace('</head>', `    ${tags}\n  </head>`).replace('<div id="root"></div>', `<div id="root"><main style="max-width:760px;margin:0 auto;padding:96px 20px;font-family:system-ui,sans-serif;color:#222">${bodyHtml}</main></div>`);
  const o = join(dist, path.slice(1), 'index.html'); mkdirSync(dirname(o), { recursive: true }); writeFileSync(o, h); console.log('prerendered', path);
}
const blockHtml = (b) => b.t === 'h2' ? `<h2>${esc(b.x)}</h2>` : b.t === 'p' ? `<p>${esc(b.x)}</p>` : b.t === 'ul' ? `<ul>${b.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : b.t === 'quote' ? `<blockquote>${esc(b.x)}</blockquote>` : b.t === 'img' ? `<figure><img src="${b.src}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" style="max-width:100%;height:auto"><figcaption>${esc(b.caption || '')}</figcaption></figure>` : b.t === 'facts' ? `<dl>${b.rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : '';
writeStatic(NEWS_PATH, NEWS_TITLE, NEWS_DESCRIPTION, 'website', ARTICLES[0].image.og, [], newsJsonLd(),
  `<h1>News &amp; Articles</h1><p>${esc(NEWS_DESCRIPTION)}</p>${ARTICLES.map((a) => `<article><h2><a href="${articlePath(a)}">${esc(a.title)}</a></h2><p>${fmtDate(a.published)} · ${esc(a.category)}</p><p>${esc(a.description)}</p></article>`).join('')}<p><a href="/">SBMind Technologies</a> · <a href="/troski-simulator">Troski Simulator</a></p>`);
for (const a of ARTICLES) {
  const extra = [`<meta data-rh="true" name="keywords" content="${esc(a.tags.join(', '))}">`, `<meta data-rh="true" property="article:published_time" content="${a.published}T12:00:00+00:00">`, `<meta data-rh="true" property="article:modified_time" content="${a.modified}T12:00:00+00:00">`, `<meta data-rh="true" property="article:section" content="${esc(a.category)}">`, ...a.tags.map((t) => `<meta data-rh="true" property="article:tag" content="${esc(t)}">`)];
  writeStatic(articlePath(a), a.title + ' | SBMind Technologies', a.description, 'article', a.image.og, extra, articleJsonLd(a),
    `<p><a href="/">SBMind Technologies</a> / <a href="${NEWS_PATH}">News</a></p><h1>${esc(a.headline)}</h1><p>By ${esc(a.author)} · <time datetime="${a.published}">${fmtDate(a.published)}</time></p>${a.body.map(blockHtml).join('')}<h2>Quick answers</h2>${a.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}<p>${a.related.map((r) => `<a href="${r.href}">${esc(r.label)}</a>`).join(' · ')}</p>`);
}
// RSS feed for the news section
writeFileSync(join(dist, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>SBMind Technologies News</title><link>${NEWS_URL}</link><description>${esc(NEWS_DESCRIPTION)}</description><language>en</language>
<atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${ARTICLES.map((a) => `<item><title>${esc(a.title)}</title><link>${articleUrl(a)}</link><guid isPermaLink="true">${articleUrl(a)}</guid><pubDate>${new Date(a.published + 'T12:00:00Z').toUTCString()}</pubDate><category>${esc(a.category)}</category><description>${esc(a.description)}</description><enclosure url="${SITE_URL}${a.image.jpg}" type="image/jpeg" length="0"/></item>`).join('\n')}
</channel></rss>
`);
console.log('wrote rss.xml');

// sitemap.xml (written here so the screenshot list never drifts from the page)
const today = new Date().toISOString().slice(0, 10);
const plain = ['/', '/news', ...ARTICLES.map(articlePath), '/about-company', '/support', '/request', '/privacy-policy', '/tax-laws-ghana', '/ag-manual/privacy-policy', '/veltoq/privacy-policy', '/troski-simulator/privacy-policy', '/deaddeck/privacy-policy', '/deaddeck/delete-account'];
const images = shots.map((s) => `    <image:image><image:loc>${A}/downloads/troski-simulator-${s.id}-4k.jpg</image:loc><image:title>${esc(s.title)} - Troski Simulator 4K wallpaper</image:title><image:caption>${esc(`${s.title}: ${s.blurb}`)}</image:caption></image:image>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url><loc>${PAGE_URL}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority>
    <image:image><image:loc>${A}/media/troski-simulator-key-art.jpg</image:loc><image:title>Troski Simulator key art</image:title><image:caption>Troski Simulator, a tro tro driving game set in Gold Coast City, Ghana</image:caption></image:image>
    <image:image><image:loc>${OG_IMAGE}</image:loc><image:title>Troski Simulator</image:title></image:image>
${images}
    <image:image><image:loc>${A}/media/troski-simulator-brochure.jpg</image:loc><image:title>Visit Gold Coast City brochure</image:title></image:image>
    <video:video><video:thumbnail_loc>${A}/media/trailer-poster.jpg</video:thumbnail_loc><video:title>Troski Simulator official trailer</video:title><video:description>Official Troski Simulator trailer: the tro tro driving game set in Gold Coast City, Ghana, coming to Android on 1 January 2027.</video:description><video:content_loc>https://www.sbmindtechnologies.com/videos/troski-simulator-trailer.mp4</video:content_loc><video:duration>40</video:duration></video:video>
    <video:video><video:thumbnail_loc>${A}/media/gameplay-poster.jpg</video:thumbnail_loc><video:title>Troski Simulator gameplay showcase</video:title><video:description>Real Troski Simulator gameplay recorded on an Android phone: first-person driving, police checkpoints, roadside traders, the washing bay, passengers, the MoMo phone, a police escort and the highway.</video:description><video:content_loc>https://www.sbmindtechnologies.com/videos/troski-simulator-gameplay.mp4</video:content_loc><video:duration>55</video:duration></video:video>
  </url>
${plain.map((p) => `  <url><loc>https://www.sbmindtechnologies.com${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : '0.5'}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log('wrote sitemap.xml with', plain.length + 1, 'urls');
