import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { identity } from '../content/core.mjs';
import { homeLocales as locales, homePaths as paths, recommendations, recommendationSource, telegramChannelUrl } from '../content/home.mjs';

import {renderBookCards} from './book-cards.mjs';
import {homeEvidence} from '../content/home-evidence.mjs';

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
  const c={...base,...homeEvidence[lang]};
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
      sameAs: [...identity.profiles.map(([,url]) => url), identity.telegram, 'https://cv.ivaikin.com/', 'https://board.ivaikin.com/'],
      hasCredential: identity.credentials,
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
<meta name="theme-color" content="#f5f7fa">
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
<script async src="https://www.googletagmanager.com/gtag/js?id=G-7PL73GGY1E"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
(() => {
  const location = new URL(window.location.href);
  const languageReload = ['en', 'ru', 'es', 'zh'].includes(location.searchParams.get('lang'));
  if (!languageReload) gtag('config', 'G-7PL73GGY1E', {page_location: location.origin + location.pathname, allow_google_signals: false, send_page_view: true});
})();
</script>
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
<!-- Unified Analytics (Yandex.Metrika 108284737 + PostHog EU (GA4 G-7PL73GGY1E loaded directly), deferred) -->
<script>
(function(){
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof window.addEventListener !== 'function') return;
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.pathname.indexOf('/.staging/') === 0) return;
  var loaded = false;
  function loadAnalytics(){
    if (loaded) return; loaded = true;
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
      k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a);
    })(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');
    ym(108284737,'init',{ssr:true,webvisor:true,clickmap:true,accurateTrackBounce:true,trackLinks:true});
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister identify alias people.set people.set_once set_config reset opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    posthog.init('phc_waWazzKmiU7GCTEj2YjZzJQwt4EqxatVeEVZgwCc2LUz',{api_host:'https://eu.i.posthog.com',person_profiles:'identified_only',capture_pageview:true,capture_pageleave:true,autocapture:true,disable_session_recording:true});
  }
  function schedule(){
    if ('requestIdleCallback' in window) requestIdleCallback(loadAnalytics, {timeout: 3000});
    else setTimeout(loadAnalytics, 800);
  }
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, {once: true});
})();
</script>
<!-- /Unified Analytics -->
</head>
<body class="home-page">
<a class="skip-link" href="#main">${esc(c.skip)}</a>
<header class="site-header"><div class="wrap header-inner">
  <a class="wordmark" href="${c.path}" aria-label="${esc(c.name)}"><span aria-hidden="true">ti.</span></a>
  <nav class="main-nav" aria-label="${esc(c.navLabel)}"><a href="#work">${esc(c.nav[0])}</a><a href="#ideas">${esc(c.nav[1])}</a><a href="#contact">${esc(c.nav[2])}</a></nav>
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
      ${c.heroOffer ? `<div class="hero-offer" data-offer-id="${esc(c.heroOffer.id)}"><div class="hero-offer-top"><span class="hero-offer-eyebrow">${esc(c.heroOffer.eyebrow)}</span><span class="hero-offer-price">${esc(c.heroOffer.price)}</span></div><p class="hero-offer-title">${esc(c.heroOffer.title)}</p><p class="hero-offer-detail">${esc(c.heroOffer.detail)}</p><a class="text-link hero-offer-cta" href="#contact" data-offer-cta="${esc(c.heroOffer.id)}">${esc(c.heroOffer.cta)}${arrow}</a></div>` : ''}
      <p class="hero-identity">${esc(c.identity)} <a href="${c.aboutPath}">${esc(c.aboutLabel)}${arrow}</a></p>
    </div>
    <figure class="hero-portrait"><img src="/assets/front/portrait.webp" width="900" height="1200" alt="${esc(c.portraitAlt)}" fetchpriority="high" decoding="async"><figcaption>${esc(c.portraitCaption)}</figcaption></figure>
  </div></section>
  <section id="work" class="section work-section" aria-labelledby="work-title"><div class="wrap">
    <div class="section-heading"><p class="eyebrow">${esc(c.workEyebrow)}</p><h2 id="work-title">${esc(c.workTitle)}</h2><p class="section-intro">${esc(c.workIntro)}</p></div>
    <div class="work-grid">
      <article class="work-card ecosystem"><p class="card-eyebrow">${esc(c.ecosystemCategory)}</p><h3>${esc(c.ecosystemTitle)}</h3><p>${esc(c.ecosystemBody)}</p><ul class="tags">${c.ecosystemExamples.map(s => `<li>${esc(s)}</li>`).join('')}</ul><a class="text-link" href="https://edgeivaikin.com/">${esc(c.ecosystemLink)}${arrow}</a><a class="text-link" href="${esc(c.portfolioUrl)}">${esc(c.portfolioLink)}${arrow}</a></article>
      <article class="work-card focus"><p class="card-eyebrow">${esc(c.focusCategory)}</p><h3>${esc(c.focusTitle)}</h3><p>${esc(c.focusBody)}</p><ul class="tags">${c.focusExamples.map(s => `<li>${esc(s)}</li>`).join('')}</ul><a class="text-link" href="https://landing.edgefocus.ru/">${esc(c.focusLink)}${arrow}</a></article>
    </div>
    <div class="case-examples" aria-labelledby="case-examples-title"><h3 id="case-examples-title">${esc(c.casesTitle)}</h3><p class="case-examples-intro">${esc(c.casesIntro)}</p><div class="case-example-grid">${c.cases.map(item=>`<article class="case-example"><p class="case-period">${esc(item.period||item.entity)}</p><h4>${esc(item.title)}</h4><p class="case-role">${esc(item.entity)} · ${esc(item.role)}</p><dl>${['situation','contribution','result'].map((key,i)=>`<div><dt>${esc(c.caseLabels[i])}</dt><dd>${esc(item[key])}</dd></div>`).join('')}</dl><div class="case-links"><a class="text-link" href="${item.details}">${esc(c.caseDetails)}${arrow}</a><a class="case-proof" href="${item.proof}">${esc(item.proofLabel)}${arrow}</a></div></article>`).join('')}</div></div>
  </div></section>
  <section id="testimonials" class="section proof-section" aria-labelledby="proof-title"><div class="wrap">
    <div class="proof-heading"><h2 id="proof-title">${esc(c.proofTitle)}</h2><p class="proof-intro">${esc(c.proofNote)}</p></div>
    <div class="proof-grid">${recommendations.map((r,i) => `<figure class="recommendation"><blockquote lang="${lang}" cite="${esc(recommendationSource)}"><p>${esc(lang === 'en' ? r.quote : c.recommendationTranslations[i])}</p></blockquote><figcaption><strong>${esc(r.name)}</strong><p class="recommendation-context">${esc(c.recommendationContexts[i])}</p><time datetime="${r.date}">${new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(r.date))}</time></figcaption>${lang === 'en' ? '' : `<details class="quote-original"><summary>${esc(c.proofOriginal)}</summary><p lang="en">${esc(r.quote)}</p></details>`}</figure>`).join('')}</div>
    <div class="proof-footer"><a class="text-link" href="${esc(recommendationSource)}">${esc(c.proofLink)}${arrow}</a><p class="proof-access">${esc(c.proofAccess)}</p></div>
    <nav class="proof-footer" aria-label="${esc(c.projectEvidence)}">${c.projectEvidenceLinks.map(link=>`<a class="text-link" href="${esc(link.url)}">${esc(link.label)}${arrow}</a>`).join('')}</nav>
  </div></section>
  <section class="section approach-section" aria-labelledby="approach-title"><div class="wrap approach-grid">
    <div class="approach-copy"><p class="eyebrow">${esc(c.methodEyebrow)}</p><h2 id="approach-title">${esc(c.methodTitle)}</h2><div class="approach-list">${c.methods.map(([title,body]) => `<article class="approach-item"><h3>${esc(title)}</h3><p>${esc(body)}</p></article>`).join('')}</div></div>
    <div class="approach-visual" aria-hidden="true"><img src="/assets/front/systems.webp" width="1536" height="1024" loading="lazy" decoding="async" alt=""></div>
  </div></section>
  <section id="ideas" class="section ideas-section" aria-labelledby="ideas-title"><div class="wrap">
    <div class="section-heading"><p class="eyebrow">${esc(c.ideasEyebrow)}</p><h2 id="ideas-title">${esc(c.ideasTitle)}</h2></div>
    <div class="ideas-grid">
      <article class="interview-card"><a href="${c.interviewPath}" class="interview-image" aria-label="${esc(c.interviewTitle)}"><img src="/assets/interviews/tai-chi-business/B-red.jpg" width="1672" height="941" loading="lazy" decoding="async" alt=""></a><div class="interview-copy"><p class="card-eyebrow">${esc(c.interviewTag)}</p><h3><a href="${c.interviewPath}">${esc(c.interviewTitle)}</a></h3><p>${esc(c.interviewBody)}</p><p class="meta">${esc(c.interviewMeta)}</p><a class="text-link" href="${c.interviewPath}">${esc(c.interviewLink)}${arrow}</a></div></article>
      <div class="books-list"><p class="card-eyebrow">${esc(c.booksLabel)}</p>${renderBookCards(lang,arrow)}<a class="writing-link text-link" href="https://ivaikin.medium.com/">${esc(c.writingLink)}${arrow}</a></div>
    </div>${lang === 'ru' ? '\n    <p class="writing-link"><a class="text-link" href="/ru/blog/">Блог: AI и автоматизация предприятий ↗</a></p>' : ''}
  </div></section>
  <section class="section faq-section" aria-labelledby="faq-title"><div class="wrap faq-layout"><h2 id="faq-title">${esc(c.faqTitle)}</h2><div class="faq-list">${c.faqs.map(([q,a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
  <section id="contact" class="contact-section" aria-labelledby="contact-title"><div class="wrap contact-grid">
    <div class="contact-copy"><p class="eyebrow">${esc(c.contactEyebrow)}</p><h2 id="contact-title">${esc(c.contactTitle)}</h2><div class="contact-intents">${c.intents.map((s,i) => `<a data-contact-intent="${['project','partnership','media'][i]}" href="mailto:${identity.email}?subject=${encodeURIComponent(c.intentSubjects[i])}&amp;body=${encodeURIComponent(c.intentBodies[i])}">${esc(s)}</a>`).join('')}</div><p>${esc(c.contactBody)}</p><div class="contact-next"><h3>${esc(c.contactNextTitle)}</h3><p>${esc(c.contactNext)}</p></div><p><a class="text-link" href="https://edgeivaikin.com/${lang === 'ru' ? 'ru/partners/' : 'partners/'}?utm_source=ivaikin&amp;utm_medium=website&amp;utm_campaign=edge-partners-202610&amp;utm_content=page">${esc(c.partnershipLink)}</a></p>${c.channelNote ? `<p class="channel-note">${esc(c.channelNote)} <a href="${esc(telegramChannelUrl)}" target="_blank" rel="noopener">${esc(c.channelLink)}</a></p>` : ''}<details class="project-brief"><summary>${esc(c.briefTitle)}</summary><p>${esc(c.briefNote)}</p><div class="brief-tools"><button class="button secondary brief-copy" type="button" data-copy-brief data-success="${esc(c.copySuccess)}" data-error="${esc(c.copyError)}" hidden>${esc(c.copyBrief)}</button><p id="brief-copy-status" role="status" aria-live="polite"></p></div><textarea id="project-brief-template" class="brief-template" rows="10" readonly aria-label="${esc(c.briefTitle)}" spellcheck="false">${esc(c.intentBodies[0])}</textarea></details></div>
    <div class="contact-actions"><a class="button primary" href="${identity.telegram}">${esc(c.telegramLabel)}${arrow}</a><a class="email-link" href="mailto:${identity.email}" aria-label="${esc(c.emailLabel)}: ${identity.email}">${identity.email}</a><p>${esc(c.contactNote)}</p></div>
  </div></section>
</main>
<footer class="site-footer"><div class="wrap footer-inner"><div><a class="footer-brand" href="${c.path}">${esc(c.name)}</a><p class="footer-note">${esc(c.role)}</p></div><nav class="social-links" aria-label="${esc(c.profileLabel)}"><a href="${lang === 'ru' ? '/ru/credentials/' : '/credentials/'}">${esc(({en:'Credentials & IP',ru:'Патенты и награды',es:'Credenciales',zh:'资质与专利'})[lang])}</a><a href="${lang === 'en' ? '/press/' : `/${lang}/press/`}">${esc(({en:'Press & media',ru:'Для СМИ',es:'Prensa',zh:'媒体资料'})[lang])}</a><a href="https://cv.ivaikin.com/" rel="me">${esc(({en:'CV & Speaker Kit',ru:'CV и спикер-кит',es:'CV y Speaker Kit',zh:'履历与演讲'})[lang])}</a><a href="https://board.ivaikin.com/" rel="me">${esc(({en:'Board Profile',ru:'Совет директоров',es:'Consejo',zh:'董事会顾问'})[lang])}</a>${identity.profiles.map(([label,url]) => `<a href="${url}" rel="me">${esc(label)}</a>`).join('')}</nav><a class="back-top" href="#top">${esc(c.backTop)}<span aria-hidden="true">↑</span></a></div></footer>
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
