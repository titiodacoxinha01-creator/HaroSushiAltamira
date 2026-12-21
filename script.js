const S = window.SITE;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- Comidinhas flutuando ao fundo ----------
const layer = document.querySelector('.float-layer');
['🍣','🍱','🥢','🍤','🥟','🍜','🥭','🍕','🍙'].forEach(e => {
  for (let k = 0; k < 2; k++) {
    const s = document.createElement('span');
    s.textContent = e;
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDuration = 14 + Math.random() * 16 + 's';
    s.style.animationDelay = -Math.random() * 20 + 's';
    s.style.fontSize = 20 + Math.random() * 24 + 'px';
    layer.appendChild(s);
  }
});

// ---------- Cartões das marcas ----------
$('grid').innerHTML = S.brands.map(b => `
  <a class="card" style="--c:${esc(b.color)}" href="${esc(b.url)}" target="_blank" rel="noopener">
    <img src="${esc(b.logo)}" alt="" loading="lazy">
    <div><h3>${esc(b.name)}</h3>${b.description ? `<p>${esc(b.description)}</p>` : ''}</div>
    <span class="go">Pedir →</span>
  </a>`).join('');

// ---------- Carrossel de marcas no topo (prato giratório) ----------
const plate = $('plate'), plateLogo = $('plateLogo');
let cur = -1, spinDir = 1, round = 0;
function makeSlide(b) {
  const el = document.createElement('a');
  el.className = 'slide';
  el.href = b.url; el.target = '_blank'; el.rel = 'noopener';
  el.style.setProperty('--c', b.color);
  const photo = (b.images && b.images.length) ? b.images[round % b.images.length] : (b.image || b.logo);
  el.innerHTML = `<img src="${esc(photo)}" alt="${esc(b.name)}">`;
  return el;
}
function show(i) {
  const b = S.brands[i];
  const next = makeSlide(b);
  const old = plate.querySelector('.slide:not(.out)');
  next.classList.add('in');
  next.style.setProperty('--dir', spinDir);
  plate.appendChild(next);
  if (old) {
    old.classList.add('out');
    old.style.setProperty('--dir', spinDir);
    setTimeout(() => old.remove(), 900);
  }
  void next.offsetWidth; setTimeout(() => next.classList.remove('in'), 30);
  plate.style.setProperty('--glow', b.color);
  const lg = document.createElement('a');
  lg.className = 'lg in';
  lg.href = b.url; lg.target = '_blank'; lg.rel = 'noopener';
  lg.setAttribute('aria-label', b.name);
  lg.style.setProperty('--c', b.color);
  lg.innerHTML = `<img src="${esc(b.logo)}" alt="${esc(b.name)}">`;
  const oldLg = plateLogo.querySelector('.lg:not(.out)');
  plateLogo.appendChild(lg);
  if (oldLg) { oldLg.classList.add('out'); setTimeout(() => oldLg.remove(), 700); }
  void lg.offsetWidth; setTimeout(() => lg.classList.remove('in'), 30);
  cur = i;
}
if (S.brands.length) {
  S.brands.forEach(b => [b.logo, ...(b.images || [])].forEach(u => { new Image().src = u; }));
  show(0);
  setInterval(() => { spinDir = 1; const n = (cur + 1) % S.brands.length; if (n === 0) round++; show(n); }, (S.carouselSeconds || 5) * 1000);
}

// ---------- Cupom fixo (sem contador) ----------
$('couponCode').textContent = S.firstCoupon.code;
$('couponLabel').textContent = S.firstCoupon.label;
document.getElementById('promoCode').textContent = S.firstCoupon.code;

async function copyText(text, labelEl) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const t = document.createElement('textarea');
    t.value = text; document.body.appendChild(t); t.select();
    document.execCommand('copy'); t.remove();
  }
  const prev = labelEl.textContent;
  labelEl.textContent = 'Copiado! ✅';
  setTimeout(() => labelEl.textContent = prev, 2200);
}
const coupon = $('coupon');
const copyFirst = () => copyText(S.firstCoupon.code, $('copyLabel'));
coupon.addEventListener('click', copyFirst);
coupon.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copyFirst(); } });

// ---------- Cupons extras (contador só quando houver "endsAt") ----------
const pad = n => String(n).padStart(2, '0');
const extras = (S.coupons || []).filter(c => c.active !== false && (!c.endsAt || new Date(c.endsAt) > new Date()));
if (extras.length) {
  const box = $('extraCoupons');
  box.hidden = false;
  box.innerHTML = extras.map((c, i) => `
    <div class="xc">
      <div class="xc-info">
        <b>${esc(c.title || c.code)}</b>
        ${c.description ? `<p>${esc(c.description)}</p>` : ''}
        ${c.endsAt ? `<div class="xc-timer" data-end="${esc(c.endsAt)}">⏰ Termina em <span>--:--:--</span></div>` : ''}
      </div>
      <button class="xc-copy" data-code="${esc(c.code)}">${esc(c.code)}<small>copiar</small></button>
    </div>`).join('');
  box.querySelectorAll('.xc-copy').forEach(btn =>
    btn.addEventListener('click', () => copyText(btn.dataset.code, btn.querySelector('small'))));
  const tick = () => box.querySelectorAll('.xc-timer').forEach(el => {
    const left = new Date(el.dataset.end) - Date.now();
    if (left <= 0) { el.closest('.xc').remove(); if (!box.children.length) box.hidden = true; return; }
    const d = Math.floor(left / 864e5), h = Math.floor(left % 864e5 / 36e5),
          m = Math.floor(left % 36e5 / 6e4), s = Math.floor(left % 6e4 / 1e3);
    el.querySelector('span').textContent = (d ? d + 'd ' : '') + `${pad(h)}:${pad(m)}:${pad(s)}`;
  });
  tick(); setInterval(tick, 1000);
}

$('year').textContent = new Date().getFullYear();
