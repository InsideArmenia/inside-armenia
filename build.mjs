// Static site generator, no dependencies. Usage: node build.mjs  ->  dist/
import { legal, updated } from './src/data/legal.mjs';
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sights as main } from './src/data/sights.mjs';
import { more } from './src/data/sights-more.mjs';
import { routes, must } from './src/data/routes.mjs';
import { films as listed, hidden } from './src/data/films.mjs';
import { sync } from './sync-youtube.mjs';
import { surnames } from './src/data/surnames.mjs';
import { langs, langNames, langShort, regions, types, t as T } from './src/i18n.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const read = f => readFileSync(join(root, f), 'utf8');
const cfg = JSON.parse(read('config.json'));
const photos = JSON.parse(read('src/data/photos.json'));
const map = JSON.parse(read('src/data/map.json'));
const dist = join(root, 'dist');
if (!process.argv.includes('--offline')) await sync();
// Newest first: films found on YouTube by themselves, then the ones listed by hand.
const auto = existsSync(join(root, 'src/data/films-auto.json')) ? JSON.parse(read('src/data/films-auto.json')) : [];
const films = [...auto.filter(f => !hidden.includes(f.id) && !listed.some(x => x.id === f.id)).map(f => ({ ...f, ru: f.hy, en: f.hy, foreign: true })), ...listed];
// Straight-line kilometres.
const R = Math.PI / 180, km = (a, b) => 12742 * Math.asin(Math.sqrt(Math.sin((b.lat - a.lat) * R / 2) ** 2 + Math.cos(a.lat * R) * Math.cos(b.lat * R) * Math.sin((b.lon - a.lon) * R / 2) ** 2));
const centre = { lat: 40.1777, lon: 44.5126 };
const top = s => { const i = must.indexOf(s.slug); return i < 0 ? 999 : i; };
const sights = [...main, ...more].map(s => ({ ...s, km: Math.round(km(centre, s)) })).sort((a, b) => top(a) - top(b) || a.km - b.km);
const bySlug = Object.fromEntries(sights.map(s => [s.slug, s]));
[...must, ...routes.flatMap(x => x.stops)].forEach(x => { if (!bySlug[x]) throw new Error('unknown place: ' + x); });
// On GitHub the real address comes from the workflow, so the same files work on the free address and on the own domain.
const base = (process.env.BASE_PATH ?? cfg.basePath).replace(/\/$/, '');
const site = (process.env.SITE_ORIGIN || cfg.siteUrl).replace(/\/$/, '');
// Any address but the final domain is a trial one: search engines are asked not to list it.
const trial = site !== cfg.siteUrl.replace(/\/$/, '');

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
const li = l => langs.indexOf(l);
const url = (l, p) => base + (l === 'hy' ? '' : '/' + l) + p;         // Armenian lives at the root
const ver = f => createHash('md5').update(readFileSync(join(root, f))).digest('hex').slice(0, 8);
const asset = p => base + '/assets/' + p;
const css = `${asset('site.css')}?v=${ver('src/site.css')}`, js = `${asset('site.js')}?v=${ver('src/site.js')}`;
const pages = [];
const ext = 'target="_blank" rel="noopener"';

const step = '<svg class="step" viewBox="0 0 360 44" aria-hidden="true"><path d="M0 41 136 38V28H148V17H160V6H200V17H212V28H224V38L360 41 224 43H219V33H207V22H195V11H165V22H153V33H141V43Z"/></svg>';
const icon = {
  yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.900.5A3 3 0 0 0 2 8.200 31 31 0 0 0 1.600 12 31 31 0 0 0 2 15.800a3 3 0 0 0 2.100 2.100c1.900.5 7.900.5 7.900.5s6 0 7.900-.5a3 3 0 0 0 2.100-2.100 31 31 0 0 0 .4-3.800 31 31 0 0 0-.4-3.800ZM10 15V9l5.200 3Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 2.500h9a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3ZM12 7.300a4.700 4.700 0 1 1 0 9.400 4.700 4.700 0 0 1 0-9.400Zm0 2a2.700 2.700 0 1 0 0 5.400 2.700 2.700 0 0 0 0-5.400ZM17 5.900a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200Z"/></svg>',
  tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 2.500h-3.200v13a2.600 2.600 0 1 1-2.600-2.600c.3 0 .5 0 .8.100V9.700a6 6 0 1 0 5 5.900V9a7.400 7.400 0 0 0 4.300 1.400V7.200A4.300 4.300 0 0 1 16 2.500Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.500 3a7.500 7.500 0 1 0 4.700 13.300l4.800 4.800 1.400-1.400-4.800-4.800A7.500 7.500 0 0 0 10.500 3Zm0 2a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11Z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 5.200v13.600a.8.8 0 0 0 1.200.7l10.600-6.800a.8.8 0 0 0 0-1.400L9.700 4.500a.8.8 0 0 0-1.200.7Z"/></svg>'
};
const btn = (href, label, cls = '', attr = '') => `<a class="btn ${cls}" href="${href}" ${attr}><span>${label}</span></a>`;
const wordmark = '<span class="wm"><b>INSIDE</b> <i>ARMENIA</i></span>';

