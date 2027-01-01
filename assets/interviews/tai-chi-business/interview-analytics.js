/* Interview visits and contact intent. A click is not a received or qualified lead. */
(() => {
  'use strict';
  const location = new URL(window.location.href);
  const page = /^\/(ru|en)\/interviews\/tai-chi-business\/$/.exec(location.pathname);
  if (location.origin !== 'https://ivaikin.com' || !page ||
      document.querySelector('meta[name="staging-release"]') || window.edgeInterviewAnalyticsInitialized) return;
  window.edgeInterviewAnalyticsInitialized = true;

  // Only public, predefined campaign labels may leave this page. Never forward
  // arbitrary query values, fragment text, contact details or referrer paths.
  const allowed = {
    source: ['telegram', 'youtube', 'vk', 'linkedin', 'instagram', 'facebook', 'x', 'email', 'participant'],
    medium: ['social', 'video', 'referral', 'email', 'organic'],
    campaign: ['tai_chi_business'],
    content: ['announcement', 'main', 'team_ru', 'system_ru', 'people_ru', 'team_en', 'system_en', 'participant'],
  };
  const entry = {};
  for (const [key, values] of Object.entries(allowed)) {
    const value = location.searchParams.get('utm_' + key);
    entry[key] = values.includes(value) ? value : key === 'source' ? 'unattributed' : 'none';
  }
  // Language navigation opens a new document. Carry only the same approved
  // campaign labels, without storing a visitor identifier or forwarding text.
  document.querySelectorAll('a[hreflang]').forEach(link => {
    const target = new URL(link.getAttribute('href'), location);
    if (target.origin !== location.origin || !/^\/(ru|en)\/interviews\/tai-chi-business\/$/.test(target.pathname)) return;
    for (const key of Object.keys(allowed)) {
      if (allowed[key].includes(entry[key])) target.searchParams.set('utm_' + key, entry[key]);
    }
    link.setAttribute('href', target.href);
  });
  let referrer = '';
  try {
    const url = new URL(document.referrer);
    if (url.protocol === 'https:' || url.protocol === 'http:') referrer = url.origin + '/';
  } catch { /* No referrer is an ordinary direct visit. */ }
  const cleanLocation = location.origin + location.pathname;
  const measurementId = 'G-2Z5VJ13B20';
  window.dataLayer = window.dataLayer || [];
  const existingTag = typeof window.gtag === 'function';
  if (!existingTag) window.gtag = function () { window.dataLayer.push(arguments); };
  if (!existingTag) window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    page_location: cleanLocation,
    page_referrer: referrer,
    page_language: page[1],
    content_group: 'interview',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    send_page_view: true,
    campaign_source: entry.source,
    campaign_medium: entry.medium,
    campaign_name: entry.campaign,
    campaign_content: entry.content,
    campaign_id: 'none',
    campaign_term: 'none',
  });
  if (!existingTag) {
    const loader = document.createElement('script');
    loader.async = true;
    loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(loader);
  }
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || !link.closest('.contact') || link.getAttribute('href') !== 'https://t.me/timothyivaikin') return;
    window.gtag('event', 'contact_click', {
      send_to: measurementId,
      channel: 'telegram',
      page_language: page[1],
      content_id: 'tai_chi_business',
      section: 'contact',
      page_location: cleanLocation,
      entry_source: entry.source,
      entry_medium: entry.medium,
      entry_campaign: entry.campaign,
      entry_content: entry.content,
    });
  });
})();

// Unified Analytics (GTM-WXMB3PPH -> GA4 + Yandex.Metrika 108284737, deferred)
(function(){
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof window.addEventListener !== 'function') return;
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.pathname.indexOf('/.staging/') === 0) return;
  var loaded = false;
  function loadUnified(){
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
    posthog.init('phc_yamNjvPL6xs99uxuSIki6h463eiqlewsNoV5IeTRwAT',{api_host:'https://eu.i.posthog.com',person_profiles:'identified_only',capture_pageview:true,capture_pageleave:true,autocapture:true,disable_session_recording:true});
  }
  if (document.readyState === 'complete') setTimeout(loadUnified, 800);
  else window.addEventListener('load', function(){ setTimeout(loadUnified, 800); }, {once: true});
})();
