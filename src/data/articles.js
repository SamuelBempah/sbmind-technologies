// News and articles. Plain JS on purpose: the React pages and the build-time prerender script (scripts/prerender.mjs) both import it.
// To add an article: add an object to the top of ARTICLES (newest first), put its pictures in public/news/, then `npm run build`.
// Body blocks: { t:'p', x }  { t:'h2', x }  { t:'ul', items:[...] }  { t:'img', src, alt, caption, w, h }  { t:'facts', rows:[[label, value]] }  { t:'quote', x, by }
export const SITE = 'https://www.sbmindtechnologies.com';
export const NEWS_PATH = '/news';
export const NEWS_URL = SITE + NEWS_PATH;
export const NEWS_TITLE = 'News & Articles | SBMind Technologies';
export const NEWS_DESCRIPTION =
  'News, events and stories from SBMind Technologies and SBMind Interactive, the studio behind Troski Simulator, the tro tro driving game set in Gold Coast City, Ghana.';

export const ARTICLES = [
  {
    slug: 'troski-simulator-release-delayed',
    title: 'Troski Simulator release delayed in Ghana and worldwide',
    headline: 'Troski Simulator release delayed in Ghana and worldwide over a security flaw',
    description:
      'Troski Simulator is delayed in Ghana and worldwide while we fix a security flaw on some Android devices. Namibia and South Africa get a separate version.',
    category: 'Releases',
    tags: ['Troski Simulator', 'Release delay', 'Ghana', 'Namibia', 'South Africa', 'Android game', 'Security', 'SBMind Interactive'],
    published: '2026-12-30',
    modified: '2026-12-30',
    author: 'SBMind Technologies',
    image: { src: '/news/troski-simulator-delay-notice.webp', jpg: '/news/troski-simulator-delay-notice.jpg', og: '/news/troski-simulator-delay-notice-og.jpg', w: 832, h: 1179,
      alt: 'SBMind Technologies official notice dated 28 December 2026 announcing the delay of the Troski Simulator release in Ghana and worldwide' },
    related: [
      { href: '/troski-simulator', label: 'Troski Simulator: trailer, screenshots and 4K wallpapers' },
      { href: '/support', label: 'Contact SBMind Technologies support' },
    ],
    faq: [
      { q: 'Is Troski Simulator delayed?', a: 'Yes. The release is delayed in Ghana and worldwide. It will still be available in Namibia and South Africa.' },
      { q: 'Why was Troski Simulator delayed?', a: 'A serious security flaw affects lower-end and some mid-range devices, where some data the game handles may not be properly secured.' },
      { q: 'What is the new Troski Simulator release date?', a: 'There is no new date yet. It will be announced once testing is complete.' },
      { q: 'What changes for players in Namibia and South Africa?', a: 'These two countries will receive a separate version with the affected features switched off.' },
    ],
    body: [
      { t: 'p', x: 'The release of Troski Simulator, our tro tro driving game for Android, has been delayed in Ghana and worldwide. SBMind Technologies announced the delay in an official notice dated 28 December 2026. The game will still be available in Namibia and South Africa.' },
      { t: 'p', x: 'This replaces the earlier dates for the USA (31 December 2026), Ghana (1 January 2027) and the rest of the world (2 January 2027).' },
      { t: 'h2', x: 'Why is Troski Simulator delayed?' },
      { t: 'p', x: 'We have found a serious security flaw affecting lower-end and some mid-range devices. On these devices, data the game handles outside the protected Google Play Games sign-in, such as temporary session files and saved profile details, may not be properly secured. This could allow other apps to access sensitive information.' },
      { t: 'h2', x: 'What it means for Namibia and South Africa' },
      { t: 'p', x: 'Players in these two countries will receive a separate version of the game with the affected features switched off.' },
      { t: 'h2', x: 'What happens next' },
      { t: 'ul', items: [
        'Our team is fixing the flaw and testing across a range of devices.',
        'A new release date will be announced once testing is complete.',
      ] },
      { t: 'p', x: 'We apologise for the wait and thank our players, partners and supporters for their patience. Your safety comes first.' },
      { t: 'img', src: '/news/troski-simulator-delay-notice.webp', alt: 'SBMind Technologies official notice dated 28 December 2026 announcing the delay of the Troski Simulator release in Ghana and worldwide', caption: 'The official delay notice from SBMind Technologies.', w: 832, h: 1179 },
    ],
  },
  {
    slug: 'troski-simulator-now-available-in-namibia',
    title: 'Troski Simulator is now available in Namibia',
    headline: 'Troski Simulator is now available in Namibia, and here is the release radar',
    description:
      'Troski Simulator is now on Google Play in Namibia. The release in Ghana and worldwide has since been delayed.',
    category: 'Releases',
    tags: ['Troski Simulator', 'Namibia', 'Release radar', 'Google Play', 'Android game', 'Ghana', 'South Africa', 'SBMind Interactive'],
    published: '2026-12-22',
    modified: '2026-12-30',
    author: 'SBMind Technologies',
    image: { src: '/news/troski-namibia-release-radar.webp', jpg: '/news/troski-namibia-release-radar.jpg', og: '/news/troski-namibia-release-radar-og.jpg', w: 1080, h: 1350,
      alt: 'Troski Simulator release flyer: now available in Namibia, then South Africa on 25 December, USA on 31 December, Ghana on 1 January 2027 and worldwide on 2 January 2027' },
    related: [{ href: '/news/troski-simulator-release-delayed', label: 'Release delay notice' }, 
      { href: 'https://play.google.com/store/apps/details?id=com.SBMindTechnologies.TroskiSimulator', label: 'Get Troski Simulator on Google Play' },
      { href: '/troski-simulator', label: 'Troski Simulator: trailer, screenshots and 4K wallpapers' },
    ],
    faq: [
      { q: 'Can I download Troski Simulator now?', a: 'Yes, if you are in Namibia. It is on Google Play for Android. South Africa is also covered. The release elsewhere is delayed.' },
      { q: 'When does Troski Simulator come out in Ghana?', a: 'The release has been delayed and a new date will be announced once testing is complete.' },
      { q: 'When is the worldwide release?', a: 'The release has been delayed and a new date will be announced once testing is complete.' },
    ],
    body: [
      { t: 'p', x: 'Update, 30 December 2026: the release in Ghana and worldwide has been delayed. The dates for those markets in this article no longer apply. See our delay notice for details.' },
      { t: 'p', x: 'Troski Simulator is out. From today, Tuesday 22 December 2026, players in Namibia can download it from Google Play on Android. Namibia is where the game was first shown at our reveal expo, and it is the first country to drive it.' },
      { t: 'p', x: 'You take the wheel of a tro tro in Gold Coast City: load passengers, take their fares while your mate calls the destination, dodge the traffic, and put your earnings back into your van.' },
      { t: 'h2', x: 'The release radar' },
      { t: 'p', x: 'The rest of the world follows in stages. Each time below is local to the country.' },
      { t: 'facts', rows: [
        ['Namibia', 'Tuesday 22 December 2026, 12:00 PM CAT. Available now'],
        ['South Africa', 'Friday 25 December 2026, 5:00 AM SAST'],
        ['USA', 'Thursday 31 December 2026, 12:00 PM ET / 9:00 AM PT'],
        ['Ghana', 'Friday 1 January 2027, 8:00 AM GMT'],
        ['Worldwide', 'Saturday 2 January 2027, 10:00 AM GMT'],
      ] },
      { t: 'img', src: '/news/troski-namibia-release-radar.webp', alt: 'Troski Simulator release flyer: now available in Namibia, then South Africa on 25 December, USA on 31 December, Ghana on 1 January 2027 and worldwide on 2 January 2027', caption: 'The Troski Simulator release radar.', w: 1080, h: 1350 },
      { t: 'p', x: 'If you are playing in Namibia, tell us what you think with a review on Google Play. If your country is still to come, the trailer, screenshots and free 4K wallpapers are waiting on the Troski Simulator page.' },
    ],
  },
  {
    slug: 'troski-simulator-reveal-expo-namibia',
    title: 'Troski Simulator revealed at the SBMind Technologies expo in Namibia',
    headline: 'Troski Simulator is revealed at the SBMind Technologies expo in Namibia',
    description:
      'On Saturday 19 December 2026 SBMind Technologies held the reveal expo for Troski Simulator in Namibia: the tro tro driving game set in Gold Coast City, Ghana, with the Ghana and worldwide release since delayed.',
    category: 'Events',
    tags: ['Troski Simulator', 'Reveal expo', 'Namibia', 'Ghana', 'Gold Coast City', 'Android game', 'SBMind Interactive'],
    published: '2026-12-20',
    modified: '2026-12-30',
    author: 'SBMind Technologies',
    image: { src: '/news/troski-reveal-expo-namibia.webp', jpg: '/news/troski-reveal-expo-namibia.jpg', og: '/news/troski-reveal-expo-og.jpg', w: 832, h: 1248,
      alt: 'A presenter in a striped smock and straw hat explains the Troski Simulator "Visit Gold Coast City" poster on a tall display at the reveal expo in Namibia' },
    related: [{ href: '/news/troski-simulator-release-delayed', label: 'Release delay notice' }, { href: '/troski-simulator', label: 'Troski Simulator: trailer, screenshots and 4K wallpapers' }],
    faq: [
      { q: 'What was the Troski Simulator reveal expo?', a: 'The reveal expo was the first public showing of Troski Simulator, held by SBMind Technologies at its Namibia branch on Saturday 19 December 2026. Visitors were shown the game\'s "Visit Gold Coast City" poster and the landmarks of its open world.' },
      { q: 'When does Troski Simulator come out?', a: 'The release has been delayed and a new date will be announced once testing is complete.' },
      { q: 'Where is Troski Simulator set?', a: 'In Gold Coast City, a game city inspired by Accra, Ghana, with landmarks such as the Jamestown Lighthouse, Osu Castle, the National Theatre, Black Star Square and the Independence Arch.' },
      { q: 'Where can I watch the trailer and get wallpapers?', a: 'The official trailer, screenshots and free 4K wallpapers are on the Troski Simulator page at sbmindtechnologies.com/troski-simulator.' },
    ],
    body: [
      { t: 'p', x: 'Update, 30 December 2026: the release in Ghana and worldwide has been delayed. The dates for those markets in this article no longer apply. See our delay notice for details.' },
      { t: 'p', x: 'On Saturday 19 December 2026 SBMind Technologies opened its doors in Namibia for the reveal expo of Troski Simulator, the open-world tro tro driving game set in Gold Coast City, Ghana. It was the game\'s reveal expo, and the message on the poster at the centre of the room was simple: hop on, pay the mate, see the city. The game is released on Android on 1 January 2027.' },
      { t: 'img', src: '/news/troski-reveal-expo-namibia.webp', alt: 'A presenter in a striped smock and straw hat explains the Troski Simulator "Visit Gold Coast City" poster on a tall display at the reveal expo in Namibia', caption: 'The "Visit Gold Coast City" poster on show at the reveal expo, with a presenter walking people through it.', w: 832, h: 1248 },
      { t: 'h2', x: 'A tro tro game, shown a long way from home' },
      { t: 'p', x: 'SBMind Technologies is headquartered in Ghana, with remote branches in Namibia, South Africa and the USA. Holding the reveal in Namibia put a Ghanaian story in front of a new audience: people who may never have squeezed into a troski, heard a driver\'s mate shouting the next stop, or paid the fare with a hand passed along the row. For a game built around one of West Africa\'s most recognisable ways of getting around, that was the point of the day.' },
      { t: 'p', x: 'The presenter wore a straw hat and a striped smock, and talked visitors through the poster on a tall display, stopping to point out the stops on the map and the van on the road. A lanyard and a handful of leaflets finished the look of a working expo floor: this was a studio meeting its players, not a press release.' },
      { t: 'h2', x: 'What the poster promised' },
      { t: 'p', x: 'The poster, titled "Visit Gold Coast City", is styled like a travel brochure for the game\'s world, in torn-paper red, gold and green. It is headed "Sun, sea, strong horns and good music. Ride every road in a real tro-tro." Below the title it lists five places a visitor should see first:' },
      { t: 'ul', items: [
        'Jamestown Lighthouse: climb up to the red and white beacon above the old fishing quarter for rooftops, church towers and the Atlantic in one view, best at sunset.',
        'Osu Castle: old white walls on the sea front, with waves, beach and fresh air.',
        'National Theatre: the great white bowl by the roundabout, with stage lights, big shows and the best traffic show in town.',
        'Black Star Square: the wide parade ground under the flag, at the heart of the city.',
        'Independence Arch: the monument that frames the square.',
      ] },
      { t: 'p', x: 'The foot of the poster carries the date, 1st January 2027, and the line that doubles as the game\'s pitch: "Hop on. Pay the mate. See the city."' },
      { t: 'h2', x: 'What you actually do in Troski Simulator' },
      { t: 'p', x: 'Troski Simulator puts you behind the wheel of a Ghanaian minibus. You work shifts: pick passengers up at the kerb, load cargo, watch the road, and collect fares while your mate calls out the destination from the sliding door. The cedis you earn go back into the van, with parts, paint and upgrades, and into your own career as a driver.' },
      { t: 'ul', items: [
        'An open world, Gold Coast City, with markets, stations, villages and highways to drive between towns.',
        'Real tro tro rules: traffic that gives way to sirens, police checkpoints, fines, potholes, fuel and breakdowns.',
        'Many ways to work: normal shifts, long road trips, cargo, hospital runs, hire jobs and more game modes.',
        'A mobile-money phone in the cab for sending, saving and borrowing money, and for calling in extras such as a police escort.',
        'A garage to buy, repair and customise vans, and a driving school with a licence to earn.',
      ] },
      { t: 'p', x: 'The game is made by SBMind Interactive, the games studio of SBMind Technologies, and is built for Android phones.' },
      { t: 'facts', rows: [
        ['Event', 'Troski Simulator reveal expo'],
        ['Date', 'Saturday 19 December 2026'],
        ['Place', 'SBMind Technologies, Namibia'],
        ['Game', 'Troski Simulator, an open-world tro tro driving game'],
        ['Setting', 'Gold Coast City, inspired by Accra, Ghana'],
        ['Platform', 'Android'],
        ['Release date', 'Delayed, new date to be announced'],
        ['Studio', 'SBMind Interactive, part of SBMind Technologies'],
      ] },
      { t: 'h2', x: 'What happens next' },
      { t: 'p', x: 'While we work towards a new release date, you can watch the official trailer, browse the screenshots and download free 4K wallpapers on the Troski Simulator page. More news from SBMind Technologies and SBMind Interactive will appear here in the News section as the launch gets closer.' },
    ],
  },
];

