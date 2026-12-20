import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ARTICLES, NEWS_PATH, SITE, articleJsonLd, articlePath, articleUrl, findArticle, fmtDate } from '../data/articles';
import Footer from '../components/Footer';

export const Block = ({ b }) => {
  if (b.t === 'h2') return <h2 className="mb-3 mt-10 text-2xl font-bold md:text-3xl">{b.x}</h2>;
  if (b.t === 'p') return <p className="mb-5 text-lg leading-8 text-slate-700">{b.x}</p>;
  if (b.t === 'ul') return <ul className="mb-6 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-700">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (b.t === 'quote') return <blockquote className="my-8 border-l-4 border-[#5542ff] pl-5 text-xl italic text-slate-800">{b.x}{b.by && <footer className="mt-2 text-sm not-italic text-slate-500">{b.by}</footer>}</blockquote>;
  if (b.t === 'img') return (
    <figure className="my-8">
      <img src={b.src} alt={b.alt} width={b.w} height={b.h} loading="lazy" className="mx-auto max-h-[80vh] w-auto max-w-full rounded-2xl shadow-lg" />
      {b.caption && <figcaption className="mt-3 text-center text-sm text-slate-500">{b.caption}</figcaption>}
    </figure>
  );
  if (b.t === 'facts') return (
    <dl className="my-8 grid gap-x-6 gap-y-3 rounded-2xl bg-white p-6 shadow-md sm:grid-cols-[10rem_1fr]">
      {b.rows.map(([k, v]) => (<React.Fragment key={k}><dt className="font-medium text-[#5542ff]">{k}</dt><dd className="text-slate-800">{v}</dd></React.Fragment>))}
    </dl>
  );
  return null;
};

const NewsArticle = ({ slug }) => {
  const a = findArticle(slug);
  if (!a) return (<><div className="min-h-screen bg-[#f6f4ff] px-5 pt-32 text-center"><h1 className="text-3xl font-bold">Article not found</h1><p className="mt-4"><a className="text-[#5542ff] underline" href={NEWS_PATH}>Back to the news</a></p></div><Footer /></>);
  const url = articleUrl(a); const others = ARTICLES.filter((x) => x.slug !== a.slug);
  return (
    <>
      <div className="relative min-h-screen w-full bg-[#f6f4ff] pt-28 text-slate-900" style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}>
        <div className="absolute inset-x-0 top-0 h-20 bg-black" aria-hidden="true" />
        <Helmet>
          <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700&display=swap" rel="stylesheet" />
          <title>{a.title + ' | SBMind Technologies'}</title>
          <meta name="description" content={a.description} />
          <meta name="keywords" content={a.tags.join(', ')} />
          <meta name="robots" content="index, follow, max-image-preview:large" />
          <link rel="canonical" href={url} />
          <meta property="og:type" content="article" />
          <meta property="og:site_name" content="SBMind Technologies" />
          <meta property="og:title" content={a.title} />
          <meta property="og:description" content={a.description} />
          <meta property="og:url" content={url} />
          <meta property="og:image" content={SITE + a.image.og} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="article:published_time" content={a.published + 'T12:00:00+00:00'} />
          <meta property="article:modified_time" content={a.modified + 'T12:00:00+00:00'} />
          <meta property="article:section" content={a.category} />
          {a.tags.map((t) => <meta key={t} property="article:tag" content={t} />)}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={a.title} />
          <meta name="twitter:description" content={a.description} />
          <meta name="twitter:image" content={SITE + a.image.og} />
          <script type="application/ld+json">{JSON.stringify(articleJsonLd(a)).replace(/</g, '\\u003c')}</script>
        </Helmet>

        <article className="mx-auto max-w-3xl px-5 pb-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
            <a className="hover:underline" href="/">SBMind Technologies</a> / <a className="hover:underline" href={NEWS_PATH}>News</a>
          </nav>
          <p className="text-sm font-medium uppercase tracking-widest text-[#5542ff]">{a.category}</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">{a.headline}</h1>
          <p className="mt-4 text-slate-500">By {a.author} · <time dateTime={a.published}>{fmtDate(a.published)}</time></p>
          <div className="mt-8">{a.body.map((b, i) => <Block key={i} b={b} />)}</div>

          <section className="mt-12" aria-labelledby="faq">
            <h2 id="faq" className="mb-4 text-2xl font-bold">Quick answers</h2>
            {a.faq.map((f) => (<details key={f.q} className="mb-3 rounded-xl bg-white p-4 shadow-sm"><summary className="cursor-pointer font-medium">{f.q}</summary><p className="mt-2 text-slate-700">{f.a}</p></details>))}
          </section>

          {a.related.length > 0 && (
            <section className="mt-12 rounded-2xl bg-[#5542ff] p-6 text-white">
              <h2 className="text-xl font-bold">Keep going</h2>
              <ul className="mt-3 space-y-2">{a.related.map((r) => <li key={r.href}><a className="underline" href={r.href}>{r.label}</a></li>)}</ul>
            </section>
          )}
          {others.length > 0 && (
            <section className="mt-10"><h2 className="mb-3 text-xl font-bold">More news</h2><ul className="space-y-2">{others.map((o) => <li key={o.slug}><a className="text-[#5542ff] underline" href={articlePath(o)}>{o.title}</a></li>)}</ul></section>
          )}
          <p className="mt-10"><a className="font-medium text-[#5542ff]" href={NEWS_PATH}>← All news</a></p>
        </article>
      </div>
      <Footer />
    </>
  );
};

export default NewsArticle;
