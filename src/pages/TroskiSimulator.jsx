import React, { useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import shots from '../data/troskiShots';
import {
  DESCRIPTION, FAQ, KEYWORDS, OG_ALT, OG_IMAGE, PAGE_URL, TITLE, jsonLd,
} from '../seo/troski';
import './troskiSimulator.css';

const MODES = [
  { name: 'Free Roam', tag: 'No rules // Just drive', blurb: 'Cruise Gold Coast City with no timer and no job. Learn the roads, find the markets, dodge the potholes. Police checkpoints still apply.', reward: 'No payout', diff: 15, pay: 5, img: 'mode_0' },
  { name: 'Route', tag: 'Pick up // Drop off // Get paid', blurb: 'Collect passengers at tro tro stops and drop them where they are going. Smooth driving keeps the comfort rating, and the tips, high.', reward: 'Fares + tips', diff: 50, pay: 65, img: 'mode_1' },
  { name: 'Carrier', tag: 'Fragile // Haul // Deliver', blurb: 'Haul goods between markets and kiosks. Every pothole, bump and crash damages the cargo, and the payout follows what arrives intact.', reward: 'Payout x cargo health', diff: 70, pay: 75, img: 'mode_2' },
  { name: 'Rush Hour', tag: 'Race the clock // Chain fares', blurb: 'Two and a half minutes on the clock. Every drop-off adds time. Chain fares as fast as you dare. The checkpoints will not wait.', reward: 'Fares + time bonus', diff: 92, pay: 90, img: 'mode_3' },
];

const FEATURES = [
  ['Passengers, fares & tips', 'Pick people up at tro tro stops, drop them where they are going, and collect the fare. Smooth driving keeps the comfort rating, and the tips, high. Your mate announces the stop from the pavement.'],
  ['Police checkpoints', 'Officers wave you in, the barrier lifts only when you are cleared, and the cars queue behind you like real traffic. Nobody jumps the line.'],
  ['Fuel, damage & the workshop', 'Fill up at stations on the roads, mind the potholes and the bumps, and repair at the mechanic when the van starts to complain. How hard you hit something decides how much it hurts.'],
  ['Weather & night', 'Rain, storms, dust and floods that are never clean. The sun sets, the streetlights come on, and the markets light up with fireworks.'],
  ['An open world', 'Main roads, side streets and village tracks across the city. Jams can start anywhere, so the shortcuts you learn are the ones that pay.'],
  ['Make it yours', "Paint, rims, stripes, number plates and the slogan on your windscreen. GOD'S TIME IS BEST never goes out of style."],
];

const PLACES = [
  ['Independence Square', 'Black Star Square, Independence Arch, the Kwame Nkrumah Mausoleum, Jubilee House and the National Theatre all sit within a few hundred metres.'],
  ['Osu Castle', 'The old castle walls on the coast, with the flag flying over them.'],
  ['Jamestown Lighthouse', 'The lighthouse at the western end of the coast road.'],
  ['Gold Coast Sports Stadium', 'The big bowl of the stadium, with its own surrounding streets.'],
  ['Kwame Nkrumah Circle', 'The famous interchange, with a real flyover you can drive over and under.'],
  ['Kotoka International Airport', 'Terminal, runways and the busy roads that feed them.'],
  ['Gold Coast Mall', 'Shopping, car parks and a lot of fares waiting to be picked up.'],
  ['University of Ghana', 'The Balme Library and the campus roads around it.'],
  ['Makola Market', 'Wall-to-wall stalls and umbrellas, and the busiest roads in the game.'],
  ['Kaneshie Market', 'Stall rows, shop fronts and hawkers working the stopped cars.'],
  ['Mallam Junction', 'A big western market junction on the way out of the city.'],
  ['Labadi coast road', 'The sea on one side, the town on the other, and a long golden-hour run.'],
  ['Achimota Forest', 'Dirt roads through the trees on the north-western edge of the map.'],
  ['East Legon', 'Wide estate roads, walls and gates in the north-east.'],
  ['Greater Gold Coast villages', 'Red earth, brick houses and village roads. Many shifts start here.'],
];

const FILTERS = [
  ['all', 'All'], ['troski', 'The Troski'], ['villages', 'Villages'], ['markets', 'Markets'], ['landmarks', 'Landmarks'], ['night', 'Night & fireworks'],
];
const TAG_LABEL = { troski: 'THE TROSKI', villages: 'VILLAGE', markets: 'MARKET', landmarks: 'LANDMARK', night: 'NIGHT' };

const ASSET = '/troski-assets';
const file4k = (s) => `${ASSET}/downloads/troski-simulator-${s.id}-4k.jpg`;
const file1080 = (s) => `${ASSET}/downloads/troski-simulator-${s.id}-1080p.jpg`;
const thumb = (s) => `${ASSET}/gallery/thumb/${s.id}.webp`;
const big = (s) => `${ASSET}/gallery/view/${s.id}.webp`;

function Lightbox({ list, index, onClose, onStep }) {
  const s = list[index];
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose, onStep]);
  if (!s) return null;
  return (
    <div className="ts-lb" role="dialog" aria-modal="true" aria-label="Screenshot viewer" onClick={onClose}>
      <button className="ts-lb-x" aria-label="Close" onClick={onClose}>&times;</button>
      <button className="ts-lb-nav ts-lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); onStep(-1); }}>&#8249;</button>
      <button className="ts-lb-nav ts-lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); onStep(1); }}>&#8250;</button>
      <figure className="ts-lb-fig" onClick={(e) => e.stopPropagation()}>
        <img src={big(s)} alt={`${s.title} - Troski Simulator screenshot, ${s.place}, ${s.time}`} />
        <figcaption>
          <div>
            <b>{s.title}</b>
            <span>{s.place} · {s.time}</span>
            <p>{s.blurb}</p>
          </div>
          <div className="ts-lb-dl">
            <a className="ts-btn ts-gold" href={file4k(s)} download>DOWNLOAD 4K ({s.mb4k} MB)</a>
            <a className="ts-btn ts-ghost" href={file1080(s)} download>1080p ({s.mb1080} MB)</a>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}

