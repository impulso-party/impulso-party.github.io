// El test "¿Y vos quién sos?" y el carpincho escondido.
window.Extras = (() => {
  const L = (es, en) => idioma === 'en' ? en : es;
  const el = (tag, props = {}, ...hijos) => { const e = Object.assign(document.createElement(tag), props); e.append(...hijos); return e; };

  // ================= TEST =================
  const TOTAL = 5, caja = $('qp'), tactil = matchMedia('(pointer:coarse)').matches;
  let hechos = {}; try { hechos = JSON.parse(leer('tests')) || {}; } catch { }
  let est = 'lista', T1 = TESTS[0], PREG = [], paso = 0, votos = [], orden = [], quien = 0, remate = 0, foto = null, dir = '';
  const mezclar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const disponibles = () => TESTS.filter(t => t[idioma]);
  const boton = (cl, tx, fn) => el('button', { type: 'button', className: cl, textContent: tx, onclick: fn });
  // después de cada cambio, que se vea entero lo nuevo
  function mostrar(...n) { caja.replaceChildren(...n); }
  function acomodar() { caja.focus({ preventScroll: true }); const r = caja.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) scrollBy({ top: r.top - Math.max(64, (innerHeight - r.height) / 2), behavior: 'instant' }); }

  function lista(foco) {
    est = 'lista'; const ds = disponibles(), ya = ds.filter(t => hechos[t.id] >= 0).length;
    const g = el('div', { className: 'ts' }, ...ds.map((t, i) => { const h = hechos[t.id], b = boton('', '', () => empezar(t)); b.append(el('b', { textContent: t[idioma][0] }), el('span', { textContent: h >= 0 && t.personajes[h] ? t.personajes[h][idioma][0] : L('Sin hacer', 'Not taken') })); b.style.setProperty('--c', ['#d92e40', '#2a66d9', '#1f9a4c', '#6d43c9'][i % 4]); if (h >= 0) b.classList.add('ya'); return b; }));
    mostrar(...(ds.length > 1 ? [el('h3', { textContent: ya ? L(`Llevás ${ya} de ${ds.length}`, `${ya} of ${ds.length} done`) : L('Elegí por dónde te damos', 'Pick your poison') })] : []), g); if (foco) acomodar();
  }
  function empezar(t) { T1 = t; PREG = mezclar([...t.preguntas]).slice(0, TOTAL); paso = 0; votos = []; foto = null; orden = mezclar([0, 1, 2, 3]); pregunta(true); }
  function barra() { const ps = el('div', { className: 'paso' }); PREG.forEach((_, i) => ps.append(el('i', { className: i <= paso ? 'ya' : '' }))); ps.setAttribute('role', 'img'); ps.setAttribute('aria-label', L(`Pregunta ${paso + 1} de ${PREG.length}`, `Question ${paso + 1} of ${PREG.length}`)); return ps; }
  function pregunta(foco) {
    est = 'pregunta'; const q = PREG[paso][idioma];
    mostrar(barra(), el('h3', { textContent: q[0] }), el('div', { className: 'op' }, ...orden.map(k => boton('', q[k + 1][0], () => { votos[paso] = k; chicana(true); })))); if (foco) acomodar();
  }
  // la chicana va sola, con lo que contestaste arriba: así se entiende de qué se burla
  function chicana(foco) {
    est = 'chicana'; const [r, ch] = PREG[paso][idioma][votos[paso] + 1], ult = paso === PREG.length - 1;
    const sig = boton('btn', ult ? L('Decime quién soy', 'Tell me who I am') : L('Dale, seguí', 'Go on'), () => { if (ult) fin(); else { paso++; orden = mezclar([0, 1, 2, 3]); pregunta(true); } });
    mostrar(barra(), el('p', { className: 'dij', textContent: r }), el('p', { className: 'chi', textContent: ch }), el('div', {}, sig)); if (foco) { acomodar(); sig.focus({ preventScroll: true }); if (window.Lago) Lago.sonar(ult ? 'bravo' : 'rebote', .5); }
  }
  function fin() {
    const n = [0, 0, 0, 0]; votos.forEach(v => n[v]++); const m = Math.max(...n); quien = votos.slice().reverse().find(v => n[v] === m);   // si empatan, manda la última respuesta
    remate = Math.random() * 60 | 0; hechos[T1.id] = quien; guardar('tests', JSON.stringify(hechos)); resultado(true);
  }
  function resultado(nuevo) {
    est = 'resultado'; const r = T1.personajes[quien], [n, ds, datos] = r[idioma], im = el('img', { width: 1080, height: 1350, src: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'/%3E`, alt: '' });
    const mandar = boton('btn', L('Mandar al grupo', 'Send to the group'), compartir), bajar = el('a', { className: 'btn claro', textContent: L('Guardar la foto', 'Save the picture'), download: `impulso-party-${T1.id}.png`, hidden: true });
    const falta = disponibles().filter(t => !(hechos[t.id] >= 0)), t2 = falta[Math.random() * falta.length | 0];
    const mas = el('div', { className: 'bt' }, ...(t2 ? [boton('ot', L('Otro: ', 'Next: ') + t2[idioma][0].toLowerCase(), () => empezar(t2))] : []), ...(disponibles().length > 1 ? [boton('ot', L('Ver todos', 'See all'), () => lista(true))] : []), boton('ot', L('Repetir este', 'Take it again'), () => empezar(T1)));
    mostrar(el('div', { className: 'rs' }, im, el('div', {}, el('h3', { textContent: n }), el('p', { textContent: ds[remate % ds.length] }), el('div', { className: 'bt' }, mandar, bajar), mas)));
    if (nuevo) acomodar();
    foto = null; const de = T1; dibujar(r.c, n, quien, datos, T1[idioma][1]).then(b => { if (de !== T1 || est !== 'resultado') return; foto = b; if (dir) URL.revokeObjectURL(dir); dir = URL.createObjectURL(b); im.src = dir; im.alt = n; bajar.href = dir; bajar.hidden = false; }).catch(() => { im.remove(); bajar.remove(); });
  }
  const cargar = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  // las caras: se tapa la boca y las cejas del muñeco y se dibuja otra, a cuadraditos
  function cara(g, k, x, y, e) {
    const R = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(x + a * e, y + b * e, w * e, h * e); }, N = '#17101f', piel = ['#d5202f', '#2c62bd', '#1fa045', '#e0b400'][k];
    R(piel, 88, 125, 46, 14);
    if (k === 0) { for (let i = 0; i < 6; i++) { R(N, 54 + i * 7, 52 + i * 3, 8, 7); R(N, 160 - i * 7, 52 + i * 3, 8, 7); } R(N, 86, 122, 50, 20); for (let i = 0; i < 4; i++) R('#fff', 90 + i * 11, 126, 9, 12); }
    if (k === 1) { for (let i = 0; i < 6; i++) { R(N, 54 + i * 7, 66 - i * 3, 8, 6); R(N, 160 - i * 7, 66 - i * 3, 8, 6); } R(N, 90, 126, 42, 6); R(N, 84, 132, 8, 8); R(N, 130, 132, 8, 8); R('#9be4ff', 62, 112, 12, 34); R('#9be4ff', 148, 112, 12, 34); R('#9be4ff', 58, 126, 20, 18); R('#9be4ff', 144, 126, 20, 18); }
    if (k === 2) { R(piel, 54, 68, 42, 18); R(piel, 126, 68, 42, 18); R(N, 54, 84, 42, 6); R(N, 126, 84, 42, 6); R(N, 126, 56, 42, 7); R(N, 88, 130, 40, 7); R(N, 126, 123, 8, 9); R(N, 132, 116, 8, 9); }
    if (k === 3) { R(piel, 52, 66, 46, 50); R(piel, 124, 66, 46, 50); for (const a of [58, 130]) for (let i = 0; i < 5; i++) { R(N, a + i * 7, 74 + i * 7, 8, 8); R(N, a + 28 - i * 7, 74 + i * 7, 8, 8); } R(N, 90, 126, 42, 7); R('#ff6b88', 112, 131, 16, 16); }
  }
  async function dibujar(color, nombre, k, datos, arribaTxt) {
    const [muneco] = await Promise.all([cargar(`m/r${k}.webp`), document.fonts.load('400 60px "Lilita One"'), document.fonts.load('800 40px Nunito')]);
    const c = el('canvas', { width: 1080, height: 1350 }), g = c.getContext('2d'), X = 540, LI = '"Lilita One",Impact,sans-serif';
    const caja = (x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fill(); };
    const entra = (s, tam, max, f) => { do { g.font = f(tam); if (g.measureText(s).width <= max) break; tam -= 2; } while (tam > 20); return tam; };
    g.fillStyle = color; g.fillRect(0, 0, 1080, 1350);
    g.save(); g.translate(X, 760); g.fillStyle = '#ffffff22'; for (let i = 0; i < 14; i++) { g.rotate(Math.PI / 7); g.beginPath(); g.moveTo(0, 0); g.lineTo(-150, -1300); g.lineTo(150, -1300); g.fill(); } g.restore();
    const letras = (s, y, tam, col) => { g.font = `400 ${tam}px ${LI}`; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = tam * .2; g.strokeStyle = '#120a26'; g.strokeText(s, X, y); g.fillStyle = col; g.fillText(s, X, y); };
    letras(arribaTxt, 125, entra(arribaTxt, 70, 940, t => `400 ${t}px ${LI}`), '#ffffff');
    // el nombre en una o dos líneas parejas, lo más grande que entre
    const pal = nombre.toUpperCase().split(' '); let mejor = [pal.join(' ')], peor = 1e9; g.font = `400 100px ${LI}`;
    for (let i = 1; i < pal.length; i++) { const a = pal.slice(0, i).join(' '), b = pal.slice(i).join(' '), w = Math.max(g.measureText(a).width, g.measureText(b).width); if (w < peor) { peor = w; mejor = [a, b]; } }
    const tam = Math.min(...mejor.map(s => entra(s, 136, 940, t => `400 ${t}px ${LI}`))), alt = tam * 1.03; mejor.forEach((s, i) => letras(s, 150 + alt * (i + 1) - tam * .08, tam, '#ffcc33'));
    const arriba = 150 + alt * mejor.length + 28, alto = 925 - arriba, ancho = alto * muneco.naturalWidth / muneco.naturalHeight;
    g.fillStyle = '#0003'; g.beginPath(); g.ellipse(X, 912, ancho * .62, 24, 0, 0, 7); g.fill(); g.drawImage(muneco, X - ancho / 2, arriba, ancho, alto); cara(g, k, X - ancho / 2, arriba, alto / muneco.naturalHeight);
    g.fillStyle = '#120a26'; caja(70, 945, 940, 246, 30);
    datos.forEach(([a, b], i) => { const y = 1014 + i * 68; g.textAlign = 'left'; g.font = '800 41px Nunito,sans-serif'; g.fillStyle = '#fff'; g.fillText(a, 110, y); const w = g.measureText(a).width; entra(b, 45, 830 - w, t => `400 ${t}px ${LI}`); g.textAlign = 'right'; g.fillStyle = '#ffcc33'; g.fillText(b, 970, y); });
    g.fillStyle = '#120a26'; g.fillRect(0, 1210, 1080, 140);
    g.font = `400 62px ${LI}`; g.textAlign = 'left'; const a = 'IMPULSO ', cs = ['#ef4656', '#4d8dff', '#3fc46b', '#ffcc33', '#ef4656']; let x = X - g.measureText(a + 'PARTY').width / 2;
    g.fillStyle = '#8cffda'; g.fillText(a, x, 1302); x += g.measureText(a).width; [...'PARTY'].forEach((l, i) => { g.fillStyle = cs[i]; g.fillText(l, x, 1302); x += g.measureText(l).width; });
    return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/png'));
  }
  const cartel = s => decir(s);
  async function compartir() {
    const n = T1.personajes[quien][idioma][0], url = direccion().split('?')[0] + '#test=' + T1.id, text = L(`${T1.es[0]} soy ${n[0].toLowerCase() + n.slice(1)}. Hacelo vos, que seguro te sale peor.`, `I got ${n[0].toLowerCase() + n.slice(1)}. Take it, yours will be worse.`), wa = 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url);
    if (tactil && navigator.share) {   // celular: la lista de apps, con la foto
      try {
        const f = foto && new File([foto], 'impulso-party.png', { type: 'image/png' });
        await navigator.share(f && navigator.canShare && navigator.canShare({ files: [f] }) ? { files: [f], text: text + ' ' + url } : { text, url }); return;
      } catch (e) { if (e.name === 'AbortError') return; }
    } else if (foto && navigator.clipboard && window.ClipboardItem) {   // compu: copia la foto y abre WhatsApp con el texto
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': foto })]); cartel(L('Foto copiada. En el chat, pegala con Ctrl + V', 'Picture copied. Paste it in the chat with Ctrl + V')); await new Promise(r => setTimeout(r, 1300)); } catch { }
    }
    open(wa, '_blank', 'noopener,noreferrer');
  }
  // un link puede abrir un test directo: #test=asado
  function leerTest() { const m = /^#test=([a-z]{2,20})$/.exec(location.hash), t = m && disponibles().find(x => x.id === m[1]); if (!t) return false; $('quien').scrollIntoView({ behavior: 'instant' }); empezar(t); return true; }
  addEventListener('hashchange', leerTest);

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
  if (!leerTest()) lista();
  return { idioma() { pista(); if (est !== 'lista' && !T1[idioma]) return lista(); ({ lista, pregunta, chicana, resultado })[est](); }, _: () => ({ est, T1, votos }) };
})();
