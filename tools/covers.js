// Обложки программ в art/apps/<slug>/: og.jpg (1200×630, для ссылок) и card.jpg (800×420, для карточек на главной, без текста).
// Нужен playwright: node tools/covers.js [slug …]. Снимает верх готовой страницы, поэтому сначала node tools/pages.js.
'use strict';
const path = require('path'), http = require('http'), fs = require('fs'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), only = process.argv.slice(2);
const TYPE = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff': 'font/woff' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await Promise.all(require('./programs.js').filter(p => !only.length || only.includes(p.slug)).map(async p => {
    const g = await c.newPage(); await g.route(/github|googleapis/, r => r.abort());
    await g.goto(`http://localhost:${srv.address().port}/${p.slug}/`);
    await g.addStyleTag({ content: `.bar,.get,.meta,main>:not(.hero){display:none!important}.hero{height:630px!important;padding:40px 64px!important;grid-template-columns:${p.shots.length ? '5fr 6fr' : '1fr'}!important;gap:44px!important}
      .hero::before{inset:0!important}h1{font-size:${p.shots.length ? 74 : 150}px!important}.lead{font-size:${p.shots.length ? 27 : 34}px!important;max-width:24em!important}.main.tall{width:390px!important}` });
    await g.evaluate(() => { document.querySelectorAll('video').forEach(v => { const i = new Image(); i.src = v.poster; v.replaceWith(i); }); return Promise.all([document.fonts.ready, ...[...document.images].filter(i => i.src).map(i => i.decode().catch(() => {}))]); });
    await g.screenshot({ path: path.join(ROOT, 'art/apps', p.slug, 'og.jpg'), type: 'jpeg', quality: 86 });
    await g.setViewportSize({ width: 800, height: 420 });
    await g.addStyleTag({ content: p.shots.length
      ? `.say{display:none!important}.hero{height:420px!important;padding:0!important;grid-template-columns:1fr!important}.hero::before{top:0!important;height:auto!important;clip-path:polygon(62% 0,100% 0,100% 100%,38% 100%)!important}.main{width:${p.shots[0][2] < p.shots[0][1] / 2 ? 640 : 560}px!important;justify-self:center}.main.tall{width:400px!important;align-self:start;margin-top:26px!important}${p.shots[0][2] > p.shots[0][1] * .75 ? '.main{align-self:start;margin-top:26px!important}' : ''}`
      : '.hero::before{top:0!important;height:auto!important;clip-path:polygon(88% 0,100% 0,100% 100%,76% 100%)!important}.lead{display:none!important}.hero{height:420px!important;padding:0 48px!important}h1{font-size:96px!important}' });
    await g.screenshot({ path: path.join(ROOT, 'art/apps', p.slug, 'card.jpg'), type: 'jpeg', quality: 84 }); await g.close();
  }));
  await b.close(); srv.close();
});
