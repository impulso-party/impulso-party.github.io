// Comentarios: se guardan en Supabase. La clave de abajo es pública a propósito: solo deja mandar un comentario y leer los aprobados.
(() => {
  const BASE = 'https://papplwqeqausehlummqq.supabase.co/rest/v1/rpc/', CLAVE = 'sb_publishable_HK7aUw3-RW9migL3T19byg_IK3Kt0GS';
  const EN_BETA = [0, 3, 5, 2], L = (es, en) => idioma === 'en' ? en : es;
  const el = (tag, props = {}, ...hijos) => { const e = Object.assign(document.createElement(tag), props); e.append(...hijos); return e; };
  const f = $('comentar'), lista = $('cl'), aviso = $('ca'), boton = $('cb');
  let datos = null, todos = false, abierto = 0, estado = null, mandando = false;

  const pedir = async (cual, cuerpo) => {
    const r = await fetch(BASE + cual, { method: 'POST', headers: { apikey: CLAVE, 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo), credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!r.ok) throw r.status;
    return r.json();
  };
  const MENSAJES = {
    ok: ['¡Gracias! Lo leemos y, si está todo bien, aparece acá.', 'Thanks! We read it first, and if all is well it shows up here.'],
    apodo: ['El apodo tiene que tener entre 2 y 20 letras.', 'Your nickname needs 2 to 20 characters.'],
    texto: ['El comentario tiene que tener entre 3 y 300 letras.', 'Your comment needs 3 to 300 characters.'],
    estrellas: ['Te faltó elegir las estrellas.', 'Pick your stars first.'],
    link: ['No se pueden poner links.', 'Links are not allowed.'],
    espera: ['Ya mandaste varios. Probá de nuevo en una hora.', 'You already sent a few. Try again in an hour.'],
    lleno: ['Llegaron muchos comentarios juntos. Probá más tarde.', 'Too many comments at once. Try again later.'],
    repetido: ['Ese comentario ya lo recibimos.', 'We already got that comment.'],
    mal: ['No se pudo enviar. Revisá tu conexión y probá de nuevo.', 'It could not be sent. Check your connection and try again.'],
    yendo: ['Enviando…', 'Sending…']
  };
  const decir = c => { estado = c; aviso.textContent = c ? L(...MENSAJES[c]) : ''; aviso.className = c === 'ok' ? 'bien' : c && c !== 'yendo' ? 'mal' : ''; };
  const cuenta = () => { $('cn').textContent = `${f.texto.value.length}/300`; };

  function pintar() {
    if (!datos) { lista.replaceChildren(); return; }
    if (!datos.length) { lista.replaceChildren(el('p', { className: 'cv', textContent: L('Todavía no hay ninguno. Estrenalo vos.', 'None yet. Be the first.') })); return; }
    const ver = todos ? datos : datos.slice(0, 6);
    lista.replaceChildren(...ver.map(c => {
      const n = Math.max(1, Math.min(5, c.estrellas | 0)), j = JUEGOS[c.juego];
      const est = el('span', { className: 'ce5', textContent: '★'.repeat(n) + '☆'.repeat(5 - n) });
      est.setAttribute('role', 'img'); est.setAttribute('aria-label', L(`${n} de 5 estrellas`, `${n} out of 5 stars`));
      const pie = el('footer', {}, el('time', { dateTime: c.creado, textContent: new Date(c.creado).toLocaleDateString(idioma === 'en' ? 'en-US' : 'es-AR', { day: 'numeric', month: 'long' }) }));
      if (c.juego !== null && j) pie.append(' · ' + L('Favorito: ', 'Favourite: ') + j[idioma][0]);
      return el('article', {}, el('header', {}, el('b', { textContent: c.apodo }), est), el('p', { textContent: c.texto }), pie);
    }));
    if (datos.length > ver.length) lista.append(el('button', { type: 'button', className: 'btn claro', textContent: L('Ver más comentarios', 'See more comments'), onclick: () => { todos = true; pintar(); } }));
  }
  function opciones() {
    const s = f.juego, v = s.value;
    s.replaceChildren(el('option', { value: '', textContent: L('Elegí uno (opcional)', 'Pick one (optional)') }), ...EN_BETA.map(i => el('option', { value: i, textContent: JUEGOS[i][idioma][0] })));
    s.value = v;
  }
  window.Comentarios = { idioma() { opciones(); pintar(); decir(estado); } };

  f.texto.oninput = cuenta;
  f.addEventListener('input', () => { if (estado && estado !== 'yendo') decir(null); });
  f.onsubmit = async e => {
    e.preventDefault(); if (mandando) return;
    const apodo = f.apodo.value.trim(), texto = f.texto.value.trim(), estrellas = +f.estrellas.value;
    if (!estrellas) { decir('estrellas'); f.querySelector('[name=estrellas]').focus(); return; }
    if (apodo.length < 2) { decir('apodo'); f.apodo.focus(); return; }
    if (texto.length < 3) { decir('texto'); f.texto.focus(); return; }
    // casilla invisible: solo la completan los programas de spam. Tampoco se manda nada en los primeros 2 segundos.
    if (f.web.value || Date.now() - abierto < 2000) { decir('mal'); return; }
    mandando = boton.disabled = true; decir('yendo');
    try {
      const r = await pedir('comentar', { p_apodo: apodo, p_texto: texto, p_estrellas: estrellas, p_juego: f.juego.value === '' ? null : +f.juego.value, p_idioma: idioma });
      if (r === 'ok') { f.reset(); cuenta(); guardar('apodo', apodo); f.apodo.value = apodo; }
      decir(MENSAJES[r] ? r : 'mal');
    } catch { decir('mal'); }
    mandando = boton.disabled = false;
  };
  f.apodo.value = leer('apodo') || '';
  // los comentarios se piden recién cuando el visitante se acerca a esta parte
  new IntersectionObserver((es, o) => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); abierto = Date.now(); pedir('ver_comentarios', {}).then(d => { if (Array.isArray(d)) { datos = d; pintar(); } }).catch(() => { }); }, { rootMargin: '600px' }).observe($('opiniones'));
  opciones(); cuenta();
})();
