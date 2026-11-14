import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { identity } from '../content/core.mjs';
import { homeLocales as locales, homePaths as paths, recommendations, recommendationSource } from '../content/home.mjs';

import {renderBookCards} from './book-cards.mjs';
import {homeEvidence} from '../content/home-evidence.mjs';
import {visualCopy} from '../content/home-visual.mjs';

import { recognitionPaths, recognitionLocales } from '../content/recognition.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const esc = text => String(text).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const languageLabels = { en: 'EN', ru: 'RU', es: 'ES', zh: '中文' };
// Returning visitors must receive the runtime and styles that match this HTML.
const assetUrls = {};
for (const name of ['home.js', 'home.css']) {
  const path = `assets/front/${name}`;
  const version = createHash('sha256').update(await readFile(resolve(root, path))).digest('hex').slice(0,12);
  assetUrls[name] = `/${path}?v=${version}`;
}

function render(lang, base) {
  const c={...base,...homeEvidence[lang],...visualCopy[lang]};
  const canonical = identity.url + c.path;
  const schema = {
    '@context': 'https://schema.org', '@type': 'ProfilePage',
    '@id': canonical + '#profile', url: canonical, name: c.title,
    description: c.description, inLanguage: lang,
    mainEntity: {
      '@type': 'Person', '@id': identity.url + '/#person',
      name: identity.name, alternateName: identity.alternateName,
      url: identity.url + '/', image: identity.url + '/assets/front/portrait.webp',
      description: c.identity,
      sameAs: [...identity.profiles.map(([,url]) => url), identity.telegram],
    },
  };
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="author" content="Timothy Ivaikin">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#f2f4f6">
<link rel="canonical" href="${canonical}">
${Object.entries(paths).map(([code,path]) => `<link rel="alternate" hreflang="${code}" href="${identity.url}${path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${identity.url}/">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="Timothy Ivaikin">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="${c.locale}">
${Object.values(locales).filter(l => l.locale !== c.locale).map(l => `<meta property="og:locale:alternate" content="${l.locale}">`).join('\n')}
<meta property="og:image" content="${identity.url}/assets/front/social.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.socialAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(c.title)}">
<meta name="twitter:description" content="${esc(c.description)}">
<meta name="twitter:image" content="${identity.url}/assets/front/social.jpg">
<meta name="twitter:image:alt" content="${esc(c.socialAlt)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/home/fonts/manrope-bold.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="${assetUrls['home.css']}">
<script src="${assetUrls['home.js']}" defer></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-2Z5VJ13B20"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
(() => {
  const location = new URL(window.location.href);
  const languageReload = ['en', 'ru', 'es', 'zh'].includes(location.searchParams.get('lang'));
  if (!languageReload) gtag('config', 'G-2Z5VJ13B20', {page_location: location.origin + location.pathname, allow_google_signals: false, send_page_view: true});
})();
</script>
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
</head>
<body class="home-page">
<a class="skip-link" href="#main">${esc(c.skip)}</a>
<header class="site-header"><div class="wrap header-inner">
  <a class="wordmark" href="${c.path}" aria-label="${esc(c.name)}"><span aria-hidden="true">ti.</span></a>
  <nav class="main-nav" aria-label="${esc(c.navLabel)}"><a href="#work">${esc(c.nav[0])}</a><a href="#books">${esc(c.booksLabel)}</a><a href="#ideas">${esc(c.nav[1])}</a><a href="#contact">${esc(c.nav[2])}${arrow}</a></nav>
  <nav class="language-nav" aria-label="${esc(c.languageLabel)}">${Object.entries(paths).map(([code,path]) => `<a class="language-link" href="${path}" lang="${code}" hreflang="${code}" aria-label="${esc(locales[code].nativeName)}"${lang === code ? ' aria-current="page"' : ''}>${languageLabels[code]}</a>`).join('')}</nav>
</div></header>
<main id="main">
  <section id="top" class="hero" aria-labelledby="name"><div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${esc(c.role)}</p>
      <h1 id="name" class="hero-name"><span>${esc(c.firstName)}</span> <span>${esc(c.lastName)}</span></h1>
      <p class="hero-heading">${esc(c.hero)}</p>
      <p class="hero-intro">${esc(c.intro)}</p>
      <div class="hero-actions"><a class="button primary" href="#contact">${esc(c.cta)}${arrow}</a><a class="button secondary" href="#work">${esc(c.secondaryCta)}</a></div>
      <p class="hero-identity"><a href="${c.aboutPath}">${esc(c.aboutLabel)}${arrow}</a></p>
    </div>
    <figure class="hero-portrait"><img src="/assets/front/portrait.webp" width="900" height="1200" alt="${esc(c.portraitAlt)}" fetchpriority="high" decoding="async"><figcaption><span class="portrait-mark" aria-hidden="true">ti.</span><span>${esc(c.portraitCaption)}</span></figcaption></figure>
  </div></section>
  <div class="identity-strip"><div class="wrap"><p>${esc(c.identity)}</p><a href="#work" aria-label="${esc(c.secondaryCta)}"><span aria-hidden="true">↓</span></a></div></div>
  <section id="work" class="section work-section" aria-labelledby="work-title"><div class="wrap">
    <div class="section-heading"><p class="eyebrow">${esc(c.workEyebrow)}</p><h2 id="work-title">${esc(c.workTitle)}</h2><p class="section-intro">${esc(c.workIntro)}</p></div>
    <div class="work-grid">
      <article class="work-card ecosystem"><div class="work-art systems-art" aria-hidden="true"><img src="/assets/front/systems.webp" width="1536" height="1024" loading="lazy" decoding="async" alt=""></div><div class="work-content"><p class="card-eyebrow">${esc(c.ecosystemCategory)}</p><h3>${esc(c.ecosystemTitle)}</h3><p>${esc(c.ecosystemBody)}</p><ul class="tags">${c.ecosystemExamples.map(s => `<li>${esc(s)}</li>`).join('')}</ul><div class="work-links"><a class="text-link" href="https://edgeivaikin.com/">${esc(c.ecosystemLink)}${arrow}</a><a class="text-link" href="${esc(c.portfolioUrl)}">${esc(c.portfolioLink)}${arrow}</a></div></div></article>
      <article class="work-card focus"><div class="work-art focus-art" aria-hidden="true"><div class="focus-orbit orbit-one"></div><div class="focus-orbit orbit-two"></div><div class="focus-orbit orbit-three"></div><span class="focus-core"><img src="/assets/front/edge-logo.svg" width="250" height="240" alt="" loading="lazy" decoding="async"></span><span class="orbit-point point-one"></span><span class="orbit-point point-two"></span></div><div class="work-content"><p class="card-eyebrow">${esc(c.focusCategory)}</p><h3>${esc(c.focusTitle)}</h3><p>${esc(c.focusBody)}</p><ul class="tags">${c.focusExamples.map(s => `<li>${esc(s)}</li>`).join('')}</ul><a class="text-link" href="https://landing.edgefocus.ru/">${esc(c.focusLink)}${arrow}</a></div></article>
    </div>
    <div class="case-examples" aria-labelledby="case-examples-title"><div class="case-heading"><h3 id="case-examples-title">${esc(c.casesTitle)}</h3><p class="case-examples-intro">${esc(c.casesIntro)}</p></div><div class="case-example-grid">${c.cases.map(item=>`<article class="case-example"><div class="case-title"><p class="case-period">${esc(item.period||item.entity)}</p><h4>${esc(item.title)}</h4><p class="case-role">${esc(item.entity)} · ${esc(item.role)}</p></div><div class="case-body"><p class="case-situation">${esc(item.situation)}</p><details class="case-detail"><summary>${esc(c.caseDetails)}</summary><dl>${['contribution','result'].map((key,i)=>`<div><dt>${esc(c.caseLabels[i+1])}</dt><dd>${esc(item[key])}</dd></div>`).join('')}</dl></details><div class="case-links"><a class="text-link" href="${item.details}">${esc(c.fullCase)}${arrow}</a><a class="case-proof" href="${item.proof}">${esc(item.proofLabel)}${arrow}</a></div></div></article>`).join('')}</div></div>
  </div></section>
  <section id="books" class="section books-section" aria-labelledby="books-title"><div class="wrap"><div class="books-heading"><div><p class="eyebrow">${esc(c.booksLabel)}</p><h2 id="books-title">${esc(c.booksTitle)}</h2></div><p>${esc(c.booksIntro)}</p></div><div class="books-list">${renderBookCards(lang,arrow)}</div><div class="books-footer"><a class="text-link" href="https://ivaikin.medium.com/">${esc(c.writingLink)}${arrow}</a>${recognitionLocales[lang] ? `<a class="text-link" href="${recognitionPaths[lang]}">${esc(recognitionLocales[lang].link)}${arrow}</a>` : ''}</div></div></section>
  <section id="ideas" class="section ideas-section" aria-labelledby="ideas-title"><div class="wrap"><div class="section-heading"><p class="eyebrow">${esc(c.ideasEyebrow)}</p><h2 id="ideas-title">${esc(c.ideasTitle)}</h2></div><article class="interview-card"><a href="${c.interviewPath}" class="interview-image" aria-label="${esc(c.interviewTitle)}"><img src="/assets/interviews/tai-chi-business/B-red.jpg" width="1672" height="941" loading="lazy" decoding="async" alt=""><span class="interview-open" aria-hidden="true">${arrow}</span></a><div class="interview-copy"><p class="card-eyebrow">${esc(c.interviewTag)}</p><h3><a href="${c.interviewPath}">${esc(c.interviewTitle)}</a></h3><p>${esc(c.interviewBody)}</p><p class="meta">${esc(c.interviewMeta)}</p><a class="text-link" href="${c.interviewPath}">${esc(c.interviewLink)}${arrow}</a></div></article><div class="ideas-footer"><a class="text-link" href="${lang === 'en' ? '/press/' : `/${lang}/press/`}">${esc(c.pressLabel)}${arrow}</a>${lang === 'ru' ? '<a class="text-link" href="/ru/blog/">Блог: AI и автоматизация предприятий ↗</a>' : ''}</div></div></section>
  <section class="section approach-section" aria-labelledby="approach-title"><div class="wrap"><div class="approach-heading"><p class="eyebrow">${esc(c.methodEyebrow)}</p><h2 id="approach-title">${esc(c.methodTitle)}</h2></div><div class="approach-list">${c.methods.map(([title,body],i) => `<article class="approach-item"><span class="method-shape shape-${i}" aria-hidden="true"></span><h3>${esc(title)}</h3><p>${esc(body)}</p></article>`).join('')}</div></div></section>
  <section id="testimonials" class="section proof-section" aria-labelledby="proof-title"><div class="wrap">
    <div class="proof-heading"><h2 id="proof-title">${esc(c.proofTitle)}</h2><p class="proof-intro">${esc(c.proofNote)}</p></div>
    <div class="proof-grid">${recommendations.map((r,i) => `<figure class="recommendation"><blockquote lang="${lang}" cite="${esc(recommendationSource)}"><p>${esc(lang === 'en' ? r.quote : c.recommendationTranslations[i])}</p></blockquote><figcaption><strong>${esc(r.name)}</strong><p class="recommendation-context">${esc(c.recommendationContexts[i])}</p><time datetime="${r.date}">${new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(r.date))}</time></figcaption>${lang === 'en' ? '' : `<details class="quote-original"><summary>${esc(c.proofOriginal)}</summary><p lang="en">${esc(r.quote)}</p></details>`}</figure>`).join('')}</div>
    <div class="proof-footer"><a class="text-link" href="${esc(recommendationSource)}">${esc(c.proofLink)}${arrow}</a><p class="proof-access">${esc(c.proofAccess)}</p></div>
  </div></section>
  <section class="section faq-section" aria-labelledby="faq-title"><div class="wrap faq-layout"><h2 id="faq-title">${esc(c.faqTitle)}</h2><div class="faq-list">${c.faqs.map(([q,a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
  <section id="contact" class="contact-section" aria-labelledby="contact-title"><div class="wrap contact-grid">
    <div class="contact-copy"><p class="eyebrow">${esc(c.contactEyebrow)}</p><h2 id="contact-title">${esc(c.contactTitle)}</h2><div class="contact-intents">${c.intents.map((s,i) => `<a data-contact-intent="${['project','partnership','media'][i]}" href="mailto:${identity.email}?subject=${encodeURIComponent(c.intentSubjects[i])}&amp;body=${encodeURIComponent(c.intentBodies[i])}">${esc(s)}</a>`).join('')}</div><p>${esc(c.contactBody)}</p><div class="contact-next"><h3>${esc(c.contactNextTitle)}</h3><p>${esc(c.contactNext)}</p></div><p><a class="text-link" href="https://edgeivaikin.com/${lang === 'ru' ? 'ru/partners/' : 'partners/'}?utm_source=ivaikin&amp;utm_medium=website&amp;utm_campaign=edge-partners-202610&amp;utm_content=page">${esc(c.partnershipLink)}</a></p><details class="project-brief"><summary>${esc(c.briefTitle)}</summary><p>${esc(c.briefNote)}</p><div class="brief-tools"><button class="button secondary brief-copy" type="button" data-copy-brief data-success="${esc(c.copySuccess)}" data-error="${esc(c.copyError)}" hidden>${esc(c.copyBrief)}</button><p id="brief-copy-status" role="status" aria-live="polite"></p></div><textarea id="project-brief-template" class="brief-template" rows="10" readonly aria-label="${esc(c.briefTitle)}" spellcheck="false">${esc(c.intentBodies[0])}</textarea></details></div>
    <div class="contact-actions"><a class="button primary" href="${identity.telegram}">${esc(c.telegramLabel)}${arrow}</a><a class="email-link" href="mailto:${identity.email}" aria-label="${esc(c.emailLabel)}: ${identity.email}">${identity.email}</a><p>${esc(c.contactNote)}</p></div>
  </div></section>
</main>
<footer class="site-footer"><div class="wrap footer-inner"><div><a class="footer-brand" href="${c.path}">${esc(c.name)}</a><p class="footer-note">${esc(c.role)}</p></div><nav class="social-links" aria-label="${esc(c.profileLabel)}"><a href="${lang === 'en' ? '/press/' : `/${lang}/press/`}">${esc(({en:'Press & media',ru:'Для СМИ',es:'Prensa',zh:'媒体资料'})[lang])}</a>${identity.profiles.map(([label,url]) => `<a href="${url}" rel="me">${esc(label)}</a>`).join('')}</nav><a class="back-top" href="#top">${esc(c.backTop)}<span aria-hidden="true">↑</span></a></div></footer>
</body>
</html>
`;
}

for (const [lang,c] of Object.entries(locales)) {
  const directory = resolve(root, '.' + c.path);
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, 'index.html'), render(lang, c));
}
const owned = new Set(Object.values(paths).map(path => identity.url + path));
const sitemapPath = resolve(root, 'sitemap.xml');
let sitemap = await readFile(sitemapPath, 'utf8');
if (!sitemap.includes('</urlset>') || !sitemap.includes('xmlns:xhtml=')) throw new Error('Unexpected sitemap structure');
sitemap = sitemap.replace(/[ \t]*<url\b[^>]*>[\s\S]*?<\/url>\r?\n?/g, block => owned.has(block.match(/<loc>\s*([^<]+)\s*<\/loc>/)?.[1].trim()) ? '' : block);
const alternates = Object.entries(paths).map(([lang,path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${identity.url}${path}"/>`).join('\n    ');
const entries = Object.values(paths).map(path => `  <url><loc>${identity.url}${path}</loc>\n    ${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${identity.url}/"/>\n  </url>`);
await writeFile(sitemapPath, sitemap.replace('</urlset>', entries.join('\n') + '\n</urlset>'));
console.log('Built four static homepages; profile and interview pages preserved.');
