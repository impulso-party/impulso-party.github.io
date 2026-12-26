// "Probá el empujón": cargar, soltar y hacer rebotar al otro sobre el agua.
window.Lago = (() => {
  const cv = $('lago'), g = cv.getContext('2d'), boton = $('empujar'), res = $('res'), retar = $('retar');
  const FIG = [0, 1, 2, 3].map(i => { const m = new Image(); m.src = `m/r${i}.webp`; m.onload = pedir; return m; });
  const COLOR = ['#ef4656', '#4d8dff', '#3fc46b', '#ffcc33'], NOMBRE = { es: ['rojo', 'azul', 'verde', 'amarillo'], en: ['red one', 'blue one', 'green one', 'yellow one'] };
  const G = 15, ALTO = 1.25, FIGH = 1.75, VENT = .17;
  let W = 0, H = 0, esc = 1, est = 'listo', quien = 3, carga = 0, tc = 0, x = 0, y = 0, vx = 0, vy = 0, giro = 0, vg = 0, cam = 0, golpe = 0, toque = -9, gastado = false, reb = 0, t = 0, finT = 0, metros = 0, sacude = 0;
  let record = +(leer('empujon') || 0), gotas = [], ondas = [], cartel = null, corre = false, ant = 0, visible = false;
  const nums = n => idioma === 'en' ? n.toFixed(1) : n.toFixed(1).replace('.', ',');

  // sonidos del juego (se cargan con el primer toque)
  let audio = null, mudo = leer('mudo') === '1'; const son = {};
  function oir() {
    if (mudo) return; try {
      if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); for (const n of ['charge', 'golpe', 'agua', 'rebote', 'grito', 'bravo']) fetch(`m/s_${n}.mp3`).then(r => r.arrayBuffer()).then(b => audio.decodeAudioData(b)).then(b => son[n] = b).catch(() => { }); }
      if (audio.state === 'suspended') audio.resume();
    } catch { }
  }
  function sonar(n, vol = 1, tono = 1) { if (mudo || !audio || !son[n]) return; const s = audio.createBufferSource(), v = audio.createGain(); s.buffer = son[n]; s.playbackRate.value = tono; v.gain.value = vol; s.connect(v).connect(audio.destination); s.start(); return s; }
  const temblar = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch { } };
  let carg = null; const cortar = () => { try { if (carg) carg.stop(); } catch { } carg = null; };
  const btSon = $('sonido'), textoSon = () => { btSon.textContent = T(mudo ? 'Sin sonido' : 'Con sonido'); btSon.setAttribute('aria-pressed', String(!mudo)); };
  btSon.onclick = () => { mudo = !mudo; guardar('mudo', mudo ? '1' : ''); if (mudo) cortar(); else oir(); textoSon(); };
  // desafío: el link trae la marca del amigo
  let reto = 0;
  function leerReto() { const m = /^#reto=(\d{1,4}(?:\.\d)?)$/.exec(location.hash); if (!m) return; reto = +m[1]; res.textContent = avisoReto(); $('proba').scrollIntoView(); }
  const avisoReto = () => idioma === 'en' ? `You have been challenged: beat ${nums(reto)} m` : `Te desafiaron: superá los ${nums(reto)} m`;

  function medir() { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); esc = Math.max(36, Math.min(H / 6.6, W / 9)); pedir(); }
  const nivel = () => { const c = tc * 1.25 % 2; return c < 1 ? c * c * (3 - 2 * c) : 1 - (c - 1) * (c - 1) * (3 - 2 * (c - 1)); };
  function texto() { textoSon(); if (reto && est === 'listo') res.textContent = avisoReto(); boton.textContent = T(est === 'carga' ? '¡Soltá!' : est === 'vuelo' ? '¡Tocá al caer!' : est === 'fin' ? 'Otra vez' : 'Mantené apretado'); if (est === 'fin') decir(); retar.textContent = T('Desafiá a un amigo'); }
  function decir() {
    const n = NOMBRE[idioma][quien], m = nums(metros), nuevo = metros >= record && metros > 0;
    if (reto) { const g = metros > reto; res.textContent = idioma === 'en' ? `${m} m. ${g ? 'You beat the challenge! Send it back.' : `You are ${nums(reto - metros)} m short.`}` : `${m} m. ${g ? '¡Le ganaste al desafío! Devolvéselo.' : `Te faltan ${nums(reto - metros)} m para ganarle.`}`; return; }
    res.textContent = idioma === 'en' ? `You sent the ${n} flying ${m} m. ${nuevo ? 'New record!' : 'Your record: ' + nums(record) + ' m'}` : `Mandaste al ${n} a ${m} m. ${nuevo ? '¡Récord nuevo!' : 'Tu récord: ' + nums(record) + ' m'}`;
  }
  function apretar() {
    oir();
    if (est === 'fin') { if (t - finT < .35) return; let q; do q = 1 + Math.random() * 3 | 0; while (q === quien); quien = q; est = 'listo'; x = y = vx = vy = giro = cam = reb = golpe = 0; gotas = []; ondas = []; cartel = null; res.textContent = reto ? avisoReto() : ''; }
    if (est === 'listo') { est = 'carga'; tc = 0; cortar(); carg = sonar('charge', .35); }
    else if (est === 'vuelo' && !gastado) { gastado = true; toque = t; }
    texto(); pedir();
  }
  function soltar() {
    if (est !== 'carga') return;
    carga = nivel(); est = 'vuelo'; golpe = t; const v = 5 + 13.5 * carga; vx = v * .8; vy = v * .62; vg = 3 + carga * 7; sacude = carga * .22; gastado = false; toque = -9; cortar(); sonar('golpe', .5 + carga * .5); setTimeout(() => sonar('grito', .6, 1.1), 70); temblar(20 + carga * 40);
    if (carga > .95) cartel = [idioma === 'en' ? 'PERFECT!' : '¡PERFECTO!', t];
    texto(); pedir();
  }
  function soltarNada() { if (est === 'carga') { cortar(); est = 'listo'; texto(); } }
  function salpicar(px, f) { for (let i = 0; i < 10 + f * 12; i++) gotas.push([px + (Math.random() - .5) * .8, 0, vx * .35 + (Math.random() - .5) * 5 * f, 2 + Math.random() * 6 * f, .05 + Math.random() * .09]); ondas.push([px, t]); }
  function paso(dt) {
    t += dt; if (est === 'carga') tc += dt; sacude = Math.max(0, sacude - dt);
    if (est === 'vuelo') {
      x += vx * dt; y += vy * dt; vy -= G * dt; giro += vg * dt;
      if (y <= -ALTO && vy < 0) {
        y = -ALTO; const bien = t - toque < VENT; salpicar(x, Math.min(1.2, vx / 11));
        if (bien) { reb++; vy = 8.2 * Math.pow(.955, reb); vx *= .955; vg = 9; cartel = [reb > 1 ? '×' + reb : (idioma === 'en' ? 'BOUNCE!' : '¡REBOTE!'), t]; sacude = .1; sonar('rebote', .8, 1 + reb * .06); temblar(18); }
        else { sonar('agua', Math.min(1, .35 + vx * .05), .95 + Math.random() * .15); vy = -vy * .42; vx *= .6; vg *= .6; }
        gastado = false; toque = -9;
        if (vx < 2.4 || vy < 1.3) { est = 'fin'; finT = t; metros = Math.max(0, x); if (metros > record) { record = metros; guardar('empujon', record); } if ((reto && metros > reto) || (metros >= record && metros > 20)) sonar('bravo', .6); decir(); retar.hidden = false; texto(); }
      }
    }
    if (est === 'fin') { y = -ALTO - .62 + Math.sin(t * 2.4) * .06; giro += (Math.round(giro / 6.2832) * 6.2832 - giro) * Math.min(1, dt * 7); }
    const meta = Math.max(0, x - W / esc * .22); cam += (meta - cam) * Math.min(1, dt * 9);
    for (const p of gotas) { p[0] += p[2] * dt; p[1] += p[3] * dt; p[3] -= G * dt; } gotas = gotas.filter(p => p[1] > -.2); ondas = ondas.filter(o => t - o[1] < 1.4);
  }
  function figura(i, px, py, alto, ang, ex, ey, asusto) {
    const m = FIG[i]; if (!m.complete || !m.naturalWidth) return; const h = alto * esc, w = h * m.naturalWidth / m.naturalHeight;
    g.save(); g.translate(px, py - h / 2); g.rotate(ang); g.scale(ex, ey); g.drawImage(m, -w / 2, -h / 2, w, h);
    if (asusto) { g.fillStyle = '#17101f'; g.fillRect(-w * .1, -h * .175, w * .2, h * .075); g.fillStyle = '#e2566b'; g.fillRect(-w * .055, -h * .128, w * .11, h * .028); }
    g.restore();
  }
  function letras(s, px, py, tam, color) { g.font = `400 ${tam}px "Lilita One",Impact,sans-serif`; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = tam * .22; g.strokeStyle = '#120a26'; g.strokeText(s, px, py); g.fillStyle = color; g.fillText(s, px, py); }
  function dibujar() {
    const sx = sacude ? (Math.random() - .5) * sacude * 50 : 0, sy = sacude ? (Math.random() - .5) * sacude * 50 : 0;
    // si vuela muy alto, la cámara sube con él
    const sube = Math.max(0, (y + FIGH + ALTO + .5) * esc - H * .66), agua = H * .8 + sube + sy, X = m => (m - cam) * esc + W * .3 + sx, Y = m => agua - (m + ALTO) * esc;
    const c = g.createLinearGradient(0, 0, 0, H); c.addColorStop(0, '#1a1333'); c.addColorStop(.75, '#5a4290'); g.fillStyle = c; g.fillRect(0, 0, W, H);
    // luces del fondo, más lentas que el agua
    for (let i = 0; i < 26; i++) { const ancho = W + 60, px = ((i * 173 - cam * esc * .25) % ancho + ancho) % ancho - 30, py = (i * 97) % (H * .62) + sube * .3; g.fillStyle = COLOR[i % 4]; g.globalAlpha = .5; g.beginPath(); g.arc(px, py, 2 + i % 3, 0, 7); g.fill(); } g.globalAlpha = 1;
    // agua
    g.fillStyle = '#1f7fd1'; g.fillRect(0, agua, W, H + 400); g.fillStyle = '#7fd4ff'; g.beginPath(); g.moveTo(0, agua + 8);
    for (let px = 0; px <= W + 12; px += 12) g.lineTo(px, agua - 3 + Math.sin((px / esc + cam) * 2.1 + t * 2.6) * 3); g.lineTo(W, agua + 8); g.fill();
    // boyas cada 10 metros y la bandera del récord
    for (let m = Math.max(10, Math.floor(cam / 10) * 10 - 10); X(m) < W + 60; m += 10) { const px = X(m), py = agua + Math.sin(m + t * 2) * 3; g.fillStyle = '#ef4656'; g.beginPath(); g.arc(px, py, esc * .22, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(px - esc * .22, py - esc * .06, esc * .44, esc * .12); letras(m + ' m', px, py + esc * .85, Math.max(15, esc * .42), '#fff'); }
    const bandera = (m, color, alto) => { const px = X(m); if (px < -90 || px > W + 40) return; g.fillStyle = '#fff'; g.fillRect(px - 2, agua - esc * alto, 4, esc * alto); g.fillStyle = color; g.beginPath(); g.moveTo(px + 2, agua - esc * alto); g.lineTo(px + esc * .85, agua - esc * (alto - .3)); g.lineTo(px + 2, agua - esc * (alto - .6)); g.fill(); };
    if (record > 0) bandera(record, '#ffcc33', 1.7);
    if (reto) { bandera(reto, '#ff5fa2', 2.7); letras(nums(reto) + ' m', X(reto), agua - esc * 2.95, Math.max(16, esc * .45), '#ffb3d2'); }
    // plataforma
    const b = X(.62); if (b > 0) { g.fillStyle = '#3a2766'; g.fillRect(-9, Y(0) + esc * .3, b + 9, H); g.fillStyle = '#ffcc33'; g.fillRect(-9, Y(0), b + 9, esc * .32); g.fillStyle = '#ef4656'; for (let px = b - esc * .5, k = 0; px > -esc; px -= esc, k++) g.fillRect(px, Y(0), esc * .5, esc * .32); }
    for (const o of ondas) { const e = (t - o[1]) / 1.4; g.strokeStyle = '#dff5ff'; g.globalAlpha = 1 - e; g.lineWidth = 3; g.beginPath(); g.ellipse(X(o[0]), agua + 4, esc * (.4 + e * 1.7), esc * (.1 + e * .28), 0, 0, 7); g.stroke(); } g.globalAlpha = 1;
    // el que empuja
    const f = est === 'carga' ? nivel() : 0, tras = est === 'vuelo' || est === 'fin' ? Math.max(0, 1 - (t - golpe) * 2.2) : 0, tiembla = f > .7 ? Math.sin(t * 60) * 1.6 : 0;
    figura(0, X(-1.75 - f * .35 + (est === 'vuelo' || est === 'fin' ? .55 + tras * .35 : 0)) + tiembla, Y(0), FIGH, -f * .22 + tras * .42, 1 + f * .1, 1 - f * .13, false);
    // el que vuela
    if (est === 'fin') { g.save(); g.beginPath(); g.rect(0, 0, W, agua + 2); g.clip(); figura(quien, X(x), Y(y), FIGH, giro, 1, 1, true); g.restore(); }
    else { const es = est === 'vuelo' ? 1 + Math.min(.16, Math.abs(vy) * .012) : 1 + Math.sin(t * 5) * .012; figura(quien, X(x), Y(y), FIGH, giro, 2 - es, es, est !== 'listo'); }
    g.fillStyle = '#dff5ff'; for (const p of gotas) { g.beginPath(); g.arc(X(p[0]), agua - p[1] * esc, p[4] * esc, 0, 7); g.fill(); }
    // barra de fuerza
    if (est === 'listo' || est === 'carga') { const bw = Math.min(W * .62, 380), bh = 26, bx = (W - bw) / 2, by = 22; g.fillStyle = '#120a26'; g.beginPath(); g.roundRect(bx - 5, by - 5, bw + 10, bh + 10, 14); g.fill(); g.fillStyle = '#3a2f5c'; g.beginPath(); g.roundRect(bx, by, bw, bh, 9); g.fill(); g.fillStyle = '#3fc46b'; g.fillRect(bx + bw * .9, by, bw * .1, bh); g.fillStyle = f > .9 ? '#8cffda' : '#ffcc33'; if (f > .02) { g.beginPath(); g.roundRect(bx, by, bw * f, bh, 9); g.fill(); } }
    else letras(nums(Math.max(0, est === 'fin' ? metros : x)) + ' m', W / 2, 54, 44, '#fff');
    if (cartel && t - cartel[1] < .8) { const e = Math.min(1, (t - cartel[1]) * 7); letras(cartel[0], W / 2, 104, 22 + 14 * e, '#8cffda'); }
  }
  function cuadro(ms) {
    if (!visible) { corre = false; return; }
    let dt = Math.min(.05, (ms - ant) / 1000); ant = ms; for (; dt > 0; dt -= 1 / 120) paso(Math.min(dt, 1 / 120)); dibujar(); requestAnimationFrame(cuadro);
  }
  function pedir() { if (visible && !corre) { corre = true; ant = performance.now(); requestAnimationFrame(cuadro); } }
  for (const e of [boton, cv]) {
    e.addEventListener('pointerdown', ev => { if (ev.button) return; try { e.setPointerCapture(ev.pointerId); } catch { } apretar(); });
    e.addEventListener('pointerup', soltar); e.addEventListener('pointercancel', soltarNada); e.addEventListener('contextmenu', ev => ev.preventDefault());
  }
  boton.addEventListener('keydown', ev => { if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); if (!ev.repeat) apretar(); } });
  boton.addEventListener('keyup', ev => { if (ev.key === ' ' || ev.key === 'Enter') soltar(); });
  boton.addEventListener('blur', soltarNada);
  retar.onclick = async () => {
    const s = idioma === 'en' ? `I shoved the ${NOMBRE.en[quien]} ${nums(metros)} m in Impulso Party. Can you beat me?` : `Mandé al ${NOMBRE.es[quien]} a ${nums(metros)} m en Impulso Party. ¿Me ganás?`, url = direccion() + '#reto=' + metros.toFixed(1);
    try { if (navigator.share) await navigator.share({ text: s, url }); else { await navigator.clipboard.writeText(s + ' ' + url); retar.textContent = T('Copiado: pegalo donde quieras'); setTimeout(texto, 2200); } }
    catch (e) { if (e.name !== 'AbortError') open('https://wa.me/?text=' + encodeURIComponent(s + ' ' + url), '_blank', 'noopener'); }
  };
  new IntersectionObserver(es => { visible = es[0].isIntersecting; pedir(); }).observe(cv);
  new ResizeObserver(medir).observe(cv);
  addEventListener('hashchange', leerReto); leerReto();
  texto();
  return { idioma: texto, sonar(n, v) { oir(); setTimeout(() => sonar(n, v), son[n] ? 0 : 350); }, _: () => ({ est, x, y, vy, metros, record, carga, nivel: nivel(), reb }) };
})();