export const articlePath = (a) => `${NEWS_PATH}/${a.slug}`;
export const articleUrl = (a) => SITE + articlePath(a);
export const findArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
export const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const org = { '@type': 'Organization', '@id': SITE + '/#organization', name: 'SBMind Technologies', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/logo.png' } };

export function articleJsonLd(a) {
  const url = articleUrl(a);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'SBMind Technologies', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'News', item: NEWS_URL },
          { '@type': 'ListItem', position: 3, name: a.title, item: url },
        ],
      },
      {
        '@type': 'NewsArticle',
        '@id': url + '#article',
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: a.headline.length > 110 ? a.title : a.headline,
        alternativeHeadline: a.title,
        description: a.description,
        image: [SITE + a.image.og, SITE + a.image.jpg],
        datePublished: a.published + 'T12:00:00+00:00',
        dateModified: a.modified + 'T12:00:00+00:00',
        author: { '@type': 'Organization', name: a.author, url: SITE + '/' },
        publisher: { '@id': org['@id'] },
        articleSection: a.category,
        keywords: a.tags.join(', '),
        inLanguage: 'en',
        about: { '@type': 'VideoGame', name: 'Troski Simulator', url: SITE + '/troski-simulator', gamePlatform: 'Android' },
      },
      { '@type': 'FAQPage', mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}

export function newsJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'SBMind Technologies', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'News', item: NEWS_URL }] },
      {
        '@type': 'CollectionPage', '@id': NEWS_URL + '#page', url: NEWS_URL, name: NEWS_TITLE, description: NEWS_DESCRIPTION, inLanguage: 'en',
        mainEntity: { '@type': 'ItemList', itemListElement: ARTICLES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: articleUrl(a), name: a.title })) },
      },
    ],
  };
}
