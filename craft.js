/* PLF Club : stickers, paillettes, enveloppe et table de craft.
   Chargé sur l'accueil et sur chaque guide. */
(() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const R = '#a6244b', D = '#731a38', H = '#e8568a', P = '#f7a9c4', B = '#fbdbe5', M = '#fff9f3', G = '#e2b04f', L = '#6f8f55';

/* ---------- 1. Stickers en feutrine ----------
   cut = silhouette (sert au contour blanc découpé), art = dessin. */
const st = (d, c = M, w = 1.6) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="3.4 3.4"/>`;
const heartD = 'M50 84C22 64 14 49 14 36c0-12 9-20 19-20 8 0 14 4 17 11 3-7 9-11 17-11 10 0 19 8 19 20 0 13-8 28-36 48Z';
const starD = 'M50 12l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3Z';
const petals = [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="50" cy="26" rx="10.5" ry="17" transform="rotate(${a} 50 50)"/>`).join('');
const STICKERS = {
  bow: { name: 'Bow', cut: '<path d="M46 42C34 22 12 18 10 32c-2 12 4 26 14 27 9 0 18-6 23-12L30 86l12-4 6 8 4-38 14 36 7-8 11 2-29-38c6 6 14 14 24 13 11-1 15-16 12-27C88 18 66 22 54 42Z"/>',
    art: `<path d="M46 46 30 86l12-4 6 8 5-42Z" fill="${D}"/><path d="M52 46l14 42 7-8 11 2-28-38Z" fill="${D}"/><path d="M48 46C36 22 12 18 10 32c-2 12 4 26 14 27 10 0 19-6 24-13Z" fill="${R}"/><path d="M52 46C64 22 88 18 91 30c3 11-1 26-12 27-10 1-21-5-27-11Z" fill="${R}"/><path d="M46 46c-9-2-20-7-27-5 4 5 18 8 27 5Zm8 0c9-2 20-7 27-5-4 5-18 8-27 5Z" fill="${D}"/><rect x="42" y="36" width="16" height="18" rx="6" fill="${H}"/>` + st('M41 36C31 25 17 22 15 33c-1 9 4 20 10 21', B) + st('M59 36c10-11 25-14 27-5 2 9-1 20-8 21', B) },
  heart: { name: 'Felt heart', cut: `<path d="${heartD}"/>`, art: `<path d="${heartD}" fill="${H}"/>` + st('M50 76C27 59 20 46 20 36c0-9 6-14 13-14 8 0 13 5 17 14 4-9 9-14 17-14 7 0 13 5 13 14 0 10-7 23-30 40Z') },
  cherry: { name: 'Cherries', cut: '<circle cx="31" cy="70" r="17"/><circle cx="68" cy="73" r="17"/><path d="M34 54C38 36 48 24 60 14c4 18 8 30 8 44L58 34 40 56Z"/><path d="M58 18c12-10 25-7 32 2-10 8-22 9-32-2Z"/>',
    art: `<path d="M33 56C37 38 47 26 59 16c5 14 9 26 9 42" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round"/><path d="M58 18c12-10 25-7 32 2-10 8-22 9-32-2Z" fill="${L}"/><circle cx="31" cy="70" r="17" fill="${R}"/><circle cx="68" cy="73" r="17" fill="#c22a4c"/><path d="M21 67c1-5 4-8 8-9M58 70c1-5 4-8 8-9" stroke="${B}" stroke-width="3.4" stroke-linecap="round" fill="none"/>` },
  daisy: { name: 'Daisy', cut: petals, art: `<g fill="#fff" stroke="${P}" stroke-width="1.6">${petals}</g><circle cx="50" cy="50" r="13" fill="#f2bd45"/>` + '<circle cx="50" cy="50" r="8" fill="none" stroke="#c98a1e" stroke-width="1.8" stroke-dasharray="2 3"/>' },
  button: { name: 'Button', cut: '<circle cx="50" cy="50" r="34"/>', art: `<circle cx="50" cy="50" r="34" fill="${P}"/><circle cx="50" cy="50" r="25" fill="${B}" stroke="${H}" stroke-width="2"/><g fill="${D}"><circle cx="43" cy="43" r="4"/><circle cx="57" cy="43" r="4"/><circle cx="43" cy="57" r="4"/><circle cx="57" cy="57" r="4"/></g><path d="M43 43l14 14M57 43 43 57" stroke="${R}" stroke-width="3" stroke-linecap="round"/>` },
  star: { name: 'Gold star', cut: `<path d="${starD}"/>`, art: `<path d="${starD}" fill="${G}" stroke="${G}" stroke-width="5" stroke-linejoin="round"/>` + st('M50 24l7 16 17 2-12 11 3 17-15-9-15 9 3-17-12-11 17-2Z') },
  spool: { name: 'Ribbon spool', cut: '<rect x="24" y="12" width="52" height="76" rx="7"/><path d="M68 62c16 0 12 20 24 18l-2 10c-18 2-16-16-24-16Z"/>',
    art: `<path d="M68 64c16 0 12 20 23 18l-1 7c-17 1-15-15-24-15Z" fill="${H}"/><rect x="30" y="24" width="40" height="52" fill="${H}"/><path d="M30 33h40M30 42h40M30 51h40M30 60h40M30 69h40" stroke="${R}" stroke-width="2.4"/><rect x="24" y="12" width="52" height="14" rx="6" fill="#e7bd92"/><rect x="24" y="74" width="52" height="14" rx="6" fill="#e7bd92"/><path d="M30 19h40M30 81h40" stroke="#c08f5f" stroke-width="1.6"/>` },
  scissors: { name: 'Scissors', cut: '<circle cx="30" cy="74" r="15"/><circle cx="70" cy="74" r="15"/><path d="M27 10l31 54-10 6ZM73 10 42 64l10 6Z"/>',
    art: `<path d="M27 10 59 62l-10 7Z" fill="#cdbfc8"/><path d="M73 10 41 62l10 7Z" fill="#e6dce3"/><circle cx="30" cy="74" r="11" fill="none" stroke="${H}" stroke-width="8"/><circle cx="70" cy="74" r="11" fill="none" stroke="${H}" stroke-width="8"/><circle cx="50" cy="52" r="3.4" fill="${G}"/>` },
  letter: { name: 'Love letter', cut: '<rect x="12" y="24" width="76" height="54" rx="5"/>', art: `<rect x="12" y="24" width="76" height="54" rx="5" fill="${P}"/><path d="M12 76 42 49M88 76 58 49" stroke="${H}" stroke-width="2"/><path d="M13 27 50 58l37-31Z" fill="${B}" stroke="${H}" stroke-width="2" stroke-linejoin="round"/><g transform="translate(36 42) scale(.28)"><path d="${heartD}" fill="${R}"/></g>` },
  berry: { name: 'Strawberry', cut: '<path d="M50 90C28 78 16 56 20 42c3-12 16-16 30-10 14-6 27-2 30 10 4 14-8 36-30 48Z"/><path d="M50 36 28 30l14-6 8-14 8 14 14 6Z"/>',
    art: `<path d="M50 90C28 78 16 56 20 42c3-12 16-16 30-10 14-6 27-2 30 10 4 14-8 36-30 48Z" fill="#d8315c"/><g stroke="#ffd9a0" stroke-width="3" stroke-linecap="round"><path d="M33 48v3M50 52v3M67 48v3M41 63v3M59 63v3M50 75v3"/></g><path d="M50 42 28 31l15-6 7-15 7 15 15 6Z" fill="${L}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>` }
};
const svg = k => { const s = STICKERS[k]; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="300" height="300"><g fill="${M}" stroke="${M}" stroke-width="9" stroke-linejoin="round">${s.cut}</g>${s.art}</svg>`; };
document.querySelectorAll('[data-sticker]').forEach(el => { el.innerHTML = svg(el.dataset.sticker); el.setAttribute('aria-hidden', 'true'); });

/* ---------- 2. Paillettes (traînée du curseur + explosions) ---------- */
const cv = document.createElement('canvas'); cv.className = 'glitter-layer'; cv.setAttribute('aria-hidden', 'true');
document.body.append(cv);
const g = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
const TINTS = ['#a6244b', '#e8568a', '#f7a9c4', '#ffffff', '#e2b04f', '#f6d58a'];
const size = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
size(); addEventListener('resize', size);
let bits = [], running = false, last = 0;
const pick = a => a[Math.random() * a.length | 0];
function add(x, y, vx, vy, big, tints = TINTS) {
  if (bits.length > 420) bits.shift();
  bits.push({ x, y, vx, vy, t: 0, life: .7 + Math.random() * .8, r: big ? 2 + Math.random() * 3.4 : 1.3 + Math.random() * 2, spin: Math.random() * 6, w: 5 + Math.random() * 9, c: pick(tints), star: Math.random() < .22 });
  if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
}
function fleck(c, x, y, r, a, star) {
  c.beginPath();
  if (star) { for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .55 : r * 2.3, n = i * Math.PI / 4; c.lineTo(x + Math.cos(n) * q, y + Math.sin(n) * q); } }
  else for (let i = 0; i < 6; i++) c.lineTo(x + Math.cos(a + i * Math.PI / 3) * r, y + Math.sin(a + i * Math.PI / 3) * r);
  c.fill();
}
function tick(now) {
  const dt = Math.min((now - last) / 1000, .04); last = now;
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter(b => (b.t += dt) < b.life);
  for (const b of bits) {
    b.vy += 420 * dt; b.vx *= 1 - 1.6 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.spin += b.w * dt;
    const k = 1 - b.t / b.life; g.globalAlpha = Math.min(1, k * 2) * (.55 + .45 * Math.abs(Math.sin(b.spin))); g.fillStyle = b.c; fleck(g, b.x, b.y, b.r, b.spin, b.star);
  }
  g.globalAlpha = 1;
  if (bits.length) requestAnimationFrame(tick); else { running = false; g.clearRect(0, 0, innerWidth, innerHeight); }
}
function burst(x, y, n = 46, power = 330, tints) {
  if (calm) return;
  if (cv.showPopover) { cv.popover = 'manual'; try { if (cv.matches(':popover-open')) cv.hidePopover(); cv.showPopover(); } catch {} } // passe au-dessus des fenêtres ouvertes
  for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = power * (.25 + Math.random() * .75); add(x, y, Math.cos(a) * v, Math.sin(a) * v - power * .45, true, tints); }
}
const burstAt = (el, n, p) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n, p); };
window.PLF = { burst, burstAt };
if (!calm) {
  let px = 0, py = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (Math.hypot(e.clientX - px, e.clientY - py) < 20) return;
    px = e.clientX; py = e.clientY;
    add(px + 6, py + 10, (Math.random() - .5) * 50, Math.random() * 30, false);
  }, { passive: true });
  document.addEventListener('click', e => { const b = e.target.closest('.button'); if (b && e.clientX) burst(e.clientX, e.clientY, 40); });
}

/* ---------- 3. Stickers du hero à déplacer ---------- */
document.querySelectorAll('.loose').forEach(el => {
  let ox, oy, x = 0, y = 0;
  el.addEventListener('pointerdown', e => { ox = e.clientX - x; oy = e.clientY - y; el.setPointerCapture(e.pointerId); el.classList.add('held'); e.preventDefault(); });
  el.addEventListener('pointermove', e => { if (!el.classList.contains('held')) return; x = e.clientX - ox; y = e.clientY - oy; el.style.translate = `${x}px ${y}px`; });
  const drop = () => { if (el.classList.contains('held')) { el.classList.remove('held'); burstAt(el, 16, 190); } };
  el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
});
const knot = document.querySelector('.ribbon-bow');
if (knot && !calm) setTimeout(() => { if (scrollY < 200) burstAt(knot, 60, 380); }, 1500);

/* ---------- 4. L'enveloppe s'ouvre quand elle arrive à l'écran ---------- */
const env = document.querySelector('.envelope');
if (env && !calm && 'IntersectionObserver' in window) {
  env.classList.add('sealed');
  new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { env.classList.remove('sealed'); o.disconnect(); } }, { threshold: .45 }).observe(env);
}

/* ---------- 5. La table de craft ---------- */
const card = document.querySelector('#card');
if (!card) return;
const c = card.getContext('2d'), W = card.width, Hh = card.height, $ = s => document.querySelector(s);
const imgs = {}; let paper = 'gingham', jar = '', items = [], log = [], held = null, picked = null, stroke = null;
const PAPERS = {
  gingham() { c.fillStyle = '#fff7f4'; c.fillRect(0, 0, W, Hh); c.fillStyle = 'rgba(232,86,138,.30)'; for (let x = 0; x < W; x += 80) c.fillRect(x, 0, 40, Hh); for (let y = 0; y < Hh; y += 80) c.fillRect(0, y, W, 40); },
  stripes() { c.fillStyle = M; c.fillRect(0, 0, W, Hh); c.fillStyle = '#f7b4ca'; for (let x = 0; x < W; x += 100) c.fillRect(x, 0, 50, Hh); },
  dots() { c.fillStyle = '#f6a3bf'; c.fillRect(0, 0, W, Hh); c.fillStyle = M; for (let y = 0, r = 0; y <= Hh + 60; y += 60, r++) for (let x = r % 2 ? 60 : 0; x <= W + 60; x += 120) { c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); } },
  raspberry() { c.fillStyle = R; c.fillRect(0, 0, W, Hh); c.fillStyle = '#b83a60'; for (let y = 30, r = 0; y < Hh; y += 70, r++) for (let x = r % 2 ? 40 : 90; x < W; x += 100) { c.save(); c.translate(x, y); c.scale(.28, .28); c.translate(-50, -50); c.fill(new Path2D(heartD)); c.restore(); } },
  milk() { c.fillStyle = '#fffaf2'; c.fillRect(0, 0, W, Hh); c.strokeStyle = '#f3c3d2'; c.lineWidth = 2; for (let y = 60; y < Hh; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
};
function draw() {
  c.clearRect(0, 0, W, Hh); PAPERS[paper]();
  c.strokeStyle = paper === 'raspberry' ? B : R; c.lineWidth = 4; c.setLineDash([16, 12]); c.strokeRect(26, 26, W - 52, Hh - 52); c.setLineDash([]);
  const msg = $('#cardText').value.trim();
  if (msg) {
    let fs = 108; const f = () => c.font = `700 ${fs}px Caveat, cursive`; f(); while (c.measureText(msg).width > W - 330 && fs > 40) { fs -= 4; f(); }
    const w = Math.max(300, c.measureText(msg).width + 120), h = fs + 76, n = Math.round(w / 34), m = Math.round(h / 34), x0 = (W - w) / 2, y0 = (Hh - h) / 2;
    c.save(); c.fillStyle = M; c.shadowColor = 'rgba(115,26,56,.28)'; c.shadowBlur = 14; c.shadowOffsetY = 6;
    const p = new Path2D(); p.rect(x0, y0, w, h);
    for (let i = 0; i < n; i++) for (const y of [y0, y0 + h]) { const q = x0 + (i + .5) * w / n; p.moveTo(q, y); p.arc(q, y, w / n / 2, 0, 7); }
    for (let i = 0; i < m; i++) for (const x of [x0, x0 + w]) { const q = y0 + (i + .5) * h / m; p.moveTo(x, q); p.arc(x, q, h / m / 2, 0, 7); }
    c.fill(p); c.restore();
    c.fillStyle = R; c.textAlign = 'center'; c.textBaseline = 'middle'; f(); c.fillText(msg, W / 2, Hh / 2 + 2);
  }
  for (const s of items) if (s.k && imgs[s.k]) { c.save(); c.translate(s.x, s.y); c.rotate(s.a); const z = s.s * (s === held ? 1.08 : 1); c.shadowColor = 'rgba(80,20,40,.35)'; c.shadowBlur = s === held ? 26 : 9; c.shadowOffsetY = s === held ? 16 : 5; c.drawImage(imgs[s.k], -z / 2, -z / 2, z, z); c.restore(); }
  for (const s of items) if (s.f) for (const f of s.f) { c.fillStyle = f[4]; fleck(c, f[0], f[1], f[2], f[3], f[5]); }
}
let queued = false; const redraw = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
Object.keys(STICKERS).forEach(k => {
  const i = new Image(); i.onload = () => { imgs[k] = i; redraw(); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(k));
  const b = document.createElement('button'); b.type = 'button'; b.innerHTML = svg(k); b.setAttribute('aria-label', 'Add ' + STICKERS[k].name.toLowerCase());
  b.addEventListener('click', () => { setJar(''); const spots = [[190, 190], [1010, 190], [190, 650], [1010, 650], [370, 200], [830, 665], [600, 690], [830, 180]]; const q = spots[items.filter(s => s.k).length % 8];
    const s = { k, x: q[0] + Math.random() * 60 - 30, y: q[1] + Math.random() * 40 - 20, a: Math.random() * .5 - .25, s: 210 }; items.push(s); picked = s; redraw();
    const r = card.getBoundingClientRect(); burst(r.left + s.x / W * r.width, r.top + s.y / Hh * r.height, 18, 200); });
  $('#stickerTray').append(b);
});
const JARS = { rasp: [R, '#cf3a6a', '#8d1a3d', '#f7a9c4'], pink: ['#f08db0', '#f7a9c4', '#fff', H], gold: [G, '#f6d58a', '#c48f35', '#fffbe8'] };
function setJar(k) { jar = jar === k ? '' : k; card.classList.toggle('sprinkling', !!jar); document.querySelectorAll('[data-jar]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.jar === jar))); }
document.querySelectorAll('[data-jar]').forEach(b => b.addEventListener('click', () => setJar(b.dataset.jar)));
document.querySelectorAll('[data-paper]').forEach(b => b.addEventListener('click', () => { paper = b.dataset.paper; document.querySelectorAll('[data-paper]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); redraw(); }));
const at = e => { const r = card.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * Hh]; };
function sprinkle(e) {
  const [x, y] = at(e);
  for (let i = 0; i < 16; i++) { const a = Math.random() * 7, d = Math.random() ** .7 * 62; stroke.f.push([x + Math.cos(a) * d, y + Math.sin(a) * d, 2.5 + Math.random() * 4, Math.random() * 6, pick(JARS[jar]), Math.random() < .08]); }
  if (!calm && Math.random() < .6) add(e.clientX, e.clientY - 10, (Math.random() - .5) * 60, 10, false, JARS[jar]); redraw();
}
card.addEventListener('pointerdown', e => {
  card.setPointerCapture(e.pointerId);
  if (jar) { stroke = { f: [] }; items.push(stroke); sprinkle(e); return; }
  const [x, y] = at(e); held = [...items].reverse().find(s => s.k && Math.hypot(s.x - x, s.y - y) < s.s * .46) || null;
  if (held) { picked = held; held.ox = held.x - x; held.oy = held.y - y; items.splice(items.indexOf(held), 1); items.push(held); card.classList.add('moving'); redraw(); }
});
card.addEventListener('pointermove', e => { if (stroke) return sprinkle(e); if (!held) return; const [x, y] = at(e); held.x = Math.max(0, Math.min(W, x + held.ox)); held.y = Math.max(0, Math.min(Hh, y + held.oy)); redraw(); });
const up = () => { held = stroke = null; card.classList.remove('moving'); redraw(); };
card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
card.addEventListener('keydown', e => {
  const m = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
  if (!picked || !items.includes(picked)) return;
  if (m) { picked.x = Math.max(0, Math.min(W, picked.x + m[0])); picked.y = Math.max(0, Math.min(Hh, picked.y + m[1])); } else if (e.key === 'Delete' || e.key === 'Backspace') items.splice(items.indexOf(picked), 1); else return;
  e.preventDefault(); redraw();
});
$('#cardText').addEventListener('input', redraw);
$('#cardUndo').addEventListener('click', () => { items.pop(); redraw(); });
$('#cardReset').addEventListener('click', () => { items = []; redraw(); });
$('#cardSave').addEventListener('click', () => { draw(); card.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'my-plf-card.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); burstAt(card, 110, 560); }); });
items = [{ k: 'bow', x: 600, y: 165, a: -.05, s: 270 }, { k: 'cherry', x: 215, y: 620, a: -.18, s: 235 }, { k: 'daisy', x: 1000, y: 240, a: .2, s: 200 }, { k: 'heart', x: 985, y: 640, a: .16, s: 200 }];
if (document.fonts) document.fonts.load('700 100px Caveat').then(redraw);
redraw();
})();
