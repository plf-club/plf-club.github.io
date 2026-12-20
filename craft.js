/* PLF Club : stickers, paillettes, enveloppe et table de craft.
   Chargé sur l'accueil et sur chaque guide. */
(() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const R = '#a6244b', D = '#731a38', H = '#e8568a', P = '#f7a9c4', B = '#fbdbe5', M = '#fff9f3', G = '#e2b04f', L = '#6f8f55';

/* ---------- 0. Compteur de visites GoatCounter (sans cookies) ----------
   Compte les pages vues, plus quatre actions : épingle d'origine (?pin=02), téléchargement du pack, carte enregistrée, carte imprimée. */
const tally = name => { let n = 0; const go = () => { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: name, title: name, event: true }); else if (n++ < 40) setTimeout(go, 250); }; go(); };
if (location.hostname === 'plf-club.github.io') {
  const s = document.createElement('script'); s.async = true; s.dataset.goatcounter = 'https://plf-club.goatcounter.com/count'; s.src = 'https://gc.zgo.at/count.js'; document.head.append(s);
  const pin = new URLSearchParams(location.search).get('pin'); if (/^\d{2}$/.test(pin || '')) tally('pin-' + pin);
  document.addEventListener('click', e => { const o = e.target.closest('.occasions [data-preset],[data-lang]'); if (o) tally(o.dataset.lang ? 'lang-' + o.dataset.lang : 'occasion-' + o.dataset.preset); const b = e.target.closest('[data-dl],#cardSave,#cardPrint'); if (b) tally(b.dataset.dl ? 'download-pack-' + b.dataset.dl : b.id === 'cardSave' ? 'save-card' : 'print-card'); });
}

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
  rose: { name: 'Rose', cut: '<circle cx="50" cy="33" r="25"/><path d="M47 50h6v42h-6Z"/><path d="M52 78c4-16 16-20 27-18-1 12-12 21-27 18ZM48 70c-4-13-14-17-24-15 1 11 11 18 24 15Z"/>',
    art: `<path d="M50 54v37" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M52 78c4-16 16-20 27-18-1 12-12 21-27 18ZM48 70c-4-13-14-17-24-15 1 11 11 18 24 15Z" fill="${L}"/><circle cx="50" cy="33" r="25" fill="${R}"/><path d="M27 26c4 22 20 32 23 32s19-10 23-32c-8 6-15 7-23 7s-15-1-23-7Z" fill="#c22a4c"/><path d="M50 33c-8 0-13-5-12-11 1-5 8-8 14-6 6 1 9 7 6 11-2 3-8 3-9 0" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/>` },
  arrow: { name: 'Heart with arrow', cut: `<path d="${heartD}"/><path d="M6 78 84 18l10-9-3 16-9 2L14 86Z"/><path d="M4 74l12-2 2 14-10 6-2-8Z"/>`,
    art: `<path d="M12 82 88 15" stroke="${G}" stroke-width="5" stroke-linecap="round"/><path d="${heartD}" fill="${R}"/>` + st('M50 76C27 59 20 46 20 36c0-9 6-14 13-14 8 0 13 5 17 14 4-9 9-14 17-14 7 0 13 5 13 14 0 10-7 23-30 40Z', B) + `<path d="M12 82l16-14" stroke="${G}" stroke-width="5" stroke-linecap="round"/><path d="M95 9 78 14l12 12Z" fill="${G}"/><path d="M5 75l11-3M9 81l11-3M13 90l9-11" stroke="${H}" stroke-width="3.6" stroke-linecap="round"/>` },
  choc: { name: 'Box of chocolates', cut: `<path d="${heartD}"/>`, art: `<path d="${heartD}" fill="${R}" stroke="${R}" stroke-width="6" stroke-linejoin="round"/><path d="${heartD}" fill="${B}" transform="translate(5 4.6) scale(.9)"/><g fill="#7a4230"><circle cx="31" cy="35" r="8.5"/><rect x="43" y="33" width="15" height="15" rx="3"/><circle cx="70" cy="35" r="8.5"/><circle cx="40" cy="57" r="8"/><circle cx="60" cy="57" r="8"/></g><path d="M50 68l5-5h-10Z" fill="#7a4230"/><g fill="none" stroke="${P}" stroke-width="2.4" stroke-linecap="round"><path d="M27 35c3-4 5 4 8 0M46 37l9 7M46 43l5 4M66 35c3-4 5 4 8 0M36 57h8M57 54l6 6"/></g>` },
  candy: { name: 'Candy heart', cut: `<path d="${heartD}"/>`, art: `<path d="${heartD}" fill="#ffc9da"/><path d="${heartD}" fill="none" stroke="${P}" stroke-width="4"/><g stroke="${R}" stroke-width="6" stroke-linecap="round" fill="none"><path d="M30 33l15 17M45 33 30 50"/><circle cx="64" cy="41.500" r="8.600"/></g>` },
  cupcake: { name: 'Cupcake', cut: '<path d="M22 54h56l-9 34H31Z"/><path d="M20 56c-8-12 2-20 10-20 0-12 10-18 20-18s20 6 20 18c8 0 18 8 10 20Z"/><circle cx="50" cy="15" r="8"/>',
    art: `<path d="M24 54h52l-8 33H32Z" fill="${H}"/><path d="M36 56l4 30M50 56v30M64 56l-4 30" stroke="${R}" stroke-width="2.6"/><path d="M20 56c-8-12 2-20 10-20 0-12 10-18 20-18s20 6 20 18c8 0 18 8 10 20Z" fill="${B}"/><path d="M27 46c12 5 34 5 46 0M35 32c9 4 21 4 30 0" stroke="${P}" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="50" cy="15" r="8" fill="${R}"/><g stroke-width="3" stroke-linecap="round"><path d="M33 41l3 2M58 26l3-1" stroke="${G}"/><path d="M64 41l-2 3M42 25l2 2" stroke="${R}"/></g>` },
  teddy: { name: 'Teddy bear', cut: '<circle cx="27" cy="22" r="13"/><circle cx="73" cy="22" r="13"/><circle cx="50" cy="43" r="31"/><path d="M50 78 26 66v25ZM50 78l24-12v25Z"/>',
    art: `<circle cx="27" cy="22" r="13" fill="#c98f66"/><circle cx="73" cy="22" r="13" fill="#c98f66"/><circle cx="27" cy="22" r="7" fill="${P}"/><circle cx="73" cy="22" r="7" fill="${P}"/><circle cx="50" cy="43" r="31" fill="#d9a47c"/><ellipse cx="50" cy="54" rx="14" ry="11" fill="#f8e4d2"/><circle cx="38" cy="39" r="3.600" fill="${D}"/><circle cx="62" cy="39" r="3.600" fill="${D}"/><path d="M45 49h10l-5 5Z" fill="${D}"/><path d="M50 54v3c-1 4-6 4-7 1M50 57c1 4 6 4 7 1" stroke="${D}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="30" cy="50" r="5" fill="${P}"/><circle cx="70" cy="50" r="5" fill="${P}"/><path d="M50 78 26 66v25ZM50 78l24-12v25Z" fill="${R}" stroke="${R}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="78" r="6" fill="${H}"/>` },
  berry: { name: 'Strawberry', cut: '<path d="M50 90C28 78 16 56 20 42c3-12 16-16 30-10 14-6 27-2 30 10 4 14-8 36-30 48Z"/><path d="M50 36 28 30l14-6 8-14 8 14 14 6Z"/>',
    art: `<path d="M50 90C28 78 16 56 20 42c3-12 16-16 30-10 14-6 27-2 30 10 4 14-8 36-30 48Z" fill="#d8315c"/><g stroke="#ffd9a0" stroke-width="3" stroke-linecap="round"><path d="M33 48v3M50 52v3M67 48v3M41 63v3M59 63v3M50 75v3"/></g><path d="M50 42 28 31l15-6 7-15 7 15 15 6Z" fill="${L}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>` }
};
Object.assign(STICKERS, {
  tree: { name: 'Christmas tree', cut: '<path d="M50 12 24 40h9L17 62h11L12 82h76L72 62h11L67 40h9Z"/><rect x="42" y="80" width="16" height="13" rx="2"/><circle cx="50" cy="12" r="8"/>',
    art: `<rect x="42" y="80" width="16" height="13" rx="2" fill="#b98257"/><path d="M50 14 24 40h9L17 62h11L12 82h76L72 62h11L67 40h9Z" fill="${L}" stroke="${L}" stroke-width="4" stroke-linejoin="round"/><path d="M35 42c9 6 21 6 30 0M28 64c13 7 31 7 44 0" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/><g fill="${R}"><circle cx="43" cy="33" r="4"/><circle cx="62" cy="55" r="4.400"/><circle cx="30" cy="75" r="4.400"/></g><g fill="${P}"><circle cx="40" cy="56" r="4.400"/><circle cx="52" cy="76" r="4.400"/><circle cx="72" cy="75" r="4"/></g><g transform="translate(37 -1) scale(.26)"><path d="${starD}" fill="${G}" stroke="${G}" stroke-width="10" stroke-linejoin="round"/></g>` },
  cane: { name: 'Candy cane', cut: '<path d="M38 88V36a18 18 0 0 1 36 0v6" fill="none" stroke-width="24" stroke-linecap="round"/><path d="M40 64C28 50 14 52 15 62s15 12 25 4c10 8 24 6 25-4S52 50 40 64Z"/>',
    art: `<path d="M38 88V36a18 18 0 0 1 36 0v6" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M38 88V36a18 18 0 0 1 36 0v6" fill="none" stroke="#d8315c" stroke-width="15" stroke-dasharray="9 10"/><path d="M38 66C28 52 14 53 15 62s14 11 23 4ZM40 66c9-14 24-13 24-4s-14 11-24 4Z" fill="${H}"/><circle cx="39" cy="65" r="5" fill="${R}"/>` },
  snowman: { name: 'Snowman', cut: '<circle cx="50" cy="68" r="24"/><circle cx="50" cy="36" r="18"/><path d="M34 22h32v-4H60V6H40v12h-6Z"/>',
    art: `<circle cx="50" cy="68" r="24" fill="#fff" stroke="${P}" stroke-width="2"/><circle cx="50" cy="36" r="18" fill="#fff" stroke="${P}" stroke-width="2"/><path d="M40 6h20v13H40Z" fill="${D}"/><path d="M33 22h34" stroke="${D}" stroke-width="5" stroke-linecap="round"/><path d="M40 16h20" stroke="${H}" stroke-width="4"/><circle cx="43" cy="33" r="2.600" fill="${D}"/><circle cx="57" cy="33" r="2.600" fill="${D}"/><path d="M50 37l13 4-13 2Z" fill="#ef8f3a"/><circle cx="38" cy="41" r="3.400" fill="${P}"/><path d="M34 50c10 7 22 7 32 0M60 54l4 16" fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round"/><g fill="${D}"><circle cx="50" cy="66" r="2.600"/><circle cx="50" cy="76" r="2.600"/></g>` },
  ginger: { name: 'Gingerbread', cut: '<circle cx="50" cy="27" r="18"/><path d="M50 44v18M22 50h56M42 62 34 86M58 62l8 24" fill="none" stroke-width="30" stroke-linecap="round"/>',
    art: `<g fill="none" stroke="#c98650" stroke-width="20" stroke-linecap="round"><path d="M50 44v20M24 50h52M44 62l-9 23M56 62l9 23"/></g><circle cx="50" cy="27" r="18" fill="#c98650"/><g fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"><path d="M22 43l4 4-4 4 4 4M78 43l-4 4 4 4-4 4M28 80l5 3 4-2 5 3M72 80l-5 3-4-2-5 3M43 32c4 4 10 4 14 0"/></g><circle cx="43" cy="24" r="2.600" fill="${D}"/><circle cx="57" cy="24" r="2.600" fill="${D}"/><circle cx="38" cy="30" r="3" fill="${P}"/><circle cx="62" cy="30" r="3" fill="${P}"/><g transform="translate(42.500 43) scale(.15)"><path d="${heartD}" fill="${H}"/></g><circle cx="50" cy="66" r="3" fill="${H}"/>` },
  gift: { name: 'Little gift', cut: '<rect x="16" y="36" width="68" height="52" rx="4"/><path d="M50 36C40 12 20 12 22 26c1 8 16 11 28 10 12 1 27-2 28-10 2-14-18-14-28 10Z"/>',
    art: `<rect x="20" y="46" width="60" height="42" rx="3" fill="${P}"/><g fill="#fff"><circle cx="30" cy="60" r="2.600"/><circle cx="36" cy="76" r="2.600"/><circle cx="66" cy="60" r="2.600"/><circle cx="71" cy="76" r="2.600"/></g><rect x="16" y="36" width="68" height="14" rx="4" fill="${H}"/><path d="M50 36v52" stroke="${R}" stroke-width="10"/><path d="M48 35C40 14 23 15 25 26c1 7 12 10 23 9ZM52 35c8-21 25-20 23-9-1 7-12 10-23 9Z" fill="${R}"/><rect x="43" y="28" width="14" height="11" rx="4" fill="${D}"/>` }
});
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

