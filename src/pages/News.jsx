import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ARTICLES, NEWS_DESCRIPTION, NEWS_TITLE, NEWS_URL, SITE, articlePath, articleUrl, fmtDate, newsJsonLd } from '../data/articles';
import Footer from '../components/Footer';

const News = () => (
  <>
    <div className="relative min-h-screen w-full bg-[#f6f4ff] pt-28 text-slate-900" style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}>
      <div className="absolute inset-x-0 top-0 h-20 bg-black" aria-hidden="true" />
      <Helmet>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700&display=swap" rel="stylesheet" />
        <title>{NEWS_TITLE}</title>
        <meta name="description" content={NEWS_DESCRIPTION} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={NEWS_URL} />
        <link rel="alternate" type="application/rss+xml" title="SBMind Technologies news" href={SITE + '/rss.xml'} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="SBMind Technologies" />
        <meta property="og:title" content={NEWS_TITLE} />
        <meta property="og:description" content={NEWS_DESCRIPTION} />
        <meta property="og:url" content={NEWS_URL} />
        <meta property="og:image" content={SITE + ARTICLES[0].image.og} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(newsJsonLd()).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <header className="mx-auto max-w-5xl px-5 pb-10">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#5542ff]">SBMind Technologies</p>
        <h1 className="mt-2 text-4xl font-bold md:text-6xl">News &amp; Articles</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Events, releases and stories from SBMind Technologies and SBMind Interactive, the studio behind Troski Simulator.</p>
      </header>

      <main className="mx-auto grid max-w-5xl gap-8 px-5 pb-20 md:grid-cols-2">
        {ARTICLES.map((a, i) => (
          <a key={a.slug} href={articlePath(a)} className={'group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl ' + (i === 0 ? 'md:col-span-2 md:grid md:grid-cols-2' : '')}>
            <img src={a.image.og} alt={a.image.alt} width="1200" height="630" loading={i === 0 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
            <div className="p-6 md:p-8">
              <p className="text-xs font-medium uppercase tracking-widest text-[#5542ff]">{a.category} · <time dateTime={a.published}>{fmtDate(a.published)}</time></p>
              <h2 className="mt-2 text-2xl font-bold leading-snug group-hover:text-[#5542ff]">{a.title}</h2>
              <p className="mt-3 text-slate-600">{a.description}</p>
              <span className="mt-4 inline-block font-medium text-[#5542ff]">Read the article →</span>
            </div>
          </a>
        ))}
      </main>
    </div>
    <Footer />
  </>
);

export default News;
