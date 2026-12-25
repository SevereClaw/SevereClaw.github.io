// Собирает страницы программ (/<slug>/index.html) и sitemap.xml из tools/programs.js.
// Запуск из корня сайта: node tools/pages.js — и после любых правок в css/app.css или js/app.js тоже (обновит ?v=).
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), SITE = 'https://severeclaw.github.io/', GH = 'https://github.com/SevereClaw/';
const P = require('./programs.js');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ver = f => crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
const V = { css: ver('css/app.css'), js: ver('js/app.js') };
const THEME = { p3: '#071a4f', p4: '#ffe000', p5: '#0d0a0b', cyber: '#07090c', rose: '#140d12' };

const media = (p, [f, w, h, cap], lazy) => {
  const src = `../art/apps/${p.slug}/${f}`;
  return f.endsWith('.mp4')
    ? `<video src="${src}" poster="${src.replace('.mp4', '.webp')}" width="${w}" height="${h}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(p.name)}: ${esc(cap)}"></video>`
    : `<img src="${src}" width="${w}" height="${h}" alt="${esc(p.name)}: ${esc(cap)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`;
};

function page(p) {
  const url = SITE + p.slug + '/', rel = GH + p.repo + '/releases/latest', dl = p.file ? rel + '/download/' + p.file : rel;
  const [main, ...rest] = p.shots, title = p.soon ? `${p.name} — бесплатная программа для ${p.osLd}` : `${p.name} — скачать бесплатно для ${p.osLd.replace(/, ([^,]*)$/, ' и $1')}`;
  const ld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name, description: p.seo, url, ...(p.soon ? {} : { downloadUrl: rel }),
    operatingSystem: p.osLd, applicationCategory: 'UtilitiesApplication', image: `${SITE}art/apps/${p.slug}/og.jpg`, inLanguage: 'ru',
    author: { '@type': 'Person', name: 'SevereClaw', url: SITE }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB' } };
  const others = P.filter(x => x !== p);
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<!-- собрано из tools/programs.js: правь там и запусти node tools/pages.js -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.seo)}">
<meta name="author" content="SevereClaw">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="${THEME[p.look]}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SevereClaw">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.name)}">
<meta property="og:description" content="${esc(p.lead)}">
<meta property="og:image" content="${SITE}art/apps/${p.slug}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="ru_RU">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../art/icon-180.png">
<link rel="apple-touch-icon" href="../art/icon-180.png">
<link rel="preload" href="../fonts/oswald-600.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="../css/app.css?v=${V.css}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body class="${p.look}${main ? '' : ' plain'}" data-repo="${esc(p.repo)}"${p.soon ? ` data-soon="${dl}"` : ''}>
<header class="bar"><a class="home" href="../">SevereClaw</a><a href="../#projects">Все программы</a></header>
<main>
<section class="hero">
  <div class="say">
    <h1>${esc(p.name)}</h1>
    <p class="lead">${esc(p.lead)}</p>
    <div class="get">${p.soon ? `<a class="dl" href="${GH + p.repo}">Код на GitHub</a>` : `<a class="dl" href="${dl}">${p.get || (p.android ? 'Скачать для Windows' : 'Скачать')}</a>${p.android ? `<a class="alt" href="${p.android}">Для Android</a>` : ''}<a class="alt" href="${GH + p.repo}">Код на GitHub</a>`}</div>
    <p class="meta">Бесплатно. ${esc(p.os)}${p.size ? `, ${esc(p.size)}` : ''}<span id="ver"${p.soon ? '>. Релиза пока нет: выйдет — здесь появится кнопка «Скачать».' : ' hidden>'}</span></p>
  </div>${main ? `
  <figure class="main${main[2] > main[1] * 1.2 ? ' tall' : ''}">${media(p, main)}</figure>` : ''}
</section>
<section class="does">
  <h2>Что умеет</h2>
  <dl>${p.does.map(([h, t]) => `<div><dt>${esc(h)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
</section>${rest.length ? `
<section class="shots">
  <h2>Как выглядит</h2>
  <div class="gal${rest.length === 4 && !rest.some(s => s[2] > s[1] * 1.2) ? ' four' : ''}">${rest.map(s => `<figure class="${s[2] > s[1] * 1.2 ? 'tall' : ''}">${media(p, s, true)}<figcaption>${esc(s[3])}</figcaption></figure>`).join('')}</div>${p.demo ? `
  <p class="small">${esc(p.demo)}</p>` : ''}
</section>` : p.demo ? `
<p class="small lone">${esc(p.demo)}</p>` : ''}
<div class="two">
<section class="start">
  <h2>Как начать</h2>
  <ol>${p.start.map(s => `<li><div>${s.includes('<a ') ? s : esc(s)}</div></li>`).join('')}</ol>
  <p class="note">${p.note.includes('<a ') ? p.note : esc(p.note)}</p>
</section>
<div class="side">
<section class="news" id="news" hidden><h2>Что нового</h2><div></div></section>
<section class="revs">
  <h2>Отзывы</h2>
  <div id="revs"><p>Отзывов пока нет. Попробуй программу и напиши первым.</p></div>
  <a class="alt" href="../?review=${encodeURIComponent(p.repo)}#projects">Оставить отзыв</a>
</section>
</div>
</div>
<nav class="more" aria-label="Другие программы">
  <h2>Другие программы</h2>
  <ul>${others.map(o => `<li><a class="${o.look}" href="../${o.slug}/"><b>${esc(o.name)}</b></a></li>`).join('')}</ul>
</nav>
</main>
<footer><a href="../">severeclaw.github.io</a><a href="https://discord.gg/wXXveqKku5" rel="noopener">Discord-сервер</a><a href="${GH + p.repo}/issues" rel="noopener">Сообщить об ошибке</a></footer>
<dialog id="zoom" aria-label="Картинка крупно"><button type="button" aria-label="Закрыть">×</button><img alt=""></dialog>
<script src="../js/app.js?v=${V.js}"></script>
</body>
</html>
`;
}
for (const p of P) {
  for (const [f] of p.shots) if (!fs.existsSync(path.join(ROOT, 'art/apps', p.slug, f))) throw new Error(`Нет картинки art/apps/${p.slug}/${f}`);
  if (!fs.existsSync(path.join(ROOT, 'art/apps', p.slug, 'og.jpg'))) console.warn(`! нет обложки art/apps/${p.slug}/og.jpg`);
  fs.mkdirSync(path.join(ROOT, p.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, p.slug, 'index.html'), page(p));
}
const day = new Date().toLocaleDateString('sv-SE');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}</loc><lastmod>${day}</lastmod><changefreq>hourly</changefreq><priority>1.0</priority></url>
${P.map(p => `  <url><loc>${SITE}${p.slug}/</loc><lastmod>${day}</lastmod><priority>0.8</priority></url>`).join('\n')}
</urlset>
`);
console.log(`страниц: ${P.length}, css v=${V.css}, js v=${V.js}`);