const nets = [['yt', 'YouTube', '@InsideArmenia', cfg.youtube], ['ig', 'Instagram', '@inside_armenian', cfg.instagram], ['tt', 'TikTok', '@inside_armenian', cfg.tiktok]];
const arrow = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.500 6.500 18 12l-5.500 5.500"/></svg>';
const socials = l => { const s = T[l].social;
  return `<section class="socials" id="social" aria-labelledby="soc-h"><div class="wrap">${step}<h2 id="soc-h">${s.h}</h2><p>${s.p}</p><div class="socgrid">${nets.map(([k, name, handle, href]) => `<a class="soc" href="${href}" ${ext}><span class="tile">${icon[k]}</span><span class="tx"><b>${name}</b><em>${handle}</em><span>${s[k]}</span></span><span class="go"><span>${s[k + 'Go']}</span>${arrow}</span></a>`).join('')}</div></div></section>`; };

const flist = (l, items, path) => `<ul>${items.map(([p, name]) => `<li><a href="${url(l, p)}"${p === path ? ' aria-current="page"' : ''}>${name}</a></li>`).join('')}</ul>`;
function page(l, path, { title, desc, body, active, image, type = 'website', ld, noindex }) {
  const t = T[l], u = url(l, path);
  const links = [['sights', '/sights/'], ['films', '/films/'], ['surname', '/surname/'], ['game', '/game/']];
  const nav = links.map(([k, p]) => `<a href="${url(l, p)}"${active === k ? ' aria-current="page"' : ''}>${t.nav[k]}</a>`).join('');
  const sw = langs.map(x => `<a href="${url(x, noindex ? "/" : path)}" hreflang="${x}" lang="${x}" data-lang="${x}"${x === l ? ' aria-current="true"' : ''} aria-label="${langNames[x]}">${langShort[x]}</a>`).join('');
  const alts = noindex ? '<meta name="robots" content="noindex">' : (trial ? '<meta name="robots" content="noindex">\n' : '') + `<link rel="canonical" href="${site + u}">\n` +
    langs.map(x => `<link rel="alternate" hreflang="${x}" href="${site + url(x, path)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${site + url('hy', path)}">`;
  const img = site + asset(image || 'img/brand/og.jpg');
  const html = `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${alts}
<meta property="og:site_name" content="Inside Armenia">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${site + u}">
<meta property="og:image" content="${img}">
<meta property="og:locale" content="${{ hy: 'hy_AM', ru: 'ru_RU', en: 'en_US' }[l]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#080402">
<link rel="icon" href="${asset('favicon.ico')}" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="${asset('img/brand/icon-192.png')}">
<link rel="apple-touch-icon" href="${asset('img/brand/apple-touch-icon.png')}">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${asset('fonts/' + { hy: 'notoserifarmenian-armenian', ru: 'notoserifdisplay-cyrillic', en: 'notoserifdisplay-latin' }[l] + '.woff2')}">
<link rel="stylesheet" href="${css}">
<script>document.documentElement.classList.add('js');${path === '/' && l === 'hy' ? `try{var s=localStorage.getItem('ia-lang');if((s==='ru'||s==='en')&&document.referrer.indexOf(location.origin)!==0)location.replace('${base}/'+s+'/')}catch(e){}` : ''}</script>
<script src="${js}" defer></script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body data-base="${base}" data-page="${active || ''}">
<a class="skip" href="#main">${t.skip}</a>
<header class="top"><div class="wrap">
<a class="brand" href="${url(l, '/')}" aria-label="Inside Armenia. ${t.nav.home}"><img src="${asset('img/brand/seal-152.webp')}" width="38" height="38" alt="">${wordmark}</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t.menu}"><i></i></button>
<nav id="nav" aria-label="${t.menu}">${nav}</nav>
<div class="lang" role="group" aria-label="${t.langLabel}">${sw}</div>
</div></header>
<main id="main" tabindex="-1">
${body}
</main>
${socials(l)}
<footer><div class="wrap">
<div class="foot"><div class="fabout"><a class="brand" href="${url(l, '/')}" aria-label="Inside Armenia">${wordmark}</a><p>${legal[l].about}</p></div>
<nav aria-labelledby="f-site"><h2 id="f-site">${legal[l].cols.site}</h2>${flist(l, links.map(([k, p]) => [p, t.nav[k]]), path)}</nav>
<nav aria-labelledby="f-info"><h2 id="f-info">${legal[l].cols.info}</h2>${flist(l, [['/privacy/', legal[l].privacy], ['/terms/', legal[l].terms], ['/credits/', t.nav.credits]], path)}</nav></div>
<p class="copy"><span>© ${updated.slice(0, 4)} Inside Armenia</span><span>${legal[l].rights}</span></p>
</div></footer>
</body>
</html>`;
  const file = join(dist, path === '/404' ? '404.html' : (u.slice(base.length) + 'index.html'));
  put(file, html);
  if (!noindex) pages.push([l, path]);
}

const lic = p => p.licenseUrl ? `<a href="${esc(p.licenseUrl)}" ${ext}>${p.license}</a>` : p.license;
const imgTag = (slug, alt, { small, eager } = {}) => {
  const f = `img/sights/${slug}`;
  return `<img src="${asset(f + (small ? '-s' : '') + '.webp')}" ${small ? '' : `srcset="${asset(f + '-s.webp')} 640w, ${asset(f + '.webp')} 1600w" sizes="100vw"`} width="${small ? 640 : 1600}" height="${small ? 427 : 900}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.800 2.800 5.900 6.400.8-4.700 4.500 1.200 6.400L12 17.300l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.8Z"/></svg>';
const sightCard = (s, l, { dist, cat } = {}) => `<a class="card" href="${url(l, `/sights/${s.slug}/`)}" data-slug="${s.slug}"${cat ? ` data-region="${s.region}" data-types="${s.types.join(' ')}${top(s) < 999 ? ' must' : ''}" data-km="${s.km}" data-at="${s.lat.toFixed(4)},${s.lon.toFixed(4)}" data-q="${esc([...Object.values(s.name), ...regions[s.region]].join(' ').toLowerCase())}"` : ''}>
<div class="pic">${imgTag(s.slug, '', { small: true })}${top(s) < 999 ? `<span class="star" title="${T[l].sights.must}">${star}</span>` : ''}</div><h3>${s.name[l]}</h3><p class="meta">${regions[s.region][li(l)]}${s.region === 'yerevan' && dist === undefined ? '' : ` · <span class="km">${fill(T[l].sights.km, { n: Math.max(1, Math.round(dist ?? s.km)) })}</span>`}</p>${cat ? `<p class="line">${s.lead[l]}</p>` : ''}</a>`;
const gmaps = 'https://www.google.com/maps/', at = s => `${s.lat},${s.lon}`;
const routeUrl = r => { const st = r.stops.map(x => bySlug[x]), way = st.slice(0, -1).map(at); const from = r.days ? '40.1777,44.5126' : way.shift(); return `${gmaps}dir/?api=1&origin=${from}&destination=${at(st.at(-1))}&waypoints=${encodeURIComponent(way.join('|'))}&travelmode=${r.days ? 'driving' : 'walking'}`; };
const routeCard = (r, l) => { const s = T[l].sights; return `<article class="route"><div class="pic">${imgTag(r.pic, '', { small: true })}<span class="tag">${[s.walk, s.day1, s.day2][r.days]}</span></div><div class="in"><h3>${r.name[l]}</h3><ol>${r.stops.map(x => `<li><a href="${url(l, `/sights/${x}/`)}">${bySlug[x].name[l]}</a></li>`).join('')}</ol><a class="go" href="${esc(routeUrl(r))}" ${ext} aria-label="${esc(s.openRoute + ': ' + r.name[l])}">${s.openRoute}</a></div></article>`; };

const P = s => [((s.lon - map.proj.lon0) * map.proj.kx).toFixed(1), ((map.proj.lat1 - s.lat) * map.proj.ky).toFixed(1)];
// Yerevan is one point on the map; the other points are gently pushed apart so that each can be clicked.
const spots = (() => {
  const a = sights.filter(s => s.region !== 'yerevan').map(s => { const [x, y] = P(s).map(Number); return { s, x, y, x0: x, y0: y }; });
  const cap = { x: +P(centre)[0], y: +P(centre)[1] };
  for (let n = 0; n < 120; n++) {
    a.forEach((p, i) => { a.slice(i + 1).forEach(q => { let dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || .01; if (d < 16) { if (d < .1) { dx = Math.cos(i); dy = Math.sin(i); d = 1; } const f = (16 - Math.min(d, 16)) / d / 2; p.x -= dx * f; p.y -= dy * f; q.x += dx * f; q.y += dy * f; } });
      const dx = p.x - cap.x, dy = p.y - cap.y, d = Math.hypot(dx, dy) || .01; if (d < 27) { p.x += dx / d * (27 - d); p.y += dy / d * (27 - d); }
      p.x += (p.x0 - p.x) * .02; p.y += (p.y0 - p.y) * .02; }); }
  return { a, cap };
})();
function mapSvg(l, only) {
  const dot = (x, y, r) => `<circle class="hit" cx="${x}" cy="${y}" r="${r * 1.700}"/><circle class="halo" cx="${x}" cy="${y}" r="${r * 1.900}"/><circle class="dot" cx="${x}" cy="${y}" r="${r}"/>`;
  const label = (x, y, name) => { const right = x > 400; return `<text x="${(x + (right ? -16 : 16)).toFixed(1)}" y="${(y + 8).toFixed(1)}" text-anchor="${right ? 'end' : 'start'}">${esc(name)}</text>`; };
  let dots;
  if (only) dots = `<g class="pt on">${dot(...P(bySlug[only]), 10)}</g>`;
  else {
    const { a, cap } = spots, cx = cap.x.toFixed(1), cy = cap.y.toFixed(1), n = sights.filter(s => s.region === 'yerevan').length;
    dots = a.map(({ s, x, y }) => `<a class="pt${top(s) < 999 ? ' main' : ''}" href="${url(l, `/sights/${s.slug}/`)}" data-slug="${s.slug}" data-region="${s.region}" aria-label="${esc(s.name[l])}">${dot(x.toFixed(1), y.toFixed(1), top(s) < 999 ? 7 : 5.200)}${label(x, y, s.name[l])}</a>`).join('')
      + `<a class="pt cap" href="${url(l, '/sights/')}?region=yerevan" data-region="yerevan" aria-label="${regions.yerevan[li(l)]}: ${n}"><circle class="halo" cx="${cx}" cy="${cy}" r="23"/><circle class="dot" cx="${cx}" cy="${cy}" r="17"/><text class="n" x="${cx}" y="${(+cy + 6.500).toFixed(1)}" text-anchor="middle">${n}</text>${label(cap.x + 14, cap.y, regions.yerevan[li(l)])}</a>`;
  }
  return `<svg class="map" viewBox="0 0 745 760" ${only ? 'aria-hidden="true"' : `role="group" aria-label="${T[l].sights.map}"`}><path class="land" d="${map.country}"/><g class="prov">${map.provinces.map(d => `<path d="${d}"/>`).join('')}</g><path class="lake" d="${map.sevan}"/>${dots}</svg>`;
}
const webp = new Set(readdirSync(join(root, 'assets/img/films')).filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5)));
const coverOf = f => asset(`img/films/${f.id}.${webp.has(f.id) ? 'webp' : 'jpg'}`);
const filmTitle = (f, l) => { const [a, b] = f[l].split(' | '); return `${f.foreign && l !== 'hy' ? '<span lang="hy">' : ''}${esc(a)}${b ? `<small>${esc(b)}</small>` : ''}${f.foreign && l !== 'hy' ? '</span>' : ''}`; };
const player = (f, l, eager) => `<a class="pic play" href="https://www.youtube.com/watch?v=${f.id}" ${ext} data-yt="${f.id}" data-close="${T[l].films.close}" data-out="${T[l].films.yt}" aria-label="${T[l].films.play}: ${esc(f[l])}"><img src="${coverOf(f)}" width="1280" height="720" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><span class="disc">${icon.play}</span>${f.time ? `<time>${f.time}</time>` : ''}</a>`;
const filmCard = (f, l, big) => `<article class="film${big ? ' big' : ''}">${player(f, l)}<h3>${filmTitle(f, l)}</h3></article>`;
const nameForm = l => { const s = T[l].surname; return `<form class="namef" data-surname data-empty="${esc(s.empty)}" data-none="${esc(s.none)}" data-none2="${esc(s.none2)}" data-similar="${esc(s.similar)}" action="${url(l, '/surname/')}">
<label for="q">${s.label}</label><div class="row"><input id="q" name="q" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="${s.ph}" maxlength="40" aria-describedby="qh"><button class="btn" type="submit"><span>${s.btn}</span></button></div>
<p class="hint" id="qh">${s.hint}</p><div class="answer" aria-live="polite"></div><noscript><p>${s.noscript}</p></noscript></form>`; };

// Pages are always written anew; pictures and fonts only when they changed.
mkdirSync(dist, { recursive: true });
const old = new Set(readdirSync(dist, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => join(e.parentPath, e.name)));
for (const e of readdirSync(join(root, 'assets'), { recursive: true, withFileTypes: true })) {
  if (!e.isFile()) continue;
  const from = join(e.parentPath, e.name), to = join(dist, 'assets', relative(join(root, 'assets'), from)), a = statSync(from);
  if (old.delete(to)) { const b = statSync(to); if (b.size === a.size && b.mtimeMs >= a.mtimeMs) continue; }
  mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to);
}
const fresh = new Map();   // page file -> html, reused by the self-check
const put = (file, text) => { if (!(old.delete(file) && readFileSync(file, 'utf8') === text)) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text); } fresh.set(file, text); };
put(join(dist, 'assets/site.css'), read('src/site.css'));
put(join(dist, 'assets/site.js'), read('src/site.js'));
put(join(dist, 'assets/surnames.json'), JSON.stringify(surnames.map(s => [s.id, s.hy, s.ru, s.en, s.alt])));

for (const l of langs) {
  const t = T[l], n = li(l);
  // Home
  { const h = t.home;
    page(l, '/', { title: h.title, desc: h.desc, ld: { '@context': 'https://schema.org', '@type': 'Organization', name: 'Inside Armenia', url: site + url(l, '/'), logo: site + asset('img/brand/icon-512.png'), sameAs: [cfg.youtube, cfg.instagram, cfg.tiktok] },
    body: `<section class="hero"><div class="king"><img src="${asset('img/hero-2300.webp')}" srcset="${asset('img/hero-1200.webp')} 1200w, ${asset('img/hero-2300.webp')} 2300w" sizes="(max-width: 760px) 170vw, 90vw" width="2300" height="1080" alt="${esc(h.art)}" fetchpriority="high"></div><canvas class="dust" aria-hidden="true"></canvas><div class="wrap">
<div class="say"><h1>${h.h1}</h1><p class="lead">${h.lead}</p><div class="btns">${btn(url(l, '/films/'), h.cta1)}${btn(url(l, '/surname/'), h.cta2, 'ghost')}</div></div>
</div></section>
<section class="wrap sec"><div class="sh"><div><h2>${h.filmsH}</h2><p>${h.filmsP}</p></div>${btn(url(l, '/films/'), h.filmsAll, 'ghost')}</div><div class="films lead3">${films.slice(0, 3).map((f, i) => filmCard(f, l, i === 0)).join('')}</div></section>
<section class="stone"><div class="wrap split"><div class="mapbox">${mapSvg(l)}</div><div><h2>${h.sightsH}</h2><p>${h.sightsP}</p><div class="mini">${['tatev', 'noravank', 'garni', 'sevanavank'].map(x => sightCard(bySlug[x], l)).join('')}</div>${btn(url(l, '/sights/'), h.sightsAll, 'ghost')}</div></div></section>
<section class="wrap sec namesec">${step}<h2>${h.nameH}</h2><p>${h.nameP}</p>${nameForm(l)}</section>
<section class="gameband"><div class="wrap"><div><p class="tag">${t.game.status}</p><h2>${h.gameH}</h2><p>${h.gameP}</p>${btn(url(l, '/game/'), h.gameCta, 'ghost')}</div><div class="column" aria-hidden="true"><i></i><i></i><i></i></div></div></section>` }); }
  // Sights
  { const s = t.sights, used = Object.keys(regions).filter(r => sights.some(x => x.region === r)).sort((a, b) => a === 'yerevan' ? -1 : b === 'yerevan' ? 1 : regions[a][n].localeCompare(regions[b][n], l));
    page(l, '/sights/', { title: s.title, desc: s.desc, active: 'sights', body: `<section class="wrap head center"><h1 class="long">${s.h1}</h1><p class="lead">${fill(s.lead, { n: sights.length })}</p>${btn('#all', t.home.sightsAll, 'ghost')}</section>
<section class="wrap first"><div class="sh"><div><h2>${s.first}</h2><p>${s.firstP}</p></div></div><div class="routes">${routes.map(r => routeCard(r, l)).join('')}</div></section>
<section class="wrap cat" id="all" data-catalog data-count="${esc(s.count)}" data-more="${esc(s.more)}" data-km="${esc(s.km)}" data-note="${esc(s.kmNote)}" data-noteme="${esc(s.kmMe)}" data-geono="${esc(s.geoNo)}">
<div class="tools"><div class="row"><label class="find"><span class="fl">${s.search}</span><span class="box">${icon.search}<input type="search" id="fq" placeholder="${s.searchPh}" autocomplete="off" spellcheck="false"></span></label>
<label><span class="fl">${s.region}</span><select id="fr"><option value="">${s.allRegions}</option>${used.map(r => `<option value="${r}">${regions[r][n]} (${sights.filter(x => x.region === r).length})</option>`).join('')}</select></label>
<label><span class="fl">${s.sort}</span><select id="fs">${['top', 'near', 'az', 'me'].map((v, i) => `<option value="${v}">${s.sorts[i]}</option>`).join('')}</select></label></div>
<div class="chips" role="group" aria-label="${s.type}"><button type="button" data-type="" aria-pressed="true">${s.all}</button><button type="button" data-type="must" aria-pressed="false">${star}${s.must}</button>${Object.keys(types).map(k => `<button type="button" data-type="${k}" aria-pressed="false">${types[k][n]}</button>`).join('')}</div>
<p class="count"><b aria-live="polite">${fill(s.count, { a: sights.length, b: sights.length })}</b> <span class="note">${s.kmNote}</span></p></div>
<div class="side"><div class="mapbox">${mapSvg(l)}</div></div>
<div class="list"><div class="grid">${sights.map(x => sightCard(x, l, { cat: true })).join('')}</div><div class="nothing" hidden><p>${s.none}</p><button class="btn ghost" type="button" data-reset><span>${s.reset}</span></button></div><p class="morebox" hidden><button class="btn ghost" type="button" data-more><span></span></button></p></div></section>
<section class="wrap sec tips"><h2>${s.tipsH}</h2><div class="tipgrid">${s.tips.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>` });
    sights.forEach((x, i) => {
      const g = t.sight, ph = photos[x.slug], near = sights.filter(o => o !== x).map(o => [o, km(x, o)]).sort((a, b) => a[1] - b[1]).slice(0, 4);
      const src = [...langs.filter(k => x.wiki[k]).sort((a, b) => (b === l) - (a === l)).map(k => [`Wikipedia (${langNames[k]}): ${x.wiki[k]}`, `https://${k}.wikipedia.org/wiki/${encodeURIComponent(x.wiki[k].replace(/ /g, '_'))}`]), ...(x.more || [])];
      page(l, `/sights/${x.slug}/`, { title: `${x.name[l]} | Inside Armenia`, desc: x.lead[l], active: 'sights', image: `img/sights/${x.slug}-og.jpg`, type: 'article',
        ld: { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: x.name[l], description: x.lead[l], image: site + asset(`img/sights/${x.slug}-og.jpg`), geo: { '@type': 'GeoCoordinates', latitude: x.lat, longitude: x.lon } },
        body: `<section class="shot">${imgTag(x.slug, x.name[l], { eager: true })}<div class="wrap"><a class="back" href="${url(l, '/sights/')}">${g.back}</a><h1>${x.name[l]}</h1><p class="lead">${x.lead[l]}</p></div></section>
<p class="wrap by">${g.photo}: <a href="${esc(ph.page)}" ${ext}>${esc(ph.author)}</a>, ${lic(ph)}, ${g.cropped}</p>
<div class="wrap split art"><article><h2>${g.history}</h2>${x.body[l].map(p => `<p>${p}</p>`).join('')}<h2 class="h-s">${g.sources}</h2><ul class="src">${src.map(([a, b]) => `<li><a href="${esc(b)}" ${ext}>${esc(a)}</a></li>`).join('')}</ul></article>
<aside><h2 class="h-s">${g.where}</h2><div class="mapbox">${mapSvg(l, x.slug)}</div><dl><dt>${g.region}</dt><dd>${regions[x.region][n]}</dd>${x.region === 'yerevan' ? '' : `<dt>${g.fromYerevan}</dt><dd>${fill(g.straight, { n: x.km })}</dd>`}<dt>${g.when}</dt><dd>${x.when[l]}</dd><dt>${g.type}</dt><dd>${x.types.map(k => types[k][n]).join(', ')}</dd><dt>${g.coords}</dt><dd>${x.lat.toFixed(4)}, ${x.lon.toFixed(4)}</dd></dl>${x.unesco ? `<p class="tag">${fill(g.unesco, { y: x.unesco })}</p>` : ''}<div class="btns">${btn(`${gmaps}dir/?api=1&destination=${at(x)}`, g.route, '', ext)}${btn(`${gmaps}search/?api=1&query=${at(x)}`, g.openMap, 'ghost', ext)}</div></aside></div>
<section class="wrap sec">${step}<h2>${g.nextKm}</h2><div class="grid four">${near.map(([o, d]) => sightCard(o, l, { dist: d })).join('')}</div></section>` });
    }); }
  // Films
  { const f = t.films;
    page(l, '/films/', { title: f.title, desc: f.desc, active: 'films', ld: { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: films.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://www.youtube.com/watch?v=${x.id}`, name: x[l] })) },
      body: `<section class="cinema"><img class="pano" src="${asset('img/films-hero-2200.webp')}" srcset="${asset('img/films-hero-1200.webp')} 1200w, ${asset('img/films-hero-2200.webp')} 2200w" sizes="(max-width: 760px) 260vw, 100vw" width="2200" height="760" alt="" fetchpriority="high"><div class="wrap"><h1>${f.h1}</h1><p class="lead">${f.lead}</p><p class="hint">${f.hint}</p>${btn(cfg.youtube, f.cta, '', ext)}</div></section>
<section class="wrap sec"><div class="sh"><h2>${f.more}</h2><p class="small">${fill(f.count, { n: films.length })}</p></div><div class="films all">${films.map(x => filmCard(x, l)).join('')}</div><p class="small fnote">${f.note}${f.translated ? ' ' + f.translated : ''}</p></section>
<section class="wrap"><div class="subband"><div><h2>${f.subH}</h2><p>${f.subP}</p></div>${btn(cfg.youtube + '?sub_confirmation=1', f.channel, '', ext)}</div></section>` }); }
  // Game
  { const g = t.game, d = cfg.game;
    const dl = d.downloadUrl ? btn(esc(d.downloadUrl), g.btnOn + (d.version ? ` ${esc(d.version)}` : ''), '', 'download') + (d.size ? `<p class="small">${esc(d.size)}</p>` : '') : `<button class="btn off" type="button" disabled><span>${g.btnOff}</span></button>`;
    page(l, '/game/', { title: g.title, desc: g.desc, active: 'game', body: `<section class="gamehero"><canvas class="dust" aria-hidden="true"></canvas><div class="wrap"><div class="say">${d.downloadUrl ? '' : `<p class="tag">${g.status}</p>`}<h1>${g.h1}</h1><p class="lead">${g.lead}</p>${dl}</div><div class="column tall" aria-hidden="true"><i></i><i></i><i></i></div></div></section>
<section class="wrap sec facts">${d.downloadUrl ? '' : `<div><h2>${g.whyH}</h2>${g.why.map(p => `<p>${p}</p>`).join('')}</div><div><h2>${g.safeH}</h2><p>${g.safe}</p></div>`}<div><h2>${g.followH}</h2><p>${g.follow}</p>${btn(cfg.youtube, g.followBtn, 'ghost', ext)}</div></section>` }); }
  // Surname
  { const s = t.surname, list = [...surnames].sort((a, b) => a[l].localeCompare(b[l], l));
    page(l, '/surname/', { title: s.title, desc: s.desc, active: 'surname', body: `<section class="wrap head center"><h1>${s.h1}</h1><p class="lead">${s.lead}</p>${nameForm(l)}</section>
<section class="wrap sec split"><div><h2>${s.listH}</h2><p>${fill(s.listP, { n: list.length })}</p></div><div><h2 class="h-s">${s.yanH}</h2><p>${s.yan}</p></div></section><section class="wrap"><div class="names">${list.map(x => `<a href="${url(l, `/surname/${x.id}/`)}">${x[l]}</a>`).join('')}</div></section>` });
    for (const x of surnames) {
      const others = [x.hy, x.ru, x.en].filter(v => v !== x[l]);
      page(l, `/surname/${x.id}/`, { title: fill(s.pageTitle, { n: x[l] }), desc: x.disputed ? x.origin[l] : fill(s.pageDesc, { n: x[l], m: x.meaning[l] }), active: 'surname', type: 'article', body: `<section class="wrap head"><a class="back" href="${url(l, '/surname/')}">${s.another}</a><h1 class="gold">${x[l]}</h1><p class="also">${others.join(' · ')}</p></section>
<section class="wrap split art"><article><h2>${s.means}</h2><p class="mean">${x.meaning[l]}</p>${x.disputed ? `<p class="tag">${s.disputed}</p><p>${s.disputedP}</p>` : ''}<h2>${s.originH}</h2><p>${x.origin[l]}</p><dl><dt>${s.root}</dt><dd lang="hy">${x.root}</dd><dt>${s.kind}</dt><dd>${s.kinds[x.kind]}</dd></dl><h2 class="h-s">${s.source}</h2><p class="small"><a href="https://en.wiktionary.org/wiki/${encodeURIComponent(x.page)}" ${ext}>Wiktionary: ${x.page}</a>. ${s.sourceP}</p></article>
<aside class="cardbox" data-card='${esc(JSON.stringify({ kicker: s.cardKicker, name: x[l], sub: others.join('  ·  '), mean: x.meaning[l], id: x.id, host: site.replace(/^https?:\/\//, ''), copied: s.copied })).replace(/'/g, '&#39;')}'><h2 class="h-s">${s.card}</h2><canvas width="1080" height="1350" role="img" aria-label="${esc(fill(s.cardAlt, { n: x[l] }))}"></canvas><div class="btns"><button class="btn" type="button" data-save><span>${s.save}</span></button><button class="btn ghost" type="button" data-share><span>${s.share}</span></button><button class="btn ghost" type="button" data-copy><span>${s.copy}</span></button></div><p class="small" aria-live="polite"></p></aside></section>` });
    } }
  // Credits
  // Privacy policy and terms of use
  for (const [path, name, d] of [['/privacy/', legal[l].privacy, legal[l].p], ['/terms/', legal[l].terms, legal[l].t]])
    page(l, path, { title: `${name} | Inside Armenia`, desc: d.desc, body: `<section class="wrap head legalhead"><h1>${name}</h1><p class="lead">${d.lead}</p><p class="small"><time datetime="${updated}">${legal[l].upd}</time></p></section><section class="wrap legal">${d.s.map(([h, x]) => `<section><h2>${h}</h2><p>${x}</p></section>`).join('')}</section>` });
  { const c = t.credits;
    page(l, '/credits/', { title: c.title, desc: c.desc, body: `<section class="wrap head"><h1>${c.h1}</h1></section><section class="wrap prose"><h2>${c.photosH}</h2><p>${c.photosP}</p><ul class="src"><li><strong>${t.home.artH}</strong>: ${t.home.artP} <a href="${esc(photos.sevanavank.page)}" ${ext}>${esc(photos.sevanavank.title)}</a>, ${esc(photos.sevanavank.author)}, ${lic(photos.sevanavank)}</li>${[...sights].sort((a, b) => a.name[l].localeCompare(b.name[l], l)).map(x => { const p = photos[x.slug]; return `<li><strong>${x.name[l]}</strong>: <a href="${esc(p.page)}" ${ext}>${esc(p.title)}</a>, ${esc(p.author)}, ${lic(p)}</li>`; }).join('')}</ul><h2>${c.textsH}</h2><p>${c.textsP}</p><h2>${c.mapH}</h2><p>${c.mapP}</p><h2>${c.errH}</h2><p>${c.err}</p></section>` }); }
}
{ const b = langs.map(l => `<div lang="${l}"><h1>${T[l].nf.h1}</h1><p>${T[l].nf.p}</p>${btn(url(l, '/'), T[l].nf.btn, 'ghost')}</div>`).join('');
  page('hy', '/404', { title: T.hy.nf.title, desc: T.hy.nf.p, noindex: true, body: `<section class="wrap head facts nf">${b}</section>` }); }

