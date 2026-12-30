// Search data for the Troski Simulator page. Plain JS on purpose: the React page and the build-time prerender script both import it.
import shots from '../data/troskiShots.js';

export const SITE = 'https://www.sbmindtechnologies.com';
export const PAGE_PATH = '/troski-simulator';
export const PAGE_URL = SITE + PAGE_PATH;
export const A = SITE + '/troski-assets';

export const TITLE = 'Troski Simulator | Gold Coast City Tro Tro Driving Game for Android';
export const DESCRIPTION =
  'Troski Simulator is an open-world tro tro driving game set in Gold Coast City, Ghana. Ghana and worldwide release delayed. Watch the trailer and download free 4K wallpapers.';
export const KEYWORDS =
  'Troski Simulator, tro tro game, troski game, Ghana game, Gold Coast City, driving simulator, Android game, 4K wallpapers, SBMind Interactive';
export const OG_IMAGE = A + '/img/og-v3.jpg';
export const OG_ALT =
  "Troski Simulator key art: a painted troski van with a driver's mate and a passenger, under the Black Star, in cut-paper style";

export const FAQ = [
  {
    q: 'When is Troski Simulator coming out?',
    a: 'The release in Ghana and worldwide is delayed, with a new date to be announced. It will still be available in Namibia and South Africa. This page has the trailer and free 4K screenshots and wallpapers of the game.',
  },
  {
    q: 'Where is the game set?',
    a: 'The game world is Gold Coast City, inspired by Accra, with landmarks such as Black Star Square, the Independence Arch, the National Theatre, Osu Castle and the Jamestown Lighthouse, plus markets, villages and highways.',
  },
  {
    q: 'What do you do in Troski Simulator?',
    a: 'You work shifts as a tro tro driver: load passengers, carry cargo, deliver convoys, take long road trips, and earn cedis to buy and upgrade your vehicle.',
  },
  {
    q: 'Who makes it?',
    a: 'Troski Simulator is made by SBMind Interactive, part of SBMind Technologies, in Ghana.',
  },
];

const org = { '@type': 'Organization', '@id': SITE + '/#organization', name: 'SBMind Technologies', url: SITE + '/' };

export function jsonLd() {
  const gameId = PAGE_URL + '#game';
  const trailerId = PAGE_URL + '#trailer';
  const gameplayId = PAGE_URL + '#gameplay';
  const shotUrl = (s) => `${A}/downloads/troski-simulator-${s.id}-4k.jpg`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'SBMind Technologies', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Troski Simulator', item: PAGE_URL },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': PAGE_URL + '#page',
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'en',
        about: { '@id': gameId },
        primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
      },
      {
        '@type': 'VideoGame',
        '@id': gameId,
        name: 'Troski Simulator',
        url: PAGE_URL,
        description: DESCRIPTION,
        genre: ['Driving', 'Simulation', 'Open world'],
        gamePlatform: 'Android',
        applicationCategory: 'Game',
        operatingSystem: 'Android',
        inLanguage: 'en',
        keywords: 'tro tro, Ghana, Gold Coast City, driving game, simulator',
        image: [A + '/media/troski-simulator-key-art.jpg', OG_IMAGE, A + '/media/trailer-poster.jpg', A + '/media/troski-simulator-brochure.jpg'],
        screenshot: shots.map(shotUrl),
        publisher: { '@id': org['@id'] },
        author: { '@id': org['@id'] },
        trailer: { '@id': trailerId },
        video: { '@id': gameplayId },
      },
      {
        '@type': 'VideoObject',
        '@id': trailerId,
        name: 'Troski Simulator official trailer',
        description:
          'Official Troski Simulator trailer: the tro tro driving game set in Gold Coast City, Ghana, for Android.',
        thumbnailUrl: [A + '/media/trailer-poster.jpg'],
        uploadDate: '2026-12-10T00:00:00+00:00',
        duration: 'PT40S',
        contentUrl: SITE + '/videos/troski-simulator-trailer.mp4',
      },
      {
        '@type': 'VideoObject',
        '@id': gameplayId,
        name: 'Troski Simulator gameplay showcase',
        description: 'Real Troski Simulator gameplay recorded on an Android phone: first-person driving, police checkpoints, roadside traders, the washing bay, passengers, the MoMo phone, a police escort and the highway.',
        thumbnailUrl: [A + '/media/gameplay-poster.jpg'],
        uploadDate: '2026-12-22T00:00:00+00:00',
        duration: 'PT55S',
        contentUrl: SITE + '/videos/troski-simulator-gameplay.mp4',
      },
      {
        '@type': 'ImageGallery',
        '@id': PAGE_URL + '#wallpapers',
        name: 'Troski Simulator 4K wallpapers and screenshots',
        url: PAGE_URL + '#wallpapers',
        about: { '@id': gameId },
        image: shots.map((s) => ({
          '@type': 'ImageObject',
          name: s.title,
          caption: s.blurb,
          description: `${s.title}: ${s.blurb} Screenshot from Troski Simulator, ${s.place}, ${s.time}.`,
          contentUrl: shotUrl(s),
          thumbnailUrl: `${A}/gallery/thumb/${s.id}.webp`,
          width: 3840,
          height: 2160,
          encodingFormat: 'image/jpeg',
          creditText: 'Troski Simulator by SBMind Interactive',
          creator: { '@type': 'Organization', name: 'SBMind Technologies' },
          copyrightNotice: '© 2026 SBMind Technologies',
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}
