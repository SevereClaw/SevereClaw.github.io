/* Страница программы: версия, скачивания, «что нового» и отзывы — из тех же файлов бота, что и главная.
   Не загрузилось — страница и так полная, просто без этих строк. */
(() => {
  const USER = 'SevereClaw', repo = document.body.dataset.repo.toLowerCase(), $ = id => document.getElementById(id);
  const plural = (n, a, b, c) => n%10===1 && n%100!==11 ? a : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? b : c;
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const day = t => new Date(t).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  const get = k => { try { return localStorage.getItem(k); } catch(e){ return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch(e){} };
  const json = u => fetch(u, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);

  async function load(){
    let id = get('presenceGist');                                  // главная уже нашла gist бота — берём оттуда
    if (!id){
      const list = await json(`https://api.github.com/users/${USER}/gists?per_page=100`);
      const g = (list || []).filter(x => x.files && x.files['presence.json']).sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))[0];
      if (!g) return; id = g.id; set('presenceGist', id);
    }
    const raw = f => json(`https://gist.githubusercontent.com/${USER}/${id}/raw/${f}?t=${Date.now()}`);
    let [act, rev] = await Promise.all([raw('activity.json'), raw('reviews.json')]);
    if (!act){                                                     // прямая ссылка не открылась — через API
      const g = await json(`https://api.github.com/gists/${id}`), f = (g && g.files) || {};
      try { act = JSON.parse(f['activity.json'].content); rev = JSON.parse(f['reviews.json'].content); } catch(e){}
    }
    const p = Object.entries((act && act.programs) || {}).find(([k]) => k.toLowerCase() === repo);
    if (p) release(p[1]);
    reviews(((rev && rev.reviews) || []).filter(r => String(r.repo).toLowerCase() === repo));
  }
  function release(x){
    const soon = document.body.dataset.soon;
    if (x.tag && soon){                                            // первый релиз вышел — вместо кода кнопка «Скачать»
      const a = document.querySelector('.dl'), code = el('a', 'Код на GitHub', 'alt'); code.href = a.href;
      a.href = soon; a.textContent = 'Скачать'; a.after(code);
    }
    if (x.tag){
      const n = +x.downloads || 0;
      $('ver').textContent = `. Версия ${x.tag} от ${day(x.at)}` + (n >= 10 ? `, ${n.toLocaleString('ru-RU')} ${plural(n, 'скачивание', 'скачивания', 'скачиваний')}` : '') + '.';
      $('ver').hidden = false;
    }
    const notes = (x.notes || []).filter(t => t && !/^(как установить|уже стоит|скачай|сборка из [0-9a-f]{6})/i.test(t));   // установка описана выше
    if (!notes.length) return;
    const ul = el('ul'); notes.forEach(t => ul.append(el('li', t)));
    $('news').querySelector('div').replaceChildren(ul); $('news').hidden = false;
  }
  function reviews(list){
    if (!list.length) return;
    $('revs').replaceChildren(...list.map(r => { const a = el('article'), n = Math.max(1, Math.min(5, Math.round(+r.stars || 0)));
      const s = el('span', '★'.repeat(n) + '☆'.repeat(5 - n), 'stars'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', `${n} из 5`);
      a.append(s, el('b', r.name || 'Гость'), el('p', r.text)); if (r.reply) a.append(el('p', 'SevereClaw: ' + (r.reply.text || r.reply), 'reply')); return a; }));
  }
  load();

  // картинку можно открыть крупно; клик мимо, Esc или крестик — закрыть
  const z = $('zoom'), big = z.querySelector('img');
  document.querySelectorAll('.main img,.gal img').forEach(i => {
    i.tabIndex = 0; i.setAttribute('role', 'button');
    const open = () => { big.src = i.src; big.alt = i.alt; z.showModal(); };
    i.onclick = open; i.onkeydown = e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } };
  });
  z.onclick = () => z.close();
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) document.querySelectorAll('video').forEach(v => { v.autoplay = false; v.pause(); v.controls = true; });
})();