/* ---------- Boutons « voir plus » ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-more]'); if (!b) return; document.querySelectorAll(b.dataset.more + ' [hidden]').forEach(x => { x.hidden = false; }); b.remove(); });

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

/* ---------- Le manège d'idées (accueil) ---------- */
const ride = document.querySelector('.ride');
if (ride) {
  const roof = ride.querySelector('.roof'), floor = ride.querySelector('.floor'), ring = ride.querySelector('.ring'), cards = [...ring.querySelectorAll('.pola')], riders = [...ring.querySelectorAll('.rider')];
  const NS = 'http://www.w3.org/2000/svg', el = (p, n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; }, N = 20, TAU = Math.PI * 2;
  const panels = Array.from({ length: N }, (_, i) => el(roof, 'path', { fill: i % 2 ? '#fff6f8' : ['#f7a9c4', '#e8568a'][(i / 2) % 2] }));
  const bulbs = Array.from({ length: N }, (_, i) => el(roof, 'circle', { r: 7, class: 'bulb b' + i % 2 }));
  el(roof, 'circle', { cx: 380, cy: 24, r: 15, fill: G }); el(roof, 'circle', { cx: 375, cy: 19, r: 5, fill: '#fff6d8' });
  el(floor, 'ellipse', { cx: 380, cy: 84, rx: 366, ry: 62, fill: '#e58bab' }); el(floor, 'ellipse', { cx: 380, cy: 66, rx: 366, ry: 62, fill: '#fff' }); el(floor, 'ellipse', { cx: 380, cy: 66, rx: 340, ry: 53, fill: '#fde0e9' });
  const studs = Array.from({ length: N }, () => el(floor, 'circle', { r: 6, fill: '#fff6d8' }));
  let ang = .35, vel = calm ? 0 : .9, base = calm ? 0 : .32, last = 0, on = false, drag = null, goal = null, moved = 0;
  const place = t => {
    const w = ride.clientWidth, small = w < 620, rad = small ? w * .36 : Math.min(330, w * .36), cw = cards[0].offsetWidth, top = roof.getBoundingClientRect().height * .74, mid = ride.clientHeight * (small ? .53 : .565);
    cards.forEach((c, i) => { const a = ang + i * TAU / 6, s = Math.sin(a), z = Math.cos(a), k = .56 + .22 * (z + 1), y = mid - (1 - z) * (small ? 15 : 24) + (calm ? 0 : Math.sin(t * 1.9 + i * 2.1) * 7);
      c.style.transform = `translate(-50%,-50%) translate(${(w / 2 + s * rad).toFixed(1)}px,${y.toFixed(1)}px) perspective(900px) rotateY(${(s * 24).toFixed(1)}deg) scale(${k.toFixed(3)})`; c.style.zIndex = Math.round(z * 100) + 110;
      c.style.setProperty('--veil', ((1 - z) * .3).toFixed(2)); c.style.setProperty('--rope', Math.max(0, (y - c.offsetHeight / 2 * k - top) / k).toFixed(0) + 'px'); });
    riders.forEach((c, i) => { const a = ang + (i + .5) * TAU / 6, s = Math.sin(a), z = Math.cos(a), k = .6 + .2 * (z + 1), y = mid + cw * (small ? .62 : .55) - (1 - z) * 30 + (calm ? 0 : Math.sin(t * 2.6 + i * 1.7) * 13); c.style.transform = `translate(-50%,-50%) translate(${(w / 2 + s * rad * 1.16).toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(3)})`; c.style.zIndex = Math.round(z * 100) + 108; });
    for (let i = 0; i < N; i++) { const a0 = ang * 1 + i * TAU / N, a1 = a0 + TAU / N, mz = Math.cos((a0 + a1) / 2), x0 = 380 + 366 * Math.sin(a0), x1 = 380 + 366 * Math.sin(a1), y0 = 150 + 26 * Math.cos(a0), y1 = 150 + 26 * Math.cos(a1), vis = mz > -.12;
      panels[i].style.display = vis ? '' : 'none'; if (vis) panels[i].setAttribute('d', `M380 28L${x0.toFixed(1)} ${y0.toFixed(1)}Q${((x0 + x1) / 2).toFixed(1)} ${((y0 + y1) / 2 + 58).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}Z`);
      const f = Math.cos(a0) > -.05; bulbs[i].style.display = studs[i].style.display = f ? '' : 'none'; if (f) { bulbs[i].setAttribute('cx', x0); bulbs[i].setAttribute('cy', y0); studs[i].setAttribute('cx', x0); studs[i].setAttribute('cy', 76 + 62 * Math.cos(a0)); } }
  };
  const turn = now => { if (!on) return; const dt = Math.min(.04, (now - last) / 1000); last = now;
    if (goal !== null) { const d = goal - ang; ang += d * Math.min(1, dt * 6); if (Math.abs(d) < .01) { goal = null; vel = 0; } }
    else if (!drag) { vel += (base - vel) * Math.min(1, dt * 1.1); ang += vel * dt; }
    place(now / 1000); requestAnimationFrame(turn); };
  const start = () => { if (on) return; on = true; last = performance.now(); requestAnimationFrame(turn); };
  place(0); addEventListener('resize', () => place(0));
  if ('IntersectionObserver' in window) { let first = true; new IntersectionObserver(en => { if (en[0].isIntersecting) { if (first) { first = false; vel = calm ? 0 : 5; if (!calm) setTimeout(() => burstAt(roof, 80, 560), 300); } start(); } else on = false; }, { threshold: .2 }).observe(ride); } else start();
  ring.addEventListener('pointerdown', e => { if (e.button) return; drag = { x: e.clientX, t: e.timeStamp }; moved = 0; goal = null; });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, d = dx / (ride.clientWidth * .36); moved += Math.abs(dx); ang += d; vel = Math.max(-9, Math.min(9, d / Math.max(.008, (e.timeStamp - drag.t) / 1000))); drag = { x: e.clientX, t: e.timeStamp }; });
  ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { drag = null; }));
  ring.addEventListener('click', e => { const c = e.target.closest('.pola'); if (!c) return; if (moved > 8) return e.preventDefault(); const a = ang + cards.indexOf(c) * TAU / 6; if (Math.cos(a) < .8) { e.preventDefault(); goal = ang - Math.atan2(Math.sin(a), Math.cos(a)); } });
  cards.forEach((c, i) => c.addEventListener('focus', () => { if (c.matches(':focus-visible')) { const a = ang + i * TAU / 6; goal = ang - Math.atan2(Math.sin(a), Math.cos(a)); } }));
  document.querySelector('#hopOn').addEventListener('click', e => { if (calm || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); if (document.querySelector('.stage')) return;
    try { sessionStorage.setItem('plf-hop', '1'); } catch {} goal = null; vel = 9; base = 14; tally('open-inspiration'); burstAt(ride, 110, 760);
    setTimeout(() => { const s = document.createElement('div'); s.className = 'stage in'; s.innerHTML = '<i class="sheet"></i>'; document.body.append(s); }, 550); setTimeout(() => { location.href = 'inspiration.html'; }, 1200); });
}
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
document.querySelectorAll('.stage.out').forEach(s => setTimeout(() => s.remove(), 1500));

