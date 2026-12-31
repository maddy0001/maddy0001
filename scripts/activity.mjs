// Draws assets/activity.svg and assets/stats.svg from public GitHub data.
// GitHub Actions runs this every day. With --empty it writes placeholders.
import { readFile, writeFile } from 'node:fs/promises';
const at = p => new URL('../' + p, import.meta.url), t = JSON.parse(await readFile(at('scripts/colours.json'), 'utf8'));
const x = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const frame = (h, label, body, css = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="${h}" viewBox="0 0 800 ${h}" role="img" aria-label="${x(label)}"><style>text{font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;fill:${t.soft};font-size:14px}.m{font-size:12px;fill:${t.mut}}.h{font-size:17px;font-weight:700;fill:${t.fg}}.n{font-size:32px;font-weight:700;fill:${t.fg}}${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}.ship{display:none}}</style><rect x=".5" y=".5" width="799" height="${h - 1}" rx="10" fill="${t.bg}" stroke="${t.acc}" stroke-opacity=".3"/>${body}</svg>\n`;
if (process.argv.includes('--empty')) {
  for (const f of ['activity', 'stats']) await writeFile(at(`assets/${f}.svg`), frame(90, 'Waiting for the first update', '<text x="400" y="50" text-anchor="middle">Waiting for the first signal. This fills in after the first run.</text>'));
  process.exit();
}
const query = `query($u:String!){user(login:$u){followers{totalCount} contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount date weekday}}}}
repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false,orderBy:{field:PUSHED_AT,direction:DESC}){totalCount nodes{stargazerCount languages(first:10,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}}}`;
const r = await fetch(process.env.GITHUB_GRAPHQL_URL || 'https://api.github.com/graphql', { method: 'POST', headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json', 'user-agent': 'profile-activity' }, body: JSON.stringify({ query, variables: { u: t.user } }) });
const j = await r.json().catch(() => ({})), u = j.data?.user;
if (!u) { console.error('GitHub did not answer with data:', r.status, JSON.stringify(j.errors || j.message || '')); process.exit(1); }

// contributions: each week lights up as the ship passes over it
const cal = u.contributionsCollection.contributionCalendar, weeks = cal.weeks.slice(-53), days = weeks.flatMap(w => w.contributionDays), S = 14, X = 29, Y = 66, T = 14;
const top = Math.max(1, ...days.map(d => d.contributionCount)), shade = n => n ? mix(t.bg, t.acc, [.35, .55, .78, 1][Math.min(3, Math.floor(Math.sqrt(n / top) * 3.99))]) : mix(t.bg, t.fg, .07);
let best = 0, run = 0; for (const d of days) { run = d.contributionCount ? run + 1 : 0; best = Math.max(best, run); }
const cells = weeks.map((w, i) => `<g class="w" style="animation-delay:${(i / weeks.length * T * .8).toFixed(2)}s">${w.contributionDays.map(d => `<rect x="${X + i * S}" y="${Y + d.weekday * S}" width="11" height="11" rx="2.5" fill="${shade(d.contributionCount)}"><title>${d.date}: ${d.contributionCount}</title></rect>`).join('')}</g>`).join('');
const months = weeks.map((w, i) => { const d = w.contributionDays[0].date, p = weeks[i - 1]?.contributionDays[0].date; return i && d.slice(5, 7) !== p.slice(5, 7) && i < weeks.length - 2 ? `<text class="m" x="${X + i * S}" y="${Y + 7 * S + 16}">${new Date(d + 'T00:00Z').toLocaleString('en', { month: 'short', timeZone: 'UTC' })}</text>` : ''; }).join('');
const ring = Array.from({ length: 12 }, (_, i) => `<rect x="11" y="-2.6" width="4.6" height="5.2" rx="1" fill="${t.acc2}" transform="rotate(${i * 30})"/>`).join('');
const ship = `<g class="ship"><g><animateTransform attributeName="transform" type="translate" dur="${T}s" repeatCount="indefinite" keyTimes="0;.8;1" values="-30 ${Y + 46};840 ${Y + 46};840 ${Y + 46}"/><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite"/><circle r="17" fill="${t.bg}" fill-opacity=".75"/>${ring}<path d="M-12 0H12M0-12V12" stroke="${t.acc2}" stroke-width="1.2"/><circle r="3.6" fill="${t.fg}"/></g></g></g>`;
await writeFile(at('assets/activity.svg'), frame(204, `${cal.totalContributions} contributions in the last year. Longest streak ${best} days.`,
  `<text class="h" x="24" y="36">${cal.totalContributions.toLocaleString('en')} contributions in the last year</text><text x="776" y="36" text-anchor="end">longest streak: ${best} day${best === 1 ? '' : 's'}</text>${cells}${months}${ship}`,
  `.w{animation:w ${T}s infinite}@keyframes w{0%{opacity:.35}3%{opacity:1}94%{opacity:1}100%{opacity:.35}}`));

// repositories and languages
const repos = u.repositories.nodes, stars = repos.reduce((n, k) => n + k.stargazerCount, 0), size = {}; let sum = 0;
for (const k of repos) for (const e of k.languages.edges) if (e.node.name !== 'Jupyter Notebook') { size[e.node.name] = (size[e.node.name] || 0) + e.size; sum += e.size; }
const langs = Object.entries(size).sort((a, b) => b[1] - a[1]).slice(0, 6), big = langs[0]?.[1] || 1;
const tiles = [[u.repositories.totalCount, 'public repositories'], [stars, stars === 1 ? 'star' : 'stars'], [u.followers.totalCount, u.followers.totalCount === 1 ? 'follower' : 'followers']];
await writeFile(at('assets/stats.svg'), frame(Math.max(190, 74 + langs.length * 28), `${tiles.map(k => k.join(' ')).join(', ')}. Languages: ${langs.map(([n, v]) => `${n} ${Math.round(v / sum * 100)}%`).join(', ')}`,
  tiles.map(([n, l], i) => `<text class="n" x="24" y="${58 + i * 54}">${n}</text><text class="m" x="${40 + String(n).length * 19}" y="${56 + i * 54}">${l}</text>`).join('') +
  `<text class="h" x="300" y="36">Languages by code size</text>` + langs.map(([n, v], i) => `<text x="300" y="${70 + i * 28}">${x(n.slice(0, 16))}</text><rect class="g" style="animation-delay:${i * .08}s" x="420" y="${59 + i * 28}" width="${(v / big * 290).toFixed(1)}" height="13" rx="4" fill="${t.acc}"/><text x="776" y="${70 + i * 28}" text-anchor="end">${v / sum < .01 ? '&lt;1' : Math.round(v / sum * 100)}%</text>`).join(''),
  '.g{transform-box:fill-box;transform-origin:0 50%;animation:g .9s cubic-bezier(.2,.7,.2,1) both}@keyframes g{from{transform:scaleX(0)}}'));
console.log('Drawn.');
