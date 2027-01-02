import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { identity, coreLocales } from '../content/core.mjs';
import { recognitionPaths as paths, recognitionLocales as locales, recognitionIssuer as issuer, recognitionImages as images } from '../content/recognition.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const esc = text => String(text).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const styles = await Promise.all(['assets/front/home.css', 'assets/recognition/recognition.css'].map(async path => {
  const version = createHash('sha256').update(await readFile(resolve(root, path))).digest('hex').slice(0,12);
  return `/${path}?v=${version}`;
}));

function render(lang, c) {
  const profile = coreLocales[lang];
  const home = lang === 'en' ? '/' : '/ru/';
  const canonical = identity.url + paths[lang];
  const schema = {
    '@context': 'https://schema.org', '@type': 'Article', '@id': canonical + '#article',
    url: canonical, headline: c.title, description: c.description, inLanguage: lang,
    mainEntityOfPage: canonical,
    about: { '@type': 'Person', '@id': identity.url + '/#person', name: identity.name, alternateName: identity.alternateName, url: identity.url + '/' },
    author: { '@type': 'Person', '@id': identity.url + '/#person', name: identity.name, url: identity.url + profile.path },
    mentions: { '@type': 'Organization', name: issuer.name, url: issuer.url },
    image: Object.entries(images).map(([key,path]) => ({ '@type': 'ImageObject', contentUrl: identity.url + path, width: 1280, height: 960, caption: c[key + 'Caption'] })),
  };
  const figure = key => `<figure><div class="document-photo"><img src="${images[key]}" width="1280" height="960" alt="${esc(c[key + 'Alt'])}" loading="lazy" decoding="async"></div><figcaption>${esc(c[key + 'Caption'])}</figcaption></figure><a class="document-original" href="${images[key]}">${esc(c.originalLink)}</a>`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#f5f7fa">
<link rel="canonical" href="${canonical}">
${Object.entries(paths).map(([code,path]) => `<link rel="alternate" hreflang="${code}" href="${identity.url}${path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${identity.url}${paths.en}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Timothy Ivaikin">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="${profile.locale}">
<meta property="og:locale:alternate" content="${coreLocales[lang === 'en' ? 'ru' : 'en'].locale}">
<meta property="og:image" content="${identity.url}/assets/home/timothy-ivaikin.jpg">
<meta property="og:image:width" content="800">
<meta property="og:image:height" content="1144">
<meta property="og:image:alt" content="${esc(profile.portraitAlt)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(c.title)}">
<meta name="twitter:description" content="${esc(c.description)}">
<meta name="twitter:image" content="${identity.url}/assets/home/timothy-ivaikin.jpg">
<meta name="twitter:image:alt" content="${esc(profile.portraitAlt)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/home/fonts/manrope-bold.ttf" as="font" type="font/ttf" crossorigin>
${styles.map(path => `<link rel="stylesheet" href="${path}">`).join('\n')}
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
<!-- Unified Analytics (GTM-WXMB3PPH -> GA4 + Yandex.Metrika 108284737, deferred) -->
<script>
(function(){
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof window.addEventListener !== 'function') return;
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.pathname.indexOf('/.staging/') === 0) return;
  var loaded = false;
  function loadAnalytics(){
    if (loaded) return; loaded = true;
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
      var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
      j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-WXMB3PPH');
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
<body id="top">
<a class="skip-link" href="#main">${esc(profile.skip)}</a>
<header class="site-header"><div class="wrap header-inner"><a class="wordmark" href="${home}" aria-label="${esc(profile.name)} — ivaikin.com">ti.</a><nav class="main-nav" aria-label="${esc(profile.navLabel)}"><a href="${profile.path}">${esc(c.profileLink)}</a><a href="${home}#ideas">${esc(c.booksLink)}</a></nav><nav class="language-nav" aria-label="${esc(profile.languageLabel)}">${Object.entries(paths).map(([code,path]) => `<a href="${path}" lang="${code}" hreflang="${code}" aria-label="${esc(coreLocales[code].nativeName)}"${code === lang ? ' aria-current="page"' : ''}>${code.toUpperCase()}</a>`).join('')}</nav></div></header>
<main id="main" class="wrap">
  <article aria-labelledby="recognition-title">
    <header class="recognition-header"><p class="eyebrow">${esc(c.eyebrow)}</p><h1 id="recognition-title">${esc(c.heading)}</h1><p class="recognition-intro">${esc(c.intro)}</p></header>
    <section class="recognition-documents" aria-label="${esc(c.documentsTitle)}">
      <div class="document-grid">
        <section class="document-card" aria-labelledby="diploma-title"><h2 id="diploma-title">${esc(c.diplomaTitle)}</h2><p class="document-date">2026</p>${figure('diploma')}<blockquote class="document-quote"><p>${esc(c.diplomaQuote)}</p></blockquote><p class="document-attribution">${esc(c.diplomaAttribution)}</p></section>
        <section class="document-card" aria-labelledby="appreciation-title"><h2 id="appreciation-title">${esc(c.appreciationTitle)}</h2><p class="document-date"><time datetime="2026-10-07">${esc(c.appreciationDate)}</time></p>${figure('appreciation')}<blockquote class="document-quote"><p>${esc(c.appreciationQuote)}</p></blockquote><p class="document-attribution">${esc(c.appreciationAttribution)}</p></section>
      </div>
    </section>
    <p class="recognition-issuer"><a href="${issuer.url}">${esc(c.issuerLink)}</a></p>
    <section class="recognition-related" aria-labelledby="related-title"><div><h2 id="related-title">${esc(c.relatedTitle)}</h2><p>${esc(c.relatedBody)}</p><nav aria-label="${esc(c.relatedTitle)}"><a href="${home}#ideas">${esc(c.booksLink)}</a><a href="${profile.path}">${esc(c.profileLink)}</a></nav></div><div class="recognition-contact"><p>${esc(c.contactBody)}</p><a href="mailto:${identity.email}">${esc(c.contactLink)} ↗</a></div></section>
  </article>
</main>
<footer class="wrap recognition-footer"><a href="${home}">${esc(profile.name)}</a> · ivaikin.com</footer>
</body>
</html>
`;
}

for (const [lang,c] of Object.entries(locales)) {
  const directory = resolve(root, '.' + paths[lang]);
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, 'index.html'), render(lang, c));
}
const sitemapPath = resolve(root, 'sitemap.xml');
let sitemap = await readFile(sitemapPath, 'utf8');
if (!sitemap.includes('</urlset>') || !sitemap.includes('xmlns:xhtml=')) throw new Error('Unexpected sitemap structure');
const owned = new Set(Object.values(paths).map(path => identity.url + path));
sitemap = sitemap.replace(/[ \t]*<url\b[^>]*>[\s\S]*?<\/url>\r?\n?/g, block => owned.has(block.match(/<loc>\s*([^<]+)\s*<\/loc>/)?.[1].trim()) ? '' : block);
const alternates = Object.entries(paths).map(([lang,path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${identity.url}${path}"/>`).join('\n    ');
const entries = Object.values(paths).map(path => `  <url><loc>${identity.url}${path}</loc>\n    ${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${identity.url}${paths.en}"/>\n  </url>`);
void entries; // recognition pages stay reachable by direct link but are not listed for search (self-DD v2, 19.11.2026)
await writeFile(sitemapPath, sitemap);
console.log('Built English and Russian recognition pages; existing sitemap entries preserved.');
