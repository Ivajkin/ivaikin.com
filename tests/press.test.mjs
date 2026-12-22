import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('editors can find language-specific media contacts and public biography downloads',async()=>{
 for(const [lang,path] of Object.entries({en:'press/',ru:'ru/press/',es:'es/press/',zh:'zh/press/'})){
  const page=await read(path+'index.html');assert.match(page,new RegExp(`<html lang="${lang}"`));assert.ok(page.includes('https://ivaikin.com/'+path));assert.match(page,/mailto:hello@edgeivaikin\.com\?subject=/);assert.match(page,/assets\/press\/biography-(en|ru)\.txt/);assert.match(page,/hreflang="x-default"/);
  const home=await read((lang==='en'?'':lang+'/')+'index.html');assert.ok(home.includes('href="/'+path+'"'));
  for(const forbidden of ['edgefocus.ru/tasks/','/Users/','SOURCECUTOFF'])assert.ok(!page.includes(forbidden),forbidden);
 }
});
test('new factual release preserves event and publication dates and does not duplicate legal claims',async()=>{
 for(const lang of ['en','ru']){
  const base=lang==='en'?'press/':'ru/press/';const page=await read(base+'corporate-culture-2026-11-13/index.html');
  assert.match(page,/2026-11-13/);assert.match(page,/2026-11-14/);assert.match(page,/application\/ld\+json/);assert.ok(page.includes('https://ivaikin.com/'+base+'corporate-culture-2026-11-13/'));
  assert.doesNotMatch(page,/https:\/\/edgefocus.ru\/tasks\//);
 }
 const xml=await read('sitemap.xml');for(const path of ['press/','ru/press/','es/press/','zh/press/','press/gsea-russia-2025-jury/','ru/press/gsea-russia-2025-jury/','press/corporate-culture-2026-11-13/','ru/press/corporate-culture-2026-11-13/','press/roirate-antikrizis-2026-11-13/','ru/press/roirate-antikrizis-2026-11-13/','ru/blog/gsea-russia-2025-jury/','ru/blog/antikrizis-produkt-2026/'])assert.equal(xml.split('<loc>https://ivaikin.com/'+path+'</loc>').length-1,1);
});
test('Roirate anti-crisis release keeps the approved wording and publication date',async()=>{
 const banned=/спикер|выступил|эксперт|Прогресс|SFIT|[ёЁ—–]/;
 for(const lang of ['en','ru']){
  const base=lang==='en'?'press/':'ru/press/';
  const page=await read(base+'roirate-antikrizis-2026-11-13/index.html');
  const txt=await read(`assets/press/roirate-antikrizis-2026-11-13-${lang}.txt`);
  assert.match(page,/datetime="2026-11-13"/);
  assert.match(page,/datetime="2026-11-27"/);
  assert.match(page,/datePublished":"2026-11-27"/);
  assert.ok(page.includes(`/assets/press/roirate-antikrizis-2026-11-13-${lang}.txt`));
  assert.ok(page.includes('/assets/press/roirate-antikrizis-2026-11-13-01.jpg'));
  assert.ok(page.includes('Фото: Roirate')||page.includes('Photo: Roirate'));
  assert.doesNotMatch(page,banned);
  assert.doesNotMatch(txt,banned);
  assert.ok(txt.includes(lang==='ru'?'Дата публикации: 27 ноября 2026':'Publication date: 27 November 2026'));
 }
 const blog=await read('ru/blog/antikrizis-produkt-2026/index.html');
 const index=await read('ru/blog/index.html');
 assert.match(blog,/datetime="2026-11-27"/);
 assert.ok(blog.includes('/assets/press/roirate-antikrizis-2026-11-13-02.jpg'));
 assert.ok(blog.includes('Конференция «Антикризис 2026», 13 ноября 2026. Фото: Roirate'));
 assert.ok(index.includes('href="/ru/blog/antikrizis-produkt-2026/"'));
 assert.ok(index.includes('/assets/press/roirate-antikrizis-2026-11-13-01.jpg'));
 assert.doesNotMatch(blog,banned);
 assert.doesNotMatch(index,banned);
});
test('GSEA Russia 2025 VIP Jury release and blog post publish clean video, photos and metadata',async()=>{
 const banned=/спикер|выступил|эксперт|Прогресс|SFIT|[ёЁ—–]|90306601|657-37-30|edgefocus\.ru\/tasks\//;
 for(const lang of ['en','ru']){
  const base=lang==='en'?'press/':'ru/press/';
  const page=await read(base+'gsea-russia-2025-jury/index.html');
  const txt=await read(`assets/press/gsea-russia-2025-jury-${lang}.txt`);
  assert.match(page,/datetime="2025-02-05"/);
  assert.match(page,/datetime="2026-12-22"/);
  assert.match(page,/datePublished":"2026-12-22"/);
  assert.ok(page.includes('/assets/press/gsea-russia-2025-stage-web.mp4'));
  assert.ok(page.includes('/assets/press/gsea-russia-2025-stage-closeup.webp'));
  assert.ok(page.includes('/assets/press/gsea-russia-2025-jury-top-row.webp'));
  assert.ok(page.includes('/assets/press/gsea-russia-2025-stage-wide.webp'));
  assert.ok(page.includes('VideoObject'));
  assert.ok(page.includes(`/assets/press/gsea-russia-2025-jury-${lang}.txt`));
  assert.doesNotMatch(page,banned);
  assert.doesNotMatch(txt,banned);
 }
 const blog=await read('ru/blog/gsea-russia-2025-jury/index.html');
 const index=await read('ru/blog/index.html');
 assert.match(blog,/datetime="2026-12-22"/);
 assert.ok(blog.includes('/assets/press/gsea-russia-2025-stage-web.mp4'));
 assert.ok(blog.includes('/assets/press/gsea-russia-2025-jury-top-row.webp'));
 assert.ok(index.includes('href="/ru/blog/gsea-russia-2025-jury/"'));
 assert.doesNotMatch(blog,banned);
 assert.doesNotMatch(index,banned);
});
test('Credentials archive (EN and RU) publishes all 14 verified scans without private PII or USCIS receipt numbers',async()=>{
 const forbidden=/LIN2126751621|102724 0399369|657-37-30|777-52-12|996-66-66|500-10-60|06\/07\/1991|Леонтьев|edgefocus\.ru\/tasks\//;
 for(const path of ['credentials/index.html','ru/credentials/index.html']){
  const html=await read(path);
  for(const img of [
   'rospatent-2012-2012614073.webp','rospatent-2015-2015611343-protm-uvk.webp','rospatent-2015-2015611430-skr.webp',
   'gov-scholarship-order-874-2012.webp','umnik-2014-diploma.webp','young-entrepreneur-2014.webp',
   'young-entrepreneur-2015.webp','presidential-program-host-2014.webp','dvgups-2012-first-degree.webp',
   'togu-best-student-2012.webp','bit-2012-finalist.webp','hbs-online-core-2018.webp',
   'msc-honors-diploma-2014.webp','paper-2013-nodejs-pnu.webp'
  ])assert.ok(html.includes(`/assets/credentials/${img}`),`${path} missing ${img}`);
  assert.doesNotMatch(html,forbidden,`${path} leaked private identifier`);
 }
 const ru=await read('ru/credentials/index.html');
 assert.doesNotMatch(ru,/спикер|выступил|эксперт|Прогресс|SFIT|[ёЁ—–]/);
});
test('AI discovery (robots.txt, llms-full.txt) and IndexNow verification key are published cleanly',async()=>{
 const robots=await read('robots.txt');
 for(const bot of ['OAI-SearchBot','ChatGPT-User','PerplexityBot','Claude-SearchBot','Googlebot','Bingbot','Yandex'])assert.ok(robots.includes(`User-agent: ${bot}`),`robots missing ${bot}`);
 const full=await read('llms-full.txt');
 assert.match(full,/^# Timothy Ivaikin/);
 assert.ok(full.includes('https://ivaikin.com/credentials/'));
 assert.ok(full.includes('https://ivaikin.com/press/gsea-russia-2025-jury/'));
 assert.doesNotMatch(full,/LIN2126751621|102724 0399369|657-37-30|777-52-12|996-66-66|500-10-60|06\/07\/1991|SFIT/);
 const key=await read('e7a4c9f12b8d4036a5f0c812e4b7d931.txt');
 assert.equal(key.trim(),'e7a4c9f12b8d4036a5f0c812e4b7d931');
});
