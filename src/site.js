(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const base = document.body.dataset.base, lang = document.documentElement.lang;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // Language: remember the choice and keep the same place (filters) in the other language.
  $$('.lang a').forEach(a => a.addEventListener('click', () => {
    try { localStorage.setItem('ia-lang', a.dataset.lang); } catch (e) {}
    a.href = a.pathname + location.search + location.hash;
  }));

  // Phone menu
  const burger = $('.burger'), nav = $('#nav');
  const menu = open => { burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); };
  burger.addEventListener('click', () => menu(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.top')) menu(false); });

  // Films open in a theatre window; YouTube loads only on click. Without a script the link opens YouTube.
  $$('[data-yt]').forEach(b => b.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !window.HTMLDialogElement) return;
    e.preventDefault();
    const d = document.createElement('dialog'), bar = document.createElement('div'), t = document.createElement('b'), x = document.createElement('button'), s = document.createElement('div'), f = document.createElement('iframe'), p = document.createElement('p'), a = document.createElement('a');
    d.className = 'theatre'; bar.className = 'bar'; s.className = 'screen'; p.className = 'small'; x.className = 'x'; x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', b.dataset.close);
    t.textContent = b.getAttribute('aria-label').replace(/^[^:]+: /, ''); d.setAttribute('aria-label', t.textContent);
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`; f.title = t.textContent;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
    a.href = b.href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = b.dataset.out; a.addEventListener('click', () => d.close());
    p.append(a); s.append(f); bar.append(t, x); d.append(bar, s, p); document.body.append(d);
    x.addEventListener('click', () => d.close());
    d.addEventListener('click', ev => { if (ev.target === d) d.close(); });
    d.addEventListener('close', () => { d.remove(); document.documentElement.style.overflow = ''; b.focus({ preventScroll: true }); });
    document.documentElement.style.overflow = 'hidden'; d.showModal();
  }));

  // Map points and cards light each other up
  const link = (from, to) => $$(from).forEach(a => {
    const twins = $$(to).filter(x => x.dataset.slug === a.dataset.slug);
    const set = on => twins.forEach(x => x.classList.toggle('hot', on));
    ['mouseenter', 'focus'].forEach(e => a.addEventListener(e, () => set(true)));
    ['mouseleave', 'blur'].forEach(e => a.addEventListener(e, () => set(false)));
  });
  if ($('.map a')) { link('.card', '.map a.pt'); link('.map a.pt', '.card'); }
  $$('.map a.pt').forEach(p => ['mouseenter', 'focus'].forEach(e => p.addEventListener(e, () => p.parentNode.lastChild !== p && e === 'mouseenter' && p.parentNode.append(p))));

  // Catalogue: search, type, region, order. The choice is kept in the address, so a filtered list can be shared.
  const cat = $('[data-catalog]');
  if (cat) {
    const grid = $('.grid', cat), cards = $$('.card', grid), chips = $$('[data-type]', cat), find = $('#fq', cat), sel = $('#fr', cat), sort = $('#fs', cat), more = $('[data-more]', cat), note = $('.note', cat), d = cat.dataset, q = new URLSearchParams(location.search), STEP = 24;
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/եւ/g, 'և').replace(/[-‐–’'`]/g, ' ').replace(/\s+/g, ' ').trim();
    const info = new Map(cards.map((c, i) => [c, { i, q: norm(c.dataset.q), name: $('h3', c).textContent, km: +c.dataset.km, at: c.dataset.at.split(',').map(Number), pt: $(`.pt[data-slug="${c.dataset.slug}"]`, cat), out: $('.km', c) }]));
    let type = chips.some(c => c.dataset.type === q.get('type')) ? q.get('type') : '', show = STEP, me = null;
    if ([...sel.options].some(o => o.value === q.get('region'))) sel.value = q.get('region');
    if (['near', 'az'].includes(q.get('sort'))) sort.value = q.get('sort'); else sort.value = 'top';
    find.value = q.get('q') || '';
    const far = c => { const [a, o] = info.get(c).at, r = Math.PI / 180, h = Math.sin((a - me[0]) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(me[0] * r) * Math.sin((o - me[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
    const order = () => {
      const by = { top: (a, b) => info.get(a).i - info.get(b).i, near: (a, b) => info.get(a).km - info.get(b).km, az: (a, b) => info.get(a).name.localeCompare(info.get(b).name, lang), me: (a, b) => far(a) - far(b) }[sort.value === 'me' && !me ? 'top' : sort.value];
      const mine = sort.value === 'me' && me;
      grid.append(...cards.sort(by));
      cards.forEach(c => { const o = info.get(c).out; if (o) o.textContent = d.km.replace('{n}', Math.max(1, Math.round(mine ? far(c) : info.get(c).km))); });
      note.textContent = mine ? d.noteme : d.note;
    };
    const apply = () => {
      const w = norm(find.value).split(' ').filter(Boolean); let n = 0;
      const mapped = new Set();
      cards.forEach(c => {
        const x = info.get(c), ok = (!type || c.dataset.types.split(' ').includes(type)) && (!sel.value || c.dataset.region === sel.value) && w.every(p => x.q.includes(p));
        c.hidden = !ok || n >= show; n += ok;
        if (ok) mapped.add(c.dataset.region);
        if (x.pt) { x.pt.classList.toggle('dim', !ok); ok ? x.pt.removeAttribute('tabindex') : x.pt.setAttribute('tabindex', '-1'); }
      });
      $('.pt.cap', cat).classList.toggle('dim', !mapped.has('yerevan'));
      chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.type === type));
      $('.count b', cat).textContent = d.count.replace('{a}', n).replace('{b}', cards.length);
      $('.nothing', cat).hidden = n > 0;
      more.parentNode.hidden = n <= show; more.firstElementChild.textContent = d.more.replace('{n}', Math.min(STEP, n - show));
      const s = new URLSearchParams(); if (w.length) s.set('q', find.value.trim()); if (type) s.set('type', type); if (sel.value) s.set('region', sel.value); if (['near', 'az'].includes(sort.value)) s.set('sort', sort.value);
      history.replaceState(null, '', location.pathname + (s.toString() ? '?' + s : '') + location.hash);
    };
    const fresh = () => { show = STEP; apply(); };
    chips.forEach(c => c.addEventListener('click', () => { type = c.dataset.type; fresh(); }));
    find.addEventListener('input', fresh); sel.addEventListener('change', fresh);
    sort.addEventListener('change', () => {
      if (sort.value !== 'me' || me) { order(); fresh(); return; }
      const no = () => { sort.value = 'top'; order(); fresh(); note.textContent = d.geono; };
      if (!navigator.geolocation) return no();
      navigator.geolocation.getCurrentPosition(p => { me = [p.coords.latitude, p.coords.longitude]; if (sort.value === 'me') { order(); fresh(); } }, no, { timeout: 10000, maximumAge: 300000 });
    });
    more.addEventListener('click', () => { const next = show; show += STEP; apply(); cards.filter(c => !c.hidden)[next]?.focus(); });
    $('.pt.cap', cat).addEventListener('click', e => { e.preventDefault(); sel.value = sel.value === 'yerevan' ? '' : 'yerevan'; fresh(); });
    $('[data-reset]', cat).addEventListener('click', () => { type = ''; sel.value = ''; find.value = ''; fresh(); find.focus(); });
    order(); apply();
    if (q.toString() && !location.hash) cat.scrollIntoView();
  }

  // Surname search. `plain` compares spellings; `sound` also joins Eastern and Western Armenian,
  // Russian and Latin spellings (Petrosyan / Bedrosian), and is used only for "did you mean".
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ё/g, 'е').replace(/եւ/g, 'և').replace(/եան$/, 'յան').replace(/[^\p{L}]/gu, '');
  const pairs = { 'ու': 'u', 'և': 'ev', 'ա': 'a', 'բ': 'p', 'գ': 'k', 'դ': 't', 'ե': 'e', 'զ': 's', 'է': 'e', 'ը': '', 'թ': 't', 'ժ': 'j', 'ի': 'i', 'լ': 'l', 'խ': 'h', 'ծ': 'c', 'կ': 'k', 'հ': 'h', 'ձ': 'c', 'ղ': 'k', 'ճ': 'j', 'մ': 'm', 'յ': 'i', 'ն': 'n', 'շ': 'j', 'ո': 'o', 'չ': 'j', 'պ': 'p', 'ջ': 'j', 'ռ': 'r', 'ս': 's', 'վ': 'v', 'տ': 't', 'ր': 'r', 'ց': 'c', 'փ': 'p', 'ք': 'k', 'օ': 'o', 'ֆ': 'f',
    'а': 'a', 'б': 'p', 'в': 'v', 'г': 'k', 'д': 't', 'е': 'e', 'ж': 'j', 'з': 's', 'и': 'i', 'й': 'i', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'c', 'ч': 'j', 'ш': 'j', 'щ': 'j', 'ы': 'i', 'э': 'e', 'ю': 'iu', 'я': 'ia', 'ь': '', 'ъ': '' };
  const latin = s => s.replace(/tch|dj|ch|sh|zh/g, 'j').replace(/ts|dz/g, 'c').replace(/gh|g|q/g, 'k').replace(/kh|x/g, 'h').replace(/ou/g, 'u').replace(/b/g, 'p').replace(/d/g, 't').replace(/z/g, 's').replace(/w/g, 'v').replace(/y/g, 'i');
  const sound = s => { s = plain(s); s = /[a-z]/.test(s) ? latin(s) : s.replace(/ու/g, 'u').replace(/./gu, c => pairs[c] ?? c); return s.replace(/(i?an)(c|ts)?$/, 'an').replace(/(.)\1+/g, '$1'); };
  const dist = (a, b) => { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let d = r[0]; r[0] = i; for (let j = 1; j <= b.length; j++) { const t = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, d + (a[i - 1] !== b[j - 1])); d = t; } } return r[b.length]; };
  let index;
  const load = () => index ||= fetch(base + '/assets/surnames.json').then(r => { if (!r.ok) throw r; return r.json(); }).then(l => l.map(([id, hy, ru, en, alt]) => {
    const all = [hy, ru, en, ...alt]; return { id, show: { hy, ru, en }[lang], keys: new Set(all.map(plain)), sounds: [...new Set(all.map(sound))] };
  }));
  const pageOf = id => `${base}${lang === 'hy' ? '' : '/' + lang}/surname/${id}/`;
  $$('[data-surname]').forEach(form => {
    const input = $('input', form), out = $('.answer', form), d = form.dataset;
    const say = (t, tag = 'p') => { const e = document.createElement(tag); e.textContent = t; out.append(e); return e; };
    input.addEventListener('focus', () => load().catch(() => { index = null; }), { once: true });
    form.addEventListener('submit', async e => {
      e.preventDefault(); out.replaceChildren();
      const raw = input.value.trim(), k = plain(raw);
      if (!k) { say(d.empty); input.focus(); return; }
      let list; try { list = await load(); } catch { index = null; location.href = form.action; return; }
      const hit = list.find(x => x.keys.has(k));
      if (hit) { location.href = pageOf(hit.id); return; }
      const s = sound(raw);
      const near = list.map(x => [x, Math.min(...x.sounds.map(y => dist(s, y)))]).filter(([, n]) => n <= (s.length > 7 ? 2 : 1)).sort((a, b) => a[1] - b[1]).filter(([, n], i, all) => n === all[0][1]).slice(0, 3);
      say(d.none.replace('{q}', raw));
      if (near.length) { const p = say(d.similar + ' '); near.forEach(([x], i) => { if (i) p.append(', '); const a = document.createElement('a'); a.href = pageOf(x.id); a.textContent = x.show; p.append(a); }); }
      say(d.none2);
    });
  });

  // Gold card for one surname
  const box = $('[data-card]');
  if (box) {
    const c = JSON.parse(box.dataset.card), cv = $('canvas', box), g = cv.getContext('2d'), note = $('p[aria-live]', box), W = 1080, H = 1350;
    const serif = 'Disp, serif', sans = 'Body, sans-serif';
    const metal = (y, h) => { const m = g.createLinearGradient(0, y, 0, y + h); [[0, '#fff0bd'], [.3, '#f3c256'], [.6, '#d18d1e'], [.84, '#f0b94a'], [1, '#9a5f14']].forEach(([a, b]) => m.addColorStop(a, b)); return m; };
    const fit = (t, size, max, w, f) => { do { g.font = `${w} ${size}px ${f}`; } while (g.measureText(t).width > max && (size -= 2) > 20); return size; };
    const lines = (t, max) => { const o = ['']; t.split(' ').forEach(w => { const n = (o.at(-1) + ' ' + w).trim(); g.measureText(n).width > max && o.at(-1) ? o.push(w) : o[o.length - 1] = n; }); return o; };
    const ornament = (y, dir) => { g.beginPath(); [[-300, 26], [-62, 26], [-62, 13], [-40, 13], [-40, 0], [40, 0], [40, 13], [62, 13], [62, 26], [300, 26]].forEach(([x, v], i) => g[i ? 'lineTo' : 'moveTo'](W / 2 + x, y + dir * v)); g.lineWidth = 5; g.strokeStyle = '#e5a82f'; g.stroke(); };
    const draw = img => {
      const bg = g.createRadialGradient(W / 2, 430, 60, W / 2, 620, 900); bg.addColorStop(0, '#3a1f08'); bg.addColorStop(.55, '#150a04'); bg.addColorStop(1, '#080402');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.strokeStyle = metal(40, H - 80); g.lineWidth = 6; g.strokeRect(43, 43, W - 86, H - 86); g.lineWidth = 2; g.strokeRect(58, 58, W - 116, H - 116);
      { const w = 330, h = w * img.height / img.width; g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 30; g.shadowOffsetY = 12; g.drawImage(img, (W - w) / 2, 275 - h / 2, w, h); g.shadowColor = 'transparent'; g.shadowBlur = g.shadowOffsetY = 0; }
      g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      ornament(520, 1);
      g.fillStyle = '#bda98a'; g.font = `600 30px ${sans}`; g.letterSpacing = '6px'; g.fillText(c.kicker, W / 2 + 3, 618); g.letterSpacing = '0px';
      const s = fit(c.name, 132, 880, 700, serif); g.fillStyle = metal(770 - s * .8, s); g.fillText(c.name, W / 2, 770);
      fit(c.sub, 36, 860, 400, sans); g.fillStyle = '#e2dcd0'; g.fillText(c.sub, W / 2, 838);
      g.font = `500 54px ${serif}`; let L = lines(c.mean, 820); g.fillStyle = '#ffe6a3'; const y0 = 990 - (L.length - 1) * 36; L.forEach((t, i) => g.fillText(t, W / 2, y0 + i * 72));
      ornament(1150, -1);
      g.fillStyle = '#e5a82f'; g.font = '700 38px Cinzel, serif'; g.letterSpacing = '5px'; g.fillText('INSIDE ARMENIA', W / 2 + 2, 1222); g.letterSpacing = '0px';
      g.fillStyle = '#bda98a'; g.font = `400 28px ${sans}`; g.fillText(c.host, W / 2, 1266);
    };
    const im = new Image(); im.src = base + '/assets/img/brand/ia-480.webp';
    const sample = c.name + c.sub + c.mean + c.kicker + 'Aa';
    const ready = Promise.all([im.decode(), ...['700 60px Disp', '500 54px Disp', '400 30px Body', '600 30px Body'].map(f => document.fonts.load(f, sample)), document.fonts.load('700 38px Cinzel', 'INSIDE')]).then(() => draw(im));
    const blob = () => ready.then(() => new Promise(r => cv.toBlob(r, 'image/png')));
    const url = location.origin + location.pathname, file = `inside-armenia-${c.id}.png`;
    const save = async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(await blob()); a.download = file; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
    const copy = async () => { try { await navigator.clipboard.writeText(url); note.textContent = c.copied; } catch { note.textContent = url; } };
    $('[data-save]', box).addEventListener('click', save);
    $('[data-copy]', box).addEventListener('click', copy);
    const share = $('[data-share]', box);
    if (!navigator.share) share.remove();
    else share.addEventListener('click', async () => {
      const f = new File([await blob()], file, { type: 'image/png' }), data = { title: `${c.name}: ${c.mean}`, text: `${c.name}: ${c.mean}`, url };
      if (navigator.canShare?.({ files: [f] })) data.files = [f];
      try { await navigator.share(data); } catch (e) { if (e.name !== 'AbortError') copy(); }
    });
  }

  // Gold dust behind the logo: light, stops off screen and with reduced motion
  $$('.dust').forEach(cv => {
    if (calm.matches) return;
    const g = cv.getContext('2d'); let w, h, on = false, raf, P = [];
    const size = () => { const r = Math.min(devicePixelRatio, 1.5); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); P = Array.from({ length: Math.min(60, w / 18) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.5 + .4, v: Math.random() * .28 + .07, a: Math.random() * 6 })); };
    const tick = () => { g.clearRect(0, 0, w, h); P.forEach(p => { p.y -= p.v; p.a += .012; p.x += Math.sin(p.a) * .16; if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; } g.globalAlpha = .28 + .42 * Math.abs(Math.sin(p.a)); g.fillStyle = '#ffcf6b'; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }); raf = on && requestAnimationFrame(tick); };
    size(); addEventListener('resize', size);
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting && !calm.matches; if (on && !was) tick(); }).observe(cv);
  });
})();
