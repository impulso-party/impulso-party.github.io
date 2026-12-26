// CUANDO ESTÉ LA BETA: poner acá el link del instalador y los botones pasan a "Descargar la beta".
const DESCARGA = 'https://github.com/impulso-party/impulso-party.github.io/releases/download/v0.10.2/Impulso-Party-Beta-0.10.2-Instalador.exe';
const PESO = '176 MB';

const $ = id => document.getElementById(id);
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
let idioma = leer('idioma') || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
const T = s => idioma === 'en' ? (EN[s] ?? s) : s;
const direccion = () => location.href.split('#')[0];

// ---------- minijuegos ----------
$('mos').innerHTML = JUEGOS.map((j, i) =>
  `<article style="--c:${j.c}"><video class="loop" data-n="j${i}" muted loop playsinline preload="none"></video><div><h3 data-j="${i},0"></h3><p data-j="${i},1"></p><button type="button" data-abrir="${i}">Mapas y un truco</button></div></article>`).join('');

// ---------- clips: se mueven solo mientras se ven, y el visitante los puede pausar ----------
let quieto = leer('clips') === 'pausa' || (!!(navigator.connection && navigator.connection.saveData) && leer('clips') !== 'anda');
const enPantalla = new Set();
const correr = v => { if (!v.src) return; if (!quieto && !document.hidden) { v.muted = true; v.play().catch(() => { }); } };
const correrTodos = () => { enPantalla.forEach(correr); if ($('ficha').open) correr($('fv')); };
const ver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { enPantalla.add(e.target); correr(e.target); } else { enPantalla.delete(e.target); e.target.pause(); } }), { threshold: .15 });
// el archivo de cada clip se pide recién cuando está por aparecer
document.querySelector('.hero video').dataset.n = innerWidth < 700 ? 'hero_c' : 'hero';
const pedirClip = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const v = e.target; pedirClip.unobserve(v); v.poster = `m/${v.dataset.n.replace('_c', '')}.webp`; v.src = `m/${v.dataset.n}.mp4`; if (enPantalla.has(v)) correr(v); }), { rootMargin: '500px' });
document.querySelectorAll('.loop').forEach(v => { pedirClip.observe(v); ver.observe(v); });
// si el navegador no los dejó arrancar solos (ahorro de batería), arrancan con el primer toque o al volver a la pestaña
document.addEventListener('visibilitychange', correrTodos);
document.addEventListener('pointerdown', correrTodos, { once: true });
const textoClips = () => { $('clips').textContent = T(quieto ? 'Mover los videos' : 'Pausar los videos'); };
$('clips').onclick = () => { quieto = !quieto; guardar('clips', quieto ? 'pausa' : 'anda'); if (quieto) document.querySelectorAll('.loop,#fv').forEach(v => v.pause()); else correrTodos(); textoClips(); };

let abierto = 0;
function ficha(i) {
  abierto = (i + JUEGOS.length) % JUEGOS.length;
  const j = JUEGOS[abierto], [n, d, tit, lista, a, b, truco] = j[idioma], v = $('fv');
  $('ficha').style.setProperty('--c', j.c);
  $('ft').textContent = n; $('fd').textContent = d; $('fm').textContent = tit; $('fc').textContent = truco;
  $('fl').innerHTML = lista.map(x => `<li>${x}</li>`).join('');
  $('fb').innerHTML = `<span><kbd>A</kbd>${a}</span><span><kbd>B</kbd>${b}</span>`;
  if (!v.src.endsWith(`m/g${abierto}.mp4`)) { v.poster = `m/g${abierto}.webp`; v.src = `m/g${abierto}.mp4`; }
  correr(v);
}
document.querySelectorAll('[data-abrir]').forEach(b => b.onclick = () => { $('ficha').showModal(); ficha(+b.dataset.abrir); $('ficha').scrollTop = 0; });
$('fa').onclick = () => ficha(abierto - 1);
$('fs').onclick = () => ficha(abierto + 1);
$('fx').onclick = () => $('ficha').close();
$('ficha').onclick = e => { if (e.target === $('ficha')) $('ficha').close(); };
$('ficha').onclose = () => $('fv').pause();
$('ficha').onkeydown = e => { if (e.key === 'ArrowRight') ficha(abierto + 1); if (e.key === 'ArrowLeft') ficha(abierto - 1); };

