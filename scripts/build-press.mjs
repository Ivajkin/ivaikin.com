import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const cfg=JSON.parse(await readFile(resolve(root,'content/press.json'),'utf8'));
const e=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const links=(group)=>Object.entries(group).map(([l,p])=>`<link rel="alternate" hreflang="${l}" href="${cfg.site}${p}">`).join('\n')+`\n<link rel="alternate" hreflang="x-default" href="${cfg.site}${group.en}">`;
function shell(lang,title,description,path,body,group=cfg.paths,article=false){
 const c=cfg.locales[lang],home=lang==='en'?'/':`/${lang}/`;
 const schema={'@context':'https://schema.org','@type':article?'Article':'CollectionPage',url:cfg.site+path,name:title,description,inLanguage:lang,publisher:{'@type':cfg.kind==='person'?'Person':'Organization',name:cfg.brand,url:cfg.site+'/'}};
 if(article){
  Object.assign(schema,{headline:title,datePublished:article.publishedDate,dateModified:article.publishedDate,author:{'@type':'Person',name:'Timothy Ivaikin',url:'https://ivaikin.com/'},mainEntityOfPage:cfg.site+path});
  if(article.ogImage)schema.image=cfg.site+article.ogImage;
  if(article.video)schema.video={'@type':'VideoObject',name:title,description,thumbnailUrl:cfg.site+article.video.poster,contentUrl:cfg.site+article.video.src,uploadDate:article.publishedDate,duration:article.video.duration||'PT34S'};
 }
 const ogImg=article&&article.ogImage?`<meta property="og:image" content="${cfg.site}${article.ogImage}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${cfg.site}${article.ogImage}">`:'<meta name="twitter:card" content="summary">';
 return `<!doctype html>\n<html lang="${lang}"${lang==='ar'?' dir="rtl"':''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)} | ${e(cfg.brand)}</title><meta name="description" content="${e(description)}"><meta name="robots" content="index,follow"><link rel="canonical" href="${cfg.site}${path}">${links(group)}<meta property="og:type" content="${article?'article':'website'}"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${cfg.site}${path}"><meta property="og:site_name" content="${e(cfg.brand)}">${ogImg}${cfg.styles.map(p=>`<link rel="stylesheet" href="${p}">`).join('')}<link rel="icon" href="${cfg.kind==='person'?'/favicon.svg':'/favicon.ico'}"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script><!-- Unified Analytics (GTM-WXMB3PPH -> GA4 + Yandex.Metrika 108284737, deferred) -->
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
</head><body class="${cfg.kind}"><a class="press-skip" href="#main">${lang==='ru'?'К содержанию':lang==='ar'?'إلى المحتوى':lang==='zh'?'跳至内容':lang==='es'?'Ir al contenido':'Skip to content'}</a><div class="press-wrap"><header class="press-header"><a class="press-brand" href="${home}">${cfg.logo?`<img src="${cfg.logo}" alt="${e(cfg.brand)}" width="130" height="30">`:e(cfg.brand)}</a><nav aria-label="${e(c.title)}"><a href="${home}">${e(c.home)}</a><a href="${cfg.paths[lang]}">${e(c.title)}</a></nav><nav class="langs" aria-label="Language">${Object.entries(group).map(([l,p])=>`<a href="${p}" lang="${l}" hreflang="${l}"${l===lang?' aria-current="page"':''}>${l.toUpperCase()}</a>`).join('')}</nav></header><main id="main">${body}</main><footer class="press-footer"><span>${e(cfg.brand)} · ${e(c.updated)}</span><a href="${cfg.kind==='person'?'https://edgeivaikin.com/'+(lang==='ru'?'ru/':'')+'press/':'https://ivaikin.com/'+(lang==='ru'?'ru/':'')+'press/'}">${e(c.company)}</a></footer></div></body></html>\n`;
}
const owned=[];const sitemapGroups=[cfg.paths];
for(const [lang,c]of Object.entries(cfg.locales)){
 const ru=lang==='ru',ar=cfg.kind==='company';
 const archive=ru?cfg.archiveURLsRU:cfg.archiveURLs;
 if(archive.length!==c.news.length||archive.length!==c.newsDeck.length||archive.length!==c.newsDate.length)throw new Error(`Press archive length mismatch for ${lang}: ${archive.length} urls, ${c.news.length} titles`);
 const brandPath=(ru?'/ru/':'/')+'partners/brand/';
 const body=`<section class="press-hero"><div><h1>${e(c.title)}</h1><p class="press-lede">${e(c.intro)}</p></div><aside class="press-contact"><h2>${e(c.contact)}</h2><p>${e(c.request)}</p><a href="mailto:hello@edgeivaikin.com?subject=${encodeURIComponent((ru?'Запрос СМИ: ':'Media request: ')+cfg.brand)}">hello@edgeivaikin.com</a></aside></section><div class="press-grid"><section aria-labelledby="releases"><h2 id="releases">${e(c.archive)}</h2><p class="press-note">${e(c.archiveNote)}</p>${archive.map((url,i)=>`<article class="press-news"><p class="press-date">${e(c.newsDate[i])}</p><h3><a href="${url}">${e(c.news[i])}</a></h3><p>${e(c.newsDeck[i])}</p><a href="${url}">${e(c.more)}</a></article>`).join('')}</section><aside class="press-about"><h2>${e(c.bio)}</h2><p>${e(c.bioText)}</p><nav class="press-downloads" aria-label="${e(c.downloads)}"><a href="/assets/press/${cfg.downloadPrefix}-en.txt" download>${e(c.bioEN)}</a><a href="/assets/press/${cfg.downloadPrefix}-ru.txt" download>${e(c.bioRU)}</a></nav><h2>${e(c.topics)}</h2><ul>${c.topicList.map(t=>`<li>${e(t)}</li>`).join('')}</ul><h2>${e(c.fact)}</h2>${cfg.kind==='person'?`<figure class="press-portrait"><img src="/assets/front/portrait.webp" width="900" height="1200" alt="${lang==='ru'?'Портрет Тимофея Ивайкина':'Portrait of Timothy Ivaikin'}" loading="lazy"><figcaption>${e(c.portraitCaption)}</figcaption><a href="/assets/front/portrait.webp" download>${e(c.portraitDownload)}</a></figure>`:''}<p>${e(c.photo)}</p>${ar?`<p><a href="${brandPath}">${e(c.brand)}</a></p><p><a href="${ru?'/ru/':'/'}#proof">${e(c.related)}</a></p>`:`<p><a href="${ru?'/ru/':'/'}#ideas">${e(c.related)}</a></p>`}</aside></div>`;
 const p=resolve(root,'.'+cfg.paths[lang]);await mkdir(p,{recursive:true});await writeFile(resolve(p,'index.html'),shell(lang,c.title,c.intro,cfg.paths[lang],body));owned.push(cfg.paths[lang]);
}
const releasePath=(lang,slug)=>`${lang==='en'?'':`/${lang}`}/press/${slug}/`;
function releaseTxt(lang,article,parts){
 const published=article.publishedLabel[lang].replace(lang==='ru'?/^Опубликовано /:/^Published /,lang==='ru'?'Дата публикации: ':'Publication date: ');
 return `${article.eventLabel[lang]}\n${published}\n\n${parts.join('\n\n')}\n`;
}
function releaseVideo(article,lang){
 const v=article.video;if(!v)return '';
 return `<figure class="release-video"><video controls preload="metadata" playsinline width="${v.width||1280}" height="${v.height||720}" poster="${v.poster}"><source src="${v.src}" type="video/mp4"></video><figcaption>${e(v.caption[lang])}</figcaption></figure>`;
}
function releasePhoto(image,lang){
 if(!image)return '';
 return `<figure class="release-photo${image.wide?' release-photo--wide':''}"><img src="${image.src}" width="${image.width}" height="${image.height}" alt="${e(image.alt[lang])}"><figcaption>${e(image.caption[lang])}</figcaption></figure>`;
}
for(const [slug,article] of Object.entries(cfg.articles)){
 if(!article||!article.eventDate||!article.publishedDate)throw new Error(`Press article ${slug} needs eventDate and publishedDate`);
 const langs=['en','ru'].filter(lang=>Array.isArray(article[lang]));
 if(!langs.length)throw new Error(`Press article ${slug} has no ru/en text`);
 for(const lang of langs){
  if(!article.eventLabel?.[lang]||!article.publishedLabel?.[lang])throw new Error(`Press article ${slug} needs labels for ${lang}`);
 }
 const group=Object.fromEntries(langs.map(lang=>[lang,releasePath(lang,slug)]));
 sitemapGroups.push(group);
 for(const lang of langs){
  const c=cfg.locales[lang];const parts=article[lang];const[title,deck,...rest]=parts;
  const body=`<article class="release"><div class="release-meta"><span>${e(c.releaseLabel)}</span><time datetime="${article.publishedDate}">${e(article.publishedLabel[lang])}</time></div><h1>${e(title)}</h1><p class="press-lede">${e(deck)}</p><p class="press-note"><time datetime="${article.eventDate}">${e(article.eventLabel[lang])}</time></p>${releaseVideo(article,lang)}${releasePhoto(article.image,lang)}<div class="release-copy">${rest.map(p=>`<p>${e(p)}</p>`).join('')}</div>${releasePhoto(article.secondaryImage,lang)}<div class="release-bio"><a href="/assets/press/${slug}-${lang}.txt" download>${lang==='ru'?'Скачать текст релиза · TXT':'Download release · TXT'}</a><p><a href="${cfg.paths[lang]}">${e(c.back)}</a></p></div></article>`;
  const p=resolve(root,'.'+group[lang]);await mkdir(p,{recursive:true});await writeFile(resolve(p,'index.html'),shell(lang,title,deck,group[lang],body,group,article));await writeFile(resolve(root,`assets/press/${slug}-${lang}.txt`),releaseTxt(lang,article,parts));owned.push(group[lang]);
 }
}
const sitemapPath=resolve(root,'sitemap.xml');let xml=await readFile(sitemapPath,'utf8');if(!xml.includes('</urlset>'))throw new Error('Invalid sitemap');
const urls=new Set(owned.map(p=>cfg.site+p));xml=xml.replace(/[ \t]*<url\b[^>]*>[\s\S]*?<\/url>\s*/g,b=>urls.has(b.match(/<loc>\s*([^<]+)\s*<\/loc>/)?.[1])?'':b);
for(const group of sitemapGroups)for(const path of Object.values(group)){let alts='';if(xml.includes('xmlns:xhtml='))alts=Object.entries(group).map(([l,p])=>`<xhtml:link rel="alternate" hreflang="${l}" href="${cfg.site}${p}"/>`).join('');xml=xml.replace('</urlset>',`<url><loc>${cfg.site}${path}</loc>${alts}</url>\n</urlset>`);}
await writeFile(sitemapPath,xml);
console.log(`Built ${owned.length} public press pages for ${cfg.brand}.`);
