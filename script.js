// Comidinhas flutuando ao fundo
const layer = document.querySelector('.float-layer');
['🍣','🍱','🥢','🍤','🥟','🍜','🥭','🍕','🍙'].forEach((e, i) => {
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

// Cupom: copiar
const coupon = document.getElementById('coupon');
const label = document.getElementById('copyLabel');
async function copyCoupon() {
  try { await navigator.clipboard.writeText('BOASVINDAS'); }
  catch {
    const t = document.createElement('textarea');
    t.value = 'BOASVINDAS'; document.body.appendChild(t); t.select();
    document.execCommand('copy'); t.remove();
  }
  label.textContent = 'Copiado! ✅';
  setTimeout(() => label.textContent = 'Copiar', 2200);
}
coupon.addEventListener('click', copyCoupon);
coupon.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copyCoupon(); } });

// Contagem regressiva: reinicia a cada 6h para sempre ter urgência real no dia
const CYCLE = 6 * 3600 * 1000;
const pad = n => String(n).padStart(2, '0');
function tick() {
  const left = CYCLE - (Date.now() % CYCLE);
  const h = Math.floor(left / 3600000), m = Math.floor(left % 3600000 / 60000), s = Math.floor(left % 60000 / 1000);
  document.getElementById('tH').textContent = pad(h);
  document.getElementById('tM').textContent = pad(m);
  document.getElementById('tS').textContent = pad(s);
  document.getElementById('miniTimer').textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
}
tick(); setInterval(tick, 1000);

document.getElementById('year').textContent = new Date().getFullYear();