// ---------- beta ----------
if (DESCARGA) {
  document.querySelectorAll('.bajar').forEach(b => { b.href = DESCARGA; b.textContent = 'Descargar la beta'; });
  document.querySelector('[data-cuando]').textContent = 'Ya. Tocá “Descargar la beta” desde una computadora con Windows. Si aparece un aviso azul, elegí “Más información” y “Ejecutar de todas formas”: sale porque el instalador todavía no tiene firma digital.';
}

// ---------- contador de descargas ----------
// GitHub cuenta las descargas solo; acá se suman las de todas las versiones. Si no contesta, el contador no aparece.
let bajadas = 0;
function contador() {
  document.querySelectorAll('[data-baj]').forEach(p => {
    p.hidden = !(bajadas > 0); if (p.hidden) return;
    const b = document.createElement('b'); b.textContent = bajadas.toLocaleString(idioma === 'en' ? 'en-US' : 'es-AR');
    p.replaceChildren(b, idioma === 'en' ? (bajadas === 1 ? ' download so far' : ' downloads so far') : (bajadas === 1 ? ' descarga hasta ahora' : ' descargas hasta ahora'));
  });
}
async function contar() {
  try { const g = JSON.parse(leer('bajadas')); if (g && Number.isInteger(g.n)) { bajadas = g.n; contador(); if (Date.now() - g.t < 6e5) return; } } catch { }
  try {
    const r = await fetch('https://api.github.com/repos/impulso-party/impulso-party.github.io/releases?per_page=100', { credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!r.ok) return;
    const n = (await r.json()).flatMap(v => v.assets).filter(a => /\.(exe|zip)$/i.test(a.name)).reduce((s, a) => s + a.download_count, 0);
    if (Number.isInteger(n)) { bajadas = n; guardar('bajadas', JSON.stringify({ n, t: Date.now() })); contador(); }
  } catch { }
}

// ---------- idioma ----------
const textos = [], atributos = [];
{
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('script,style,.logo,#ficha h3,#fl,#fb,#idioma,#clips,#qp,#pista,#aviso') || !n.data.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  while (w.nextNode()) textos.push([w.currentNode, w.currentNode.data.trim(), w.currentNode.data]);
  document.querySelectorAll('[aria-label],img[alt]').forEach(e => { if (e.id === 'idioma') return; const a = e.hasAttribute('aria-label') ? 'aria-label' : 'alt'; const s = e.getAttribute(a); if (EN[s]) atributos.push([e, a, s]); });
}
// en el celu, el tráiler parado; en la compu o en inglés, el apaisado
const angosto = matchMedia('(max-width:700px) and (orientation:portrait)');
function trailer() {
  const v = $('tra'), alto = angosto.matches && idioma === 'es', src = alto ? 'm/trailer_v.mp4' : idioma === 'en' ? 'm/trailer_en.mp4' : 'm/trailer.mp4';
  if (v.getAttribute('src') === src || (!v.paused && !v.ended && v.dataset.idioma === idioma)) return;
  v.dataset.idioma = idioma; v.classList.toggle('alto', alto); v.poster = alto ? 'm/trailer_v.webp' : 'm/trailer.webp'; v.src = src;
}
angosto.addEventListener('change', trailer);
function traducir() {
  document.documentElement.lang = idioma === 'en' ? 'en' : 'es-AR';
  for (const [n, limpio, entero] of textos) n.data = entero.replace(limpio, () => T(limpio));
  for (const [e, a, s] of atributos) e.setAttribute(a, T(s));
  document.querySelectorAll('[data-j]').forEach(e => { const [i, k] = e.dataset.j.split(','); e.textContent = JUEGOS[i][idioma][k]; });
  if (DESCARGA) document.querySelectorAll('[data-nota]').forEach(p => p.textContent = `${idioma === 'en' ? 'Free' : 'Gratis'} · Windows 10 / 11 · ${PESO}`);
  contador();
  const b = $('idioma'); b.textContent = idioma === 'en' ? 'ES' : 'EN'; b.lang = idioma === 'en' ? 'es' : 'en'; b.setAttribute('aria-label', idioma === 'en' ? 'Español' : 'English');
  trailer();
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent((idioma === 'en' ? 'Look at this game, we have to play it: ' : 'Miren este juego, lo tenemos que jugar: ') + direccion());
  textoClips();
  if (window.Lago) Lago.idioma();
  if (window.Extras) Extras.idioma();
  if (window.Comentarios) Comentarios.idioma();
}
$('idioma').onclick = () => { idioma = idioma === 'en' ? 'es' : 'en'; guardar('idioma', idioma); traducir(); };
traducir();
contar();