export default function TroskiSimulator() {
  const [mode, setMode] = useState(1);
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(-1);
  const list = filter === 'all' ? shots : shots.filter((s) => s.tags.includes(filter));
  const step = useCallback((d) => setOpen((i) => (i < 0 ? i : (i + d + list.length) % list.length)), [list.length]);
  const close = useCallback(() => setOpen(-1), []);
  const m = MODES[mode];

  return (
    <div className="ts-page">
      <Helmet>
        <html lang="en" />
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="keywords" content={KEYWORDS} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Troski Simulator" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:locale" content="en_GH" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={OG_ALT} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(jsonLd())}</script>
      </Helmet>

      {/* HERO */}
      <section className="ts-hero" id="top">
        <div className="ts-hero-bg" />
        <div className="ts-hero-shade" />
        <div className="ts-wrap ts-hero-in">
          <p className="ts-kicker"><span className="ts-flag"><i /><i /><i /></span> An SBMind Interactive game · Gold Coast City, Ghana</p>
          <h1 className="ts-h1">
            <img src={`${ASSET}/img/logo.svg`} alt="" width="870" height="520" />
            <span className="ts-sr">Troski Simulator: tro tro driving game set in Gold Coast City, Ghana</span>
          </h1>
          <p className="ts-release">Release delayed. <a href="/news/troski-simulator-release-delayed">Read the notice</a></p>
          <p className="ts-tagline">Load the passengers. Beat the checkpoints. <em>Own the roads of Gold Coast City.</em></p>
          <div className="ts-cta">
            <a className="ts-btn ts-gold" href="#trailer">WATCH THE TRAILER</a>
            <a className="ts-btn ts-ghost" href="#gameplay">SEE GAMEPLAY</a>
            <a className="ts-btn ts-ghost" href="#modes">SHIFT MODES</a>
            <a className="ts-btn ts-ghost" href="#wallpapers">GET 4K WALLPAPERS</a>
          </div>
          <ul className="ts-stats" aria-label="Game at a glance">
            <li><b>4</b><span>shift modes</span></li>
            <li><b>11</b><span>real landmarks</span></li>
            <li><b>24h</b><span>day and night</span></li>
            <li><b>4K</b><span>wallpapers below</span></li>
          </ul>
        </div>
        <div className="ts-hazard" />
      </section>

      {/* TRAILER */}
      <section className="ts-sec ts-dark" id="trailer" aria-labelledby="ts-tr">
        <div className="ts-wrap">
          <a className="ts-frame" href={`${ASSET}/media/troski-simulator-key-art.jpg`} target="_blank" rel="noopener">
            <img
              src={`${ASSET}/media/troski-simulator-key-art.webp`}
              srcSet={`${ASSET}/media/troski-simulator-key-art-1024.webp 1024w, ${ASSET}/media/troski-simulator-key-art.webp 2048w`}
              sizes="(max-width:1200px) 100vw, 1200px"
              alt={OG_ALT} width="2048" height="1000" loading="lazy" decoding="async"
            />
          </a>
          <header className="ts-head">
            <p className="ts-eyebrow">Coming to Android</p>
            <h2 id="ts-tr">Watch the <span className="ts-hl">trailer</span></h2>
            <p className="ts-lead">Forty seconds on the roads of Gold Coast City, captured from the game.</p>
          </header>
          <div className="ts-frame">
            <video controls playsInline preload="none" poster={`${ASSET}/media/trailer-poster.jpg`} width="1280" height="720">
              <source src="/videos/troski-simulator-trailer.mp4" type="video/mp4" />
              Your browser cannot play this video. <a href="/videos/troski-simulator-trailer.mp4">Download the trailer</a>.
            </video>
          </div>
          <header className="ts-head ts-gap" id="gameplay">
            <h2>Real <span className="ts-hl">gameplay</span></h2>
            <p className="ts-lead">Fifty-five seconds recorded on an Android phone: checkpoints, the washing bay, passengers, MoMo, a police escort and the highway.</p>
          </header>
          <div className="ts-frame">
            <video controls playsInline preload="none" poster={`${ASSET}/media/gameplay-poster.jpg`} width="1280" height="720">
              <source src="/videos/troski-simulator-gameplay.mp4" type="video/mp4" />
              Your browser cannot play this video. <a href="/videos/troski-simulator-gameplay.mp4">Download the gameplay video</a>.
            </video>
          </div>
          <header className="ts-head ts-gap" id="brochure">
            <h2>Visit <span className="ts-hl">Gold Coast City</span></h2>
            <p className="ts-lead">The city brochure. Tap it to open it full size.</p>
          </header>
          <a className="ts-frame" href={`${ASSET}/media/troski-simulator-brochure.jpg`} target="_blank" rel="noopener">
            <img
              src={`${ASSET}/media/troski-simulator-brochure.webp`}
              alt="Visit Gold Coast City brochure: Jamestown Lighthouse, Osu Castle, National Theatre, Black Star Square and Independence Arch. Troski Simulator release date 1 January 2027 on Android"
              width="2400" height="1066" loading="lazy" decoding="async"
            />
          </a>
        </div>
      </section>

      {/* THE GAME */}
      <section className="ts-sec" id="game">
        <div className="ts-wrap">
          <header className="ts-head">
            <p className="ts-eyebrow">The ride</p>
            <h2>Life on a <span className="ts-hl">tro tro</span></h2>
            <p className="ts-lead">You drive. Your mate hangs out of the window shouting the destination. The passengers want to get there fast, safe and cheap. Troski Simulator puts you in the driver&apos;s seat of the vehicle that moves Ghana.</p>
          </header>
          <div className="ts-cards">
            {FEATURES.map(([t, d]) => (
              <article className="ts-card" key={t}><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      {/* MODES */}
      <section className="ts-sec ts-dark" id="modes">
        <div className="ts-wrap">
          <header className="ts-head">
            <p className="ts-eyebrow">Choose your shift</p>
            <h2>Four ways to <span className="ts-hl">work the road</span></h2>
            <p className="ts-lead">Every shift starts at a random tro tro station or village somewhere in the city. Pick a mode, then pick your battles.</p>
          </header>
          <div className="ts-modes">
            {MODES.map((x, i) => (
              <button key={x.name} type="button" className={'ts-mode' + (i === mode ? ' on' : '')} aria-pressed={i === mode} onClick={() => setMode(i)}>
                <span className="ts-mode-art" style={{ backgroundImage: `url(${ASSET}/img/modes/${x.img}.webp)` }} />
                <span className="ts-mode-txt"><h3>{x.name}</h3><span>{x.tag}</span></span>
              </button>
            ))}
          </div>
          <div className="ts-mode-panel" aria-live="polite">
            <div>
              <h3>{m.name}</h3>
              <p>{m.blurb}</p>
              <span className="ts-reward">Earns: {m.reward}</span>
            </div>
            <div className="ts-bars">
              <div><label>Difficulty <span>{m.diff}%</span></label><div className="ts-track"><i style={{ width: m.diff + '%' }} /></div></div>
              <div><label>Payout potential <span>{m.pay}%</span></label><div className="ts-track"><i style={{ width: m.pay + '%' }} /></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* THE CITY */}
      <section className="ts-sec" id="world">
        <div className="ts-wrap">
          <header className="ts-head">
            <p className="ts-eyebrow">The map</p>
            <h2>A city you can <span className="ts-hl">actually drive</span></h2>
            <p className="ts-lead">Markets that never sleep, estates, village roads and the landmarks you know. These are some of the places on the game map.</p>
          </header>
          <ul className="ts-places">
            {PLACES.map(([n, d]) => (<li key={n}><b>{n}</b><span>{d}</span></li>))}
          </ul>
        </div>
      </section>

      {/* WALLPAPERS */}
      <section className="ts-sec ts-dark" id="wallpapers" aria-labelledby="ts-wp">
        <div className="ts-wrap">
          <header className="ts-head">
            <p className="ts-eyebrow">The garage</p>
            <h2 id="ts-wp">Troski Simulator screenshots &amp; <span className="ts-hl">4K wallpapers</span></h2>
            <p className="ts-lead">Straight from the game, captured at 3840 x 2160 with the sun at the right angle. Tap a shot to see it big, then download it in 4K for your desktop, phone or whatever you like.</p>
          </header>
          <div className="ts-filters" role="group" aria-label="Filter screenshots">
            {FILTERS.map(([k, label]) => (
              <button key={k} type="button" className={'ts-chip' + (filter === k ? ' on' : '')} aria-pressed={filter === k} onClick={() => setFilter(k)}>{label}</button>
            ))}
          </div>
          <div className="ts-gallery">
            {list.map((s, i) => (
              <article className="ts-shot" key={s.id}>
                <button type="button" className="ts-shot-im" aria-label={`View ${s.title}`} onClick={() => setOpen(i)}>
                  <img src={thumb(s)} alt={`${s.title} - Troski Simulator screenshot, ${s.place}, ${s.time}`} width="960" height="540" loading="lazy" decoding="async" />
                  <span className="ts-badge">{TAG_LABEL[s.tags.find((t) => t !== 'troski') || s.tags[0]] || 'SHOT'}</span>
                </button>
                <div className="ts-shot-meta">
                  <div><b>{s.title}</b><span>{s.place} · {s.time}</span></div>
                  <a className="ts-dl" href={file4k(s)} download aria-label={`Download ${s.title} in 4K`} title={`Download 4K (${s.mb4k} MB)`}>
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / FAQ */}
      <section className="ts-sec" id="about">
        <div className="ts-wrap">
          <header className="ts-head">
            <p className="ts-eyebrow">About the game</p>
            <h2>What is <span className="ts-hl">Troski Simulator?</span></h2>
            <p className="ts-lead">Troski Simulator is an open-world tro tro (troski) driving game for Android, made in Ghana by SBMind Interactive. You drive a Ghanaian minibus through Gold Coast City, pick up passengers, haul cargo, pay fines at police checkpoints, buy and upgrade vans and work your way up the career ladder.</p>
          </header>
          <div className="ts-faq">
            {FAQ.map((f) => (<article key={f.q}><h3>{f.q}</h3><p>{f.a}</p></article>))}
          </div>
          <p className="ts-links">
            <a href="/news/troski-simulator-reveal-expo-namibia">News: the reveal expo</a> · <a href="/troski-simulator/privacy-policy">Troski Simulator privacy policy</a> · <a href="/">SBMind Technologies</a> · <a href="/support">Support</a>
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ts-sec ts-cta-sec" id="get">
        <div className="ts-wrap ts-cta-panel">
          <p className="ts-eyebrow">Final level</p>
          <h2>The shift is <span className="ts-hl">about to start</span></h2>
          <p className="ts-lead">Troski Simulator by SBMind Interactive is coming to Android. A new release date is still to be announced. Follow SBMind Technologies for news before you take the wheel.</p>
          <div className="ts-cta ts-center">
            <a className="ts-btn ts-gold" href="/">SBMIND TECHNOLOGIES</a>
            <a className="ts-btn ts-ghost" href="#wallpapers">BACK TO WALLPAPERS</a>
          </div>
        </div>
        <div className="ts-hazard" />
      </section>

      {open >= 0 && <Lightbox list={list} index={open} onClose={close} onStep={step} />}
    </div>
  );
}