/* ---------- 5. La table de craft ---------- */
const card = document.querySelector('#card');
if (!card) return;
let c = card.getContext('2d'); const W = card.width, Hh = card.height, $ = s => document.querySelector(s);
const imgs = {}; let paper = card.dataset.paper || 'gingham', jar = '', items = [], log = [], held = null, picked = null, stroke = null;
const PAPERS = {
  gingham() { c.fillStyle = '#fff7f4'; c.fillRect(0, 0, W, Hh); c.fillStyle = 'rgba(232,86,138,.30)'; for (let x = 0; x < W; x += 80) c.fillRect(x, 0, 40, Hh); for (let y = 0; y < Hh; y += 80) c.fillRect(0, y, W, 40); },
  stripes() { c.fillStyle = M; c.fillRect(0, 0, W, Hh); c.fillStyle = '#f7b4ca'; for (let x = 0; x < W; x += 100) c.fillRect(x, 0, 50, Hh); },
  dots() { c.fillStyle = '#f6a3bf'; c.fillRect(0, 0, W, Hh); c.fillStyle = M; for (let y = 0, r = 0; y <= Hh + 60; y += 60, r++) for (let x = r % 2 ? 60 : 0; x <= W + 60; x += 120) { c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); } },
  raspberry() { c.fillStyle = R; c.fillRect(0, 0, W, Hh); c.fillStyle = '#b83a60'; for (let y = 30, r = 0; y < Hh; y += 70, r++) for (let x = r % 2 ? 40 : 90; x < W; x += 100) { c.save(); c.translate(x, y); c.scale(.28, .28); c.translate(-50, -50); c.fill(new Path2D(heartD)); c.restore(); } },
  hearts() { c.fillStyle = '#ffdbe6'; c.fillRect(0, 0, W, Hh); for (let y = 30, r = 0; y < Hh + 40; y += 84, r++) for (let x = r % 2 ? 20 : 75; x < W + 40; x += 110) { c.fillStyle = (r + Math.round(x / 110)) % 3 ? '#f7a9c4' : H; c.save(); c.translate(x, y); c.rotate(r % 2 ? -.2 : .2); c.scale(.42, .42); c.translate(-50, -50); c.fill(new Path2D(heartD)); c.restore(); } },
  redgingham() { c.fillStyle = '#fff7f4'; c.fillRect(0, 0, W, Hh); c.fillStyle = 'rgba(190,32,66,.5)'; for (let x = 0; x < W; x += 80) c.fillRect(x, 0, 40, Hh); for (let y = 0; y < Hh; y += 80) c.fillRect(0, y, W, 40); },
  cane() { c.fillStyle = '#fff7f4'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#e8718f'; for (let x = -Hh; x < W; x += 110) { c.beginPath(); c.moveTo(x, Hh); c.lineTo(x + Hh, 0); c.lineTo(x + Hh + 46, 0); c.lineTo(x + 46, Hh); c.fill(); } },
  snow() { c.fillStyle = '#b8304f'; c.fillRect(0, 0, W, Hh); c.strokeStyle = c.fillStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.lineCap = 'round'; for (let y = 50, r = 0; y < Hh + 40; y += 92, r++) for (let x = r % 2 ? 60 : 125; x < W + 40; x += 130) { if ((r + Math.round(x / 130)) % 2) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); continue; } for (let k = 0; k < 6; k++) { c.save(); c.translate(x, y); c.rotate(k * Math.PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 20); c.moveTo(-6, 15); c.lineTo(0, 9); c.lineTo(6, 15); c.stroke(); c.restore(); } } c.lineCap = 'butt'; },
  milk() { c.fillStyle = '#fffaf2'; c.fillRect(0, 0, W, Hh); c.strokeStyle = '#f3c3d2'; c.lineWidth = 2; for (let y = 60; y < Hh; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
};
function draw(text) {
  c.clearRect(0, 0, W, Hh); PAPERS[paper]();
  c.strokeStyle = paper === 'raspberry' || paper === 'snow' ? B : R; c.lineWidth = 4; c.setLineDash([16, 12]); c.strokeRect(26, 26, W - 52, Hh - 52); c.setLineDash([]);
  const msg = (text ?? $('#cardText').value).trim();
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
const now = new Date(), xmas = now.getMonth() === 10 || (now.getMonth() === 11 && now.getDate() <= 26); // Noël : en novembre et décembre seulement
let TRAY = ($('#stickerTray').dataset.set || 'bow,heart,cherry,daisy,button,star,spool,scissors,letter,berry').split(',');
Object.keys(STICKERS).forEach(k => {
  const i = new Image(); i.onload = () => { imgs[k] = i; redraw(); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(k));
});
const SHOW = +$('#stickerTray').dataset.show || 99;
if (xmas && SHOW < 99) { const f = ['bow', 'cherry', 'heart', 'teddy', 'star', 'tree', 'snowman', 'ginger', 'cane', 'gift']; TRAY = [...f, ...TRAY.filter(k => !f.includes(k))]; }
TRAY.forEach((k, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.innerHTML = svg(k); b.setAttribute('aria-label', window.PLFLANG === 'fr' ? 'Ajouter le sticker ' + (i + 1) : 'Add ' + STICKERS[k].name.toLowerCase());
  b.addEventListener('click', () => { setJar(''); const spots = [[190, 190], [1010, 190], [190, 650], [1010, 650], [370, 200], [830, 665], [600, 690], [830, 180]]; const q = spots[items.filter(s => s.k).length % 8];
    const s = { k, x: q[0] + Math.random() * 60 - 30, y: q[1] + Math.random() * 40 - 20, a: Math.random() * .5 - .25, s: 210 }; items.push(s); picked = s; redraw();
    const r = card.getBoundingClientRect(); burst(r.left + s.x / W * r.width, r.top + s.y / Hh * r.height, 18, 200); });
  b.hidden = i >= SHOW; $('#stickerTray').append(b);
});
if (TRAY.length > SHOW) { const b = document.createElement('button'); b.type = 'button'; b.className = 'plain'; b.dataset.more = '#stickerTray'; b.textContent = (window.PLFT || (x => x))('More stickers'); $('#stickerTray').after(b); }
const JARS = { rasp: [R, '#cf3a6a', '#8d1a3d', '#f7a9c4'], pink: ['#f08db0', '#f7a9c4', '#fff', H], gold: [G, '#f6d58a', '#c48f35', '#fffbe8'] };
function setJar(k) { jar = jar === k ? '' : k; card.classList.toggle('sprinkling', !!jar); document.querySelectorAll('[data-jar]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.jar === jar))); }
document.querySelectorAll('[data-jar]').forEach(b => b.addEventListener('click', () => setJar(b.dataset.jar)));
document.querySelectorAll('button[data-paper]').forEach(b => b.addEventListener('click', () => { paper = b.dataset.paper; document.querySelectorAll('button[data-paper]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); redraw(); }));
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
function big() { // version haute définition : 18 x 12,5 cm à 300 points par pouce
  const b = document.createElement('canvas'), z = 1.75, keep = c; b.width = W * z; b.height = Hh * z; c = b.getContext('2d'); c.scale(z, z); draw(); c = keep; draw(); return b;
}
$('#cardSave').addEventListener('click', () => { big().toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'my-plf-card.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); burstAt(card, 110, 560); }); });
/* Modèles prêts à modifier (page Saint-Valentin) */
function dust(tints, n, seed) { // semis régulier d'un modèle : toujours le même
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, f = [];
  for (let i = 0; i < n; i++) { const t = rnd(), e = rnd() ** 2 * 190, top = rnd() < .5; f.push([60 + t * (W - 120), top ? 40 + e : Hh - 40 - e, 2.5 + rnd() * 4, rnd() * 6, tints[rnd() * tints.length | 0], rnd() < .08]); }
  return { f };
}
const s4 = (...a) => a.map(([k, x, y, r, s]) => ({ k, x, y, a: r, s }));
const T = window.PLFT || (x => x);
const PRESETS = {
  lovely: () => ['gingham', "You're so lovely", [dust(JARS.gold, 150, 11), ...s4(['bow', 600, 165, -.05, 280], ['cherry', 215, 625, -.18, 240], ['daisy', 215, 215, -.12, 190], ['heart', 1000, 215, .18, 190], ['berry', 1000, 630, .14, 220])]],
  christmas: () => ['snow', 'Merry Christmas, cutie', [dust(JARS.gold, 240, 43), ...s4(['tree', 600, 160, 0, 290], ['snowman', 205, 610, -.1, 275], ['ginger', 995, 615, .12, 270], ['cane', 215, 215, -.2, 220], ['gift', 985, 220, .12, 210])]],
  birthday: () => ['dots', 'Happy birthday, cutie', [dust(JARS.gold, 260, 17), ...s4(['cupcake', 600, 160, 0, 290], ['star', 225, 215, -.2, 190], ['star', 975, 215, .2, 190], ['bow', 215, 635, -.14, 230], ['cherry', 985, 630, .14, 235])]],
  thanks: () => ['milk', 'Thank you so much', [dust(JARS.pink, 220, 29), ...s4(['letter', 600, 165, -.05, 270], ['daisy', 215, 220, -.14, 220], ['daisy', 985, 635, .14, 230], ['rose', 210, 610, -.2, 260], ['heart', 985, 220, .18, 190])]],
  bestie: () => ['stripes', 'Best friend, best heart', [dust(JARS.rasp, 190, 37), ...s4(['teddy', 450, 165, -.1, 260], ['teddy', 750, 165, .1, 260], ['cherry', 205, 630, -.14, 235], ['bow', 995, 635, .12, 235])]],
  sweetheart: () => ['hearts', 'Be my Valentine?', [dust(JARS.gold, 260, 7), ...s4(['arrow', 600, 165, -.04, 270], ['rose', 200, 600, -.22, 270], ['candy', 1010, 230, .18, 200], ['letter', 985, 655, .12, 220], ['heart', 215, 215, -.2, 170])]],
  galentine: () => ['stripes', 'Galentine, obviously', [dust(JARS.rasp, 200, 21), ...s4(['bow', 600, 165, .04, 280], ['cupcake', 205, 620, -.14, 250], ['cherry', 1000, 630, .16, 240], ['daisy', 210, 215, -.1, 190], ['candy', 1000, 215, .18, 190])]],
  teddy: () => ['redgingham', 'Thanks for being you', [dust(JARS.gold, 160, 5), ...s4(['teddy', 600, 175, 0, 300], ['heart', 215, 230, -.22, 200], ['heart', 985, 230, .22, 200], ['daisy', 225, 640, -.1, 200], ['letter', 975, 650, .14, 230])]],
  chocolate: () => ['raspberry', 'You make life prettier', [dust(JARS.pink, 300, 13), ...s4(['choc', 600, 170, -.05, 290], ['rose', 205, 600, -.24, 270], ['rose', 995, 600, .24, 270], ['star', 225, 210, -.2, 170], ['star', 975, 210, .2, 170])]]
};
function load(name) { const [p, m0, it] = PRESETS[name](), m = T(m0); paper = p; items = it; picked = null; setJar(''); $('#cardText').value = m; document.querySelectorAll('.occasions button').forEach(x => { x.classList.toggle('active', x.dataset.preset === name); x.setAttribute('aria-pressed', String(x.dataset.preset === name)); }); document.querySelectorAll('button[data-paper]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.paper === p))); draw(); }
PLF.load = load;
document.querySelectorAll('[data-season]').forEach(b => { b.hidden = (b.dataset.season === 'xmas') !== xmas; });
/* En français, les vignettes des modèles sont redessinées avec leur message traduit */
const thumbs = () => { const k0 = [c, paper, items]; document.querySelectorAll('.idea[data-preset]').forEach(b => { const o = document.createElement('canvas'), [p, m, it] = PRESETS[b.dataset.preset](); o.width = 900; o.height = 630; c = o.getContext('2d'); c.scale(.75, .75); paper = p; items = it; draw(T(m)); b.querySelector('img').src = o.toDataURL('image/jpeg', .88); }); [c, paper, items] = k0; draw(); };
if (window.PLFLANG === 'fr' && document.querySelector('.idea')) { let n = 0; const wait = () => { if (Object.keys(imgs).length === Object.keys(STICKERS).length && (!document.fonts || document.fonts.check('700 100px Caveat'))) thumbs(); else if (n++ < 60) setTimeout(wait, 150); }; setTimeout(wait, 100); }
const show = () => { card.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); setTimeout(() => burstAt(card, 50, 420), 500); };
document.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => { load(b.dataset.preset); if (b.closest('.occasions')) burstAt(card, 50, 420); else show(); }));
document.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => { $('#cardText').value = b.dataset.say; draw(); show(); }));
if ($('#cardPrint')) $('#cardPrint').addEventListener('click', async () => { const i = $('#printCard'); i.src = big().toDataURL('image/png'); await i.decode(); print(); });
items = [{ k: 'bow', x: 600, y: 165, a: -.05, s: 270 }, { k: 'cherry', x: 215, y: 620, a: -.18, s: 235 }, { k: 'daisy', x: 1000, y: 240, a: .2, s: 200 }, { k: 'heart', x: 985, y: 640, a: .16, s: 200 }];
if (card.dataset.start) load(card.dataset.start);
if (document.fonts) document.fonts.load('700 100px Caveat').then(redraw);
redraw();
})();
