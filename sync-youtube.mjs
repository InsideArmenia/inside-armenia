// Finds new films on the YouTube channel and saves them to src/data/films-auto.json with their covers.
// Runs at every build. Shorts and the ids in `hidden` (films.mjs) are skipped. Offline: nothing changes, the build goes on.
// Usage: node sync-youtube.mjs
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { films, hidden } from './src/data/films.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(readFileSync(join(root, 'config.json'), 'utf8'));
const store = join(root, 'src/data/films-auto.json');
const cover = id => join(root, `assets/img/films/${id}.jpg`);
const get = u => fetch(u, { signal: AbortSignal.timeout(12000), headers: { 'accept-language': 'en' } }).then(r => { if (!r.ok) throw new Error(`${r.status} ${u}`); return r; });
const plain = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
// Emoji and hashtags belong to YouTube, not to a page title. An emoji between two phrases becomes " | " (title | subtitle).
const EMOJI = '[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u{1F3FB}-\\u{1F3FF}\\u200d\\ufe0f]';
export const clean = s => plain(s).replace(/#[\p{L}\p{N}_]+/gu, '').replace(new RegExp(`(?<=[\\p{L}\\p{N}])\\s*${EMOJI}+\\s*(?=\\p{Lu})`, 'gu'), ' | ').replace(new RegExp(EMOJI, 'gu'), '').replace(/\s+/g, ' ').trim();

export function parse(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const one = r => (e.match(r) || [])[1] || '';
    return { id: one(/<yt:videoId>([\w-]{11})<\/yt:videoId>/), short: /href="[^"]*\/shorts\//.test(e), title: clean(one(/<title>([\s\S]*?)<\/title>/)), published: one(/<published>([^<]+)</) };
  }).filter(v => v.id && v.title);
}

export async function sync(log = console.log) {
  const old = existsSync(store) ? JSON.parse(readFileSync(store, 'utf8')) : [];
  try {
    const feed = parse(await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${cfg.youtubeChannelId}`)).text());
    if (!feed.length) throw new Error('empty feed');
    const known = new Set([...films.map(f => f.id), ...hidden]), oldest = feed.at(-1).published, live = new Set(feed.map(v => v.id));
    // Keep saved films; drop one only if YouTube should still list it but does not (deleted or made private).
    const kept = old.filter(f => !known.has(f.id) && (live.has(f.id) || f.published < oldest));
    const next = [];
    for (const v of feed.filter(v => !v.short && !known.has(v.id))) {
      const had = kept.find(f => f.id === v.id);
      let time = had?.time || '';
      if (!time) try {
        const n = +((await (await get(`https://www.youtube.com/watch?v=${v.id}`)).text()).match(/"lengthSeconds":"(\d+)"/) || [])[1];
        if (n) time = (n >= 3600 ? Math.floor(n / 3600) + ':' + String(Math.floor(n / 60) % 60).padStart(2, '0') : Math.floor(n / 60)) + ':' + String(n % 60).padStart(2, '0');
      } catch { /* the page works without a duration */ }
      if (!existsSync(cover(v.id))) {
        const pic = await get(`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`).catch(() => get(`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`));
        writeFileSync(cover(v.id), Buffer.from(await pic.arrayBuffer()));
      }
      next.push({ id: v.id, time, hy: v.title, published: v.published });
    }
    const all = [...next, ...kept.filter(f => !next.some(n => n.id === f.id))].sort((a, b) => b.published.localeCompare(a.published));
    old.filter(f => !all.some(a => a.id === f.id)).forEach(f => rmSync(cover(f.id), { force: true }));
    const changed = JSON.stringify(all) !== JSON.stringify(old);
    if (changed || !existsSync(store)) writeFileSync(store, JSON.stringify(all, null, 1) + '\n');
    log(`YouTube: ${feed.filter(v => !v.short).length} films in the feed, added automatically: ${all.length}`);
    return changed;
  } catch (e) {
    log(`YouTube is not reachable now (${e.message}); using the films saved earlier.`);
    if (!existsSync(store)) writeFileSync(store, '[]\n');
    return false;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await sync();