const uniq = [...new Set(pages.map(p => p[1]))];
put(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.map(([l, p]) => `<url><loc>${site + url(l, p)}</loc>${langs.map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${site + url(x, p)}"/>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
put(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}${base}/sitemap.xml\n`);

for (const f of old) rmSync(f, { force: true });   // pages and files that no longer exist

// Self-check: broken internal links, missing files, letters of a wrong alphabet inside a word.
let bad = 0;
const seen = new Map(), there = h => { if (!seen.has(h)) seen.set(h, existsSync(join(dist, h))); return seen.get(h); };
for (const [l, p] of [...pages, ['hy', '/404']]) {
  const html = fresh.get(join(dist, p === '/404' ? '404.html' : url(l, p).slice(base.length) + 'index.html'));
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let h = m[1]; if (!h.startsWith('/')) continue;
    h = decodeURI(h.slice(base.length).split(/[?#]/)[0]); if (h.endsWith('/')) h += 'index.html';
    if (!there(h)) { console.error('broken link', url(l, p), '->', h); bad++; }
  }
  const mix = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(w => /[a-zA-Z][а-яА-Яա-ֆԱ-Ֆ]|[а-яА-Я][a-zA-Zա-ֆԱ-Ֆ]|[ա-ֆԱ-Ֆ][a-zA-Zа-яА-Я]/.test(w));
  if (mix.length && p !== "/credits/") { /* photo file names are quoted as they are */ console.error('mixed alphabets', url(l, p), [...new Set(mix)].slice(0, 5)); bad++; }
  if (/undefined|\{[a-z]\}/.test(html.replace(/<script[\s\S]*?<\/script>|data-\w+="[^"]*"/g, ''))) { console.error('unfilled text', url(l, p)); bad++; }
}
console.log(`${pages.length} pages (${uniq.length} per language) -> dist/, problems: ${bad}`);
if (bad) process.exitCode = 1;
