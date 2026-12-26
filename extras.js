// El test "¿Y vos quién sos?" y el carpincho escondido.
window.Extras = (() => {
  const L = (es, en) => idioma === 'en' ? en : es;
  const el = (tag, props = {}, ...hijos) => { const e = Object.assign(document.createElement(tag), props); e.append(...hijos); return e; };

  // ================= TEST =================
  const TOTAL = 5; let PREG = [], remate = 0;
  const caja = $('qp'); let paso = 0, votos = [], quien = -1, orden = [], foto = null, dir = '';
  const mezclar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function pregunta(foco) {
    const q = PREG[paso][idioma], op = el('div', { className: 'op' });
    for (const k of orden) op.append(el('button', { type: 'button', textContent: q[k + 1][0], onclick: () => { votos.push(k); paso++; if (paso < PREG.length) { orden = mezclar([0, 1, 2, 3]); pregunta(true); } else fin(); } }));
    const ps = el('div', { className: 'paso' }); PREG.forEach((_, i) => ps.append(el('i', { className: i <= paso ? 'ya' : '' }))); ps.setAttribute('role', 'img'); ps.setAttribute('aria-label', L(`Pregunta ${paso + 1} de ${TOTAL}`, `Question ${paso + 1} of ${TOTAL}`));
    // la chicana por lo que contestaste recién
    const ch = paso ? el('p', { className: 'chi', textContent: PREG[paso - 1][idioma][votos[paso - 1] + 1][1] }) : '';
    caja.replaceChildren(ps, ch, el('h3', { textContent: q[0] }), op); if (foco) caja.focus({ preventScroll: true });
  }
  function fin() {
    const n = [0, 0, 0, 0]; votos.forEach(v => n[v]++); const m = Math.max(...n); quien = votos.slice().reverse().find(v => n[v] === m);   // si empatan, manda la última respuesta
    remate = Math.random() * 3 | 0; resultado(true);
  }
  function resultado(nuevo) {
    const r = PERSONAJES[quien], [n, ds, datos] = r[idioma], d = ds[remate], ult = PREG[TOTAL - 1][idioma][votos[TOTAL - 1] + 1][1], im = el('img', { alt: n, width: 1080, height: 1350 });
    const mandar = el('button', { type: 'button', className: 'btn', textContent: L('Mandar al grupo', 'Send to the group'), onclick: compartir });
    const bajar = el('a', { className: 'btn claro', textContent: L('Guardar la foto', 'Save the picture'), download: 'impulso-party.png' });
    const otra = el('button', { type: 'button', className: 'ot', textContent: L('Hacerlo de nuevo', 'Take it again'), onclick: empezar });
    caja.replaceChildren(el('div', { className: 'rs' }, im, el('div', {}, el('span', { className: 'chi', textContent: ult }), el('h3', { textContent: n }), el('p', { textContent: d }), el('div', { className: 'bt' }, mandar, bajar, otra))));
    if (nuevo) { caja.focus({ preventScroll: true }); const y = caja.getBoundingClientRect(); if (y.top < 60 || y.bottom > innerHeight) caja.scrollIntoView({ block: 'center' }); }
    dibujar(r.c, n, quien, datos).then(b => { foto = b; if (dir) URL.revokeObjectURL(dir); dir = URL.createObjectURL(b); im.src = dir; bajar.href = dir; }).catch(() => { im.remove(); bajar.remove(); });
  }
  const cargar = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  async function dibujar(color, nombre, k, datos) {
    const [muneco] = await Promise.all([cargar(`m/r${k}.webp`), document.fonts.load('400 60px "Lilita One"'), document.fonts.load('800 40px Nunito')]);
    const c = el('canvas', { width: 1080, height: 1350 }), g = c.getContext('2d'), X = 540;
    g.fillStyle = color; g.fillRect(0, 0, 1080, 1350);
    g.save(); g.translate(X, 760); g.fillStyle = '#ffffff22'; for (let i = 0; i < 14; i++) { g.rotate(Math.PI / 7); g.beginPath(); g.moveTo(0, 0); g.lineTo(-150, -1300); g.lineTo(150, -1300); g.fill(); } g.restore();
    const letras = (s, y, tam, col, borde = .2) => { g.font = `400 ${tam}px "Lilita One",Impact,sans-serif`; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = tam * borde; g.strokeStyle = '#120a26'; g.strokeText(s, X, y); g.fillStyle = col; g.fillText(s, X, y); };
    letras(L('YO SOY', 'I AM'), 150, 92, '#ffffff');
    let tam = 132; g.font = `400 ${tam}px "Lilita One",Impact,sans-serif`; const texto = nombre.toUpperCase(), partes = []; let linea = '';
    for (const p of texto.split(' ')) { const s = linea ? linea + ' ' + p : p; if (g.measureText(s).width > 900 && linea) { partes.push(linea); linea = p; } else linea = s; } partes.push(linea);
    partes.forEach((s, i) => letras(s, 290 + i * 132, tam, '#ffcc33'));
    const arriba = 290 + partes.length * 132 - 70, alto = 925 - arriba, ancho = alto * muneco.naturalWidth / muneco.naturalHeight;
    g.fillStyle = '#0003'; g.beginPath(); g.ellipse(X, 912, ancho * .62, 24, 0, 0, 7); g.fill(); g.drawImage(muneco, X - ancho / 2, arriba, ancho, alto);
    // la ficha con los datos
    g.fillStyle = '#120a26'; g.beginPath(); g.roundRect(70, 945, 940, 246, 30); g.fill();
    datos.forEach(([a, b], i) => { const y = 1014 + i * 68; g.textAlign = 'left'; g.font = '800 41px Nunito,sans-serif'; g.fillStyle = '#fff'; g.fillText(a, 110, y); g.textAlign = 'right'; g.font = '400 45px "Lilita One",Impact,sans-serif'; g.fillStyle = '#ffcc33'; g.fillText(b, 970, y); });
    g.fillStyle = '#120a26'; g.fillRect(0, 1210, 1080, 140);
    g.font = '400 62px "Lilita One",Impact,sans-serif'; g.textAlign = 'left'; const a = 'IMPULSO ', cs = ['#ef4656', '#4d8dff', '#3fc46b', '#ffcc33', '#ef4656']; let x = X - g.measureText(a + 'PARTY').width / 2;
    g.fillStyle = '#8cffda'; g.fillText(a, x, 1302); x += g.measureText(a).width; [...'PARTY'].forEach((l, i) => { g.fillStyle = cs[i]; g.fillText(l, x, 1302); x += g.measureText(l).width; });
    return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/png'));
  }
  async function compartir() {
    const n = PERSONAJES[quien][idioma][0].toLowerCase(), url = direccion() + '#quien', text = L(`Me salió que soy ${n}. Hacelo vos, que seguro te sale peor.`, `I got ${n}. Take it, yours will be worse.`);
    try {
      const f = foto && new File([foto], 'impulso-party.png', { type: 'image/png' });
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f], text: text + ' ' + url });
      if (navigator.share) return await navigator.share({ text, url });
    } catch (e) { if (e.name === 'AbortError') return; }
    open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener,noreferrer');
  }
  function empezar(ev) { PREG = mezclar([...PREGUNTAS]).slice(0, TOTAL); paso = 0; votos = []; quien = -1; foto = null; orden = mezclar([0, 1, 2, 3]); pregunta(!!ev); }
  empezar();

  // ================= CARPINCHO =================
  // se esconde en cinco lugares, de a uno; al tocarlo sale corriendo y se muda
  const LUGARES = [['#preguntas', '72%'], ['.ma', '8%'], ['#celular', '46%'], ['#proba', '86%'], ['#trailer', '4%']];
  let hallados = Math.min(LUGARES.length, Math.max(0, parseInt(leer('carpincho'), 10) || 0)), corriendo = false;
  const cual = el('button', { type: 'button', className: 'esc' }, el('img', { src: 'm/cap_f.webp', alt: '', loading: 'lazy' }));
  const corre = $('corre'), papel = $('papel'), aviso = $('aviso'); let tAviso = 0;
  function decir(s) { aviso.textContent = s; aviso.classList.add('va'); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('va'), 3200); }
  function pista() {
    const n = hallados, T5 = LUGARES.length;
    $('pista').textContent = n >= T5 ? L('Encontraste al carpincho las cinco veces. Ya son amigos.', 'You found the capybara all five times. You are friends now.') : n ? L(`Encontraste al carpincho ${n} de ${T5} veces. Se escondió otra vez.`, `You found the capybara ${n} of ${T5} times. It is hiding again.`) : L('Hay un carpincho escondido en esta página.', 'There is a capybara hiding on this page.');
    cual.setAttribute('aria-label', L('Carpincho escondido', 'Hidden capybara'));
  }
  function esconder() { const [sel, x] = LUGARES[hallados % LUGARES.length]; cual.style.left = `min(${x},calc(100% - 110px))`; document.querySelector(sel).append(cual); }
  function confeti(x, y) {
    const g = papel.getContext('2d'), W = papel.width = innerWidth, H = papel.height = innerHeight, col = ['#ef4656', '#4d8dff', '#3fc46b', '#ffcc33', '#8cffda']; papel.style.display = 'block';
    const ps = Array.from({ length: 110 }, (_, i) => ({ x, y, vx: (Math.random() - .5) * 900, vy: -Math.random() * 900 - 150, a: Math.random() * 6, va: (Math.random() - .5) * 12, c: col[i % 5], s: 6 + Math.random() * 8 }));
    let ant = performance.now(); const t0 = ant;
    (function paso(t) { const dt = Math.min(.04, Math.max(0, (t - ant) / 1000)); ant = t; g.clearRect(0, 0, W, H); for (const p of ps) { p.vy += 1300 * dt; p.vx *= 1 - dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); } if (t - t0 < 2600) requestAnimationFrame(paso); else papel.style.display = 'none'; })(ant);
  }
  cual.onclick = () => {
    if (corriendo) return; corriendo = true; const r = cual.getBoundingClientRect(); confeti(r.left + r.width / 2, r.top); if (window.Lago) Lago.sonar('rebote', .8);
    cual.remove(); const antes = hallados; hallados = Math.min(LUGARES.length, hallados + 1); guardar('carpincho', hallados); pista();
    decir(antes >= LUGARES.length ? L('¡Otra vez vos!', 'You again!') : hallados >= LUGARES.length ? L('¡Lo encontraste las cinco veces!', 'You found it all five times!') : L(`¡Lo encontraste! ${hallados} de ${LUGARES.length}`, `You found it! ${hallados} of ${LUGARES.length}`));
    corre.src = 'm/cap_l.webp'; corre.style.display = 'block'; const w = corre.offsetWidth || 150, x0 = Math.min(r.left, innerWidth - w), sal = 9, cuadros = [];
    for (let i = 0; i <= sal * 2; i++) { const f = i / (sal * 2); cuadros.push({ transform: `translate(${x0 + (innerWidth + w - x0) * f * f}px,${i % 2 ? -46 : 0}px) rotate(${i % 2 ? -9 : 7}deg)` }); }
    const an = corre.animate(cuadros, { duration: 2100, easing: 'linear' });
    an.onfinish = an.oncancel = () => { corre.style.display = 'none'; corriendo = false; if (antes >= LUGARES.length) hallados = LUGARES.length; esconder(); };
  };
  pista(); esconder();
  return { idioma() { quien < 0 ? pregunta() : resultado(); pista(); } };
})();
