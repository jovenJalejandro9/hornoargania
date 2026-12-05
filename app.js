/* Horno Argania · mostrador de portada, estado del horno y «Reserva tu pan». Sin dependencias. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const CORREO = 'arganiapanaderia@gmail.com';
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conRaton = matchMedia('(hover: hover) and (pointer: fine)');
  const movil = matchMedia('(max-width: 1199px)');

  // Carta de pan de Horno Argania, tal cual. foto = pieza de la serie del mostrador.
  const DIARIOS = [
    { id: 'barra', n: 'Barra artesana', c: 'Trigo blanco con masa madre y levadura.', foto: 'barra' },
    { id: 'picos', n: 'Pan de picos candeal', c: 'Trigo blanco con masa madre y levadura.', foto: 'picos' },
    { id: 'molde-int', n: 'Molde integral 100 %', c: 'Trigo integral grano entero con masa madre.', foto: 'molde' },
    { id: 'brioche', n: 'Pan brioche', c: 'Trigo blanco, mantequilla, huevos, leche, azúcar, masa madre y levadura.', foto: 'brioche' },
    { id: 'barra-peq', n: 'Barra artesana pequeña', c: 'Trigo blanco con masa madre y levadura.' },
    { id: 'payes-red', n: 'Payés redondo', c: 'Trigo blanco con masa madre y levadura.' },
    { id: 'payes-molde', n: 'Payés molde', c: 'Trigo blanco con masa madre y levadura.' },
    { id: 'payes-int', n: 'Payés integral 72 %', c: '72 % trigo integral con masa madre y levadura.' },
    { id: 'espelta-blanca', n: 'Molde de espelta blanca solo masa madre', c: 'Harina de espelta con masa madre de espelta.' },
    { id: 'candeal', n: 'Pan candeal redondo', c: 'Trigo blanco con masa madre y levadura.' },
    { id: 'semillas', n: 'Pan con semillas', c: 'Trigo blanco 85 %, integral 15 % de trigo y centeno con masa madre, levadura y variedad de semillas.' },
    { id: 'espelta-int', n: 'Espelta integral 100 %', c: 'Espelta integral grano entero con masa madre de espelta y levadura.' },
  ];
  const ESPECIALES = {
    2: [
      { id: 'lino', n: 'Molde de semillas de lino', c: 'Trigo blanco con masa madre, miel bio y semillas de linaza.' },
      { id: 'molletes', n: 'Molletes de Antequera', c: 'Trigo blanco con AOVE, masa madre y levadura.' },
      { id: 'enriquecido', n: 'Molde enriquecido con AOVE y leche fresca', c: 'Trigo blanco con masa madre, levadura, leche fresca y aceite de oliva virgen extra.' },
      { id: 'sarraceno', n: 'Pan de sarraceno ecológico', c: 'Trigo sarraceno ecológico con masa madre de sarraceno, psyllium, levadura, sal y AOVE.' },
      { id: 'centeno-int', n: 'Centeno integral 70 %', c: 'Centeno integral de grano completo 70 %, trigo blanco 30 %, masa madre de centeno y levadura.' },
    ],
    4: [
      { id: 'hogaza', n: 'Hogaza de trigo blanco solo masa madre', c: 'Trigo blanco solo masa madre.', foto: 'hogaza' },
      { id: 'espelta-semillas', n: 'Molde de espelta semiintegral con semillas', c: 'Espelta integral 50 %, espelta blanca 50 % con masa madre de espelta, levadura y semillas.' },
    ],
    6: [
      { id: 'pimenton', n: 'Pan con pimentón, ajo, orégano y AOVE', c: 'Harina de trigo, masa madre y levadura.', foto: 'pimenton' },
      { id: 'arandanos', n: 'Pan con arándanos y avellanas', c: 'Harina de trigo blanco, centeno integral, masa madre de trigo y centeno y levadura.' },  // sin foto: ninguna foto suya rotulada lo muestra (gmaps_23 era una suposición)
      { id: 'leon', n: 'Hogaza de León', c: 'Harina de trigo, harina de centeno integral, masa madre y levadura.' },
      { id: 'cerveza', n: 'Pan de cerveza', c: 'Trigo blanco, integral, centeno integral, masa madre de trigo y centeno, levadura, cerveza y miel.' },
      { id: 'pasas', n: 'Pan con pasas y nueces', c: 'Harina de trigo, centeno integral, masa madre de trigo y centeno y levadura.' },
      { id: 'centeno-molde', n: 'Molde de centeno 70 %', c: 'Centeno integral 70 % y trigo blanco 30 % con masa madre de centeno y levadura.' },
      { id: 'espelta-hogaza', n: 'Hogaza de espelta blanca', c: 'Harina de espelta con masa madre de espelta y levadura.' },
    ],
  };
  const DIAS = { 2: 'martes', 4: 'jueves', 6: 'sábado' };
  // Festivos nacionales y de la Comunidad de Madrid que caen en día de horno: no se ofrecen.
  const FESTIVOS = new Set(['2026-03-21', '2026-04-02', '2026-04-03', '2026-05-01', '2026-05-02', '2026-06-24', '2026-08-15', '2026-10-12', '2026-11-02', '2026-12-07', '2026-12-08', '2026-12-25', '2027-01-01', '2027-01-06', '2027-03-19', '2027-03-25', '2027-03-26', '2027-05-01', '2027-08-16', '2027-10-12', '2027-11-01', '2027-12-06', '2027-12-08', '2027-12-25', '2028-01-01', '2028-01-06']);
  const HORARIO = { 2: [[600, 915], [1020, 1200]], 4: [[600, 915], [1020, 1200]], 6: [[600, 900]] };
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const NOMBRE_DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const clave = (f) => f.toISOString().slice(0, 10);

  // Hora de Tres Cantos, aunque el visitante esté en otro huso.
  const ahoraMadrid = () => {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(new Date()).reduce((o, x) => (o[x.type] = x.value, o), {});
    const f = new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
    return { fecha: f, dia: f.getUTCDay(), min: (+p.hour % 24) * 60 + +p.minute };
  };
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const sumaDias = (f, n) => new Date(f.getTime() + n * 864e5);
  const fechaLarga = (f) => `${f.getUTCDate()} de ${MESES[f.getUTCMonth()]}`;
  const fechaCorta = (f) => `${f.getUTCDate()} ${MESES[f.getUTCMonth()].slice(0, 3)}`;
  const abre = (f, d) => HORARIO[d] && !FESTIVOS.has(clave(f));

  /* ---------- Abierto ahora / cerrado · abre… ---------- */
  function estado() {
    const { dia, min, fecha } = ahoraMadrid();
    let txt, abierto = 'no';
    const tramos = abre(fecha, dia) ? HORARIO[dia] : null;
    const ahora = tramos && tramos.find(([a, b]) => min >= a && min < b);
    const luego = tramos && tramos.find(([a]) => min < a);
    if (ahora) { txt = `Abierto · hasta las ${hhmm(ahora[1])}`; abierto = 'si'; }
    else if (luego) txt = `Cerrado · abre hoy a las ${hhmm(luego[0])}`;
    else {
      for (let i = 1; i <= 14; i++) {
        const f = sumaDias(fecha, i), d = f.getUTCDay();
        if (abre(f, d)) { txt = `Cerrado · abre ${i === 1 ? 'mañana' : `el ${NOMBRE_DIA[d]}`} a las ${hhmm(HORARIO[d][0][0])}`; break; }
      }
    }
    $$('[data-estado]').forEach((el) => { el.dataset.abierto = abierto; el.querySelector('span').textContent = txt; });
  }

  /* ---------- Mostrador de portada: un temporizador, se para para siempre al primer toque ---------- */
  const SERIE = [
    { f: 'hogaza', n: 'Hogaza de trigo, solo masa madre', d: 'Los jueves' },
    { f: 'pimenton', n: 'Pan con pimentón, ajo y orégano', d: 'Los sábados' },
    { f: 'picos', n: 'Pan de picos candeal', d: 'Martes, jueves y sábado' },
    { f: 'barra', n: 'Barra artesana', d: 'Martes, jueves y sábado' },
    { f: 'molde', n: 'Molde integral 100 %', d: 'Martes, jueves y sábado' },
    { f: 'brioche', n: 'Pan brioche', d: 'Martes, jueves y sábado' },
    { f: 'croissant', n: 'Croissant de mantequilla', d: 'Bollería del obrador' },
    { f: 'roscon', n: 'Roscón de Reyes', d: 'Por encargo, en Navidad' },
  ];
  const fuente = (f, w) => `img/mostrador/${f}-${w}.webp?v=6`;
  function mostrador() {
    const escena = $('#escena'), figura = $('#mostrador');
    const nombre = $('#pieza-nombre'), dia = $('#pieza-dia');
    const piezas = SERIE.map((p, i) => {
      const img = new Image();
      img.srcset = `${fuente(p.f, 600)} 600w, ${fuente(p.f, 1000)} 1000w, ${fuente(p.f, 1600)} 1600w, ${fuente(p.f, 2400)} 2400w`;
      img.sizes = '(min-width: 960px) 60vw, 100vw';
      img.src = fuente(p.f, 1000);
      img.width = 2400; img.height = 2400; img.alt = p.n; img.className = 'mostrador__pieza'; img.decoding = 'async';
      if (i > 0) img.loading = 'lazy';
      escena.appendChild(img);
      return img;
    });
    let actual = -1, reloj = null, parado = reducido, encima = false, visible = true;
    const QUIETO = 2800;
    function ir(i) {
      i = (i + SERIE.length) % SERIE.length;
      if (i === actual) return;
      piezas.forEach((img, k) => img.classList.toggle('activa', k === i));
      nombre.textContent = SERIE[i].n; dia.textContent = SERIE[i].d;
      actual = i;
      // la siguiente ya se va cargando
      piezas[(i + 1) % piezas.length].loading = 'eager';
    }
    const programar = () => {
      clearTimeout(reloj); reloj = null;
      if (parado || encima || !visible || document.hidden) return;
      reloj = setTimeout(() => { reloj = null; ir(actual + 1); programar(); }, QUIETO + 600);
    };
    const tocar = (paso) => { parado = true; clearTimeout(reloj); reloj = null; ir(actual + paso); };
    $('#sig').addEventListener('click', () => tocar(1));
    $('#ant').addEventListener('click', () => tocar(-1));
    figura.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { encima = true; programar(); } });
    figura.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { encima = false; programar(); } });
    figura.addEventListener('focusin', () => { encima = true; programar(); });
    figura.addEventListener('focusout', () => { encima = false; programar(); });
    document.addEventListener('visibilitychange', programar);
    let x0 = null;
    escena.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    escena.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) tocar(e.clientX < x0 ? 1 : -1); x0 = null; });
    escena.addEventListener('pointercancel', () => { x0 = null; });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; programar(); }, { threshold: 0.25 }).observe(figura);
    ir(0); programar();
  }

  /* ---------- Reserva tu pan ---------- */
  const pedido = new Map(); // id -> {n, q, foto}
  let diaElegido = null, fechaElegida = null, franja = null;
  let verTodos = false, ultimo = null;   // id del último pan que has añadido
  const VISIBLES = () => (matchMedia('(max-width: 600px)').matches ? 3 : 4);
  const ESTRELLA = { 6: 'pimenton', 4: 'hogaza', 2: 'picos' };
  const TODOS = () => [...DIARIOS, ...ESPECIALES[2], ...ESPECIALES[4], ...ESPECIALES[6]];
  const porFoto = (f) => TODOS().find((p) => p.foto === f);

  function proximosDias() {
    const { fecha } = ahoraMadrid();
    const out = [];
    for (let i = 1; out.length < 3 && i < 30; i++) {   // desde mañana
      const f = sumaDias(fecha, i), d = f.getUTCDay();
      if (abre(f, d)) out.push({ d, f });
    }
    return out;
  }

  function pintarDias() {
    const caja = $('#dias'); caja.innerHTML = '';
    proximosDias().forEach((x, k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'dia'; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = `<span class="dia__nombre">${DIAS[x.d][0].toUpperCase() + DIAS[x.d].slice(1)}</span><span class="dia__fecha">${fechaCorta(x.f)}</span><span class="dia__extra">${ESPECIALES[x.d].length} panes solo ese día</span>`;
      b.addEventListener('click', () => elegirDia(x, b));
      caja.appendChild(b);
      if (k === 0) elegirDia(x, b, true);
    });
  }

  function elegirDia(x, boton, inicial) {
    const cambia = diaElegido !== x.d;
    diaElegido = x.d; fechaElegida = x.f;
    $$('.dia').forEach((b) => b.setAttribute('aria-pressed', b === boton ? 'true' : 'false'));
    const quitados = [];
    for (const [id, v] of [...pedido.entries()]) if (!DIARIOS.some((p) => p.id === id) && !ESPECIALES[x.d].some((p) => p.id === id)) { pedido.delete(id); quitados.push(v.n); }
    const aviso = $('#quitado');
    aviso.hidden = !quitados.length;
    aviso.textContent = quitados.length ? `${quitados.join(' y ')} no se ${quitados.length > 1 ? 'hacen' : 'hace'} el ${DIAS[x.d]}: ${quitados.length > 1 ? 'los' : 'lo'} hemos quitado.` : '';
    if (ultimo && !pedido.has(ultimo)) ultimo = [...pedido.keys()].pop() || null;
    if (HORARIO[x.d].length < 2 && franja === 'tarde') franja = null;
    $('#titulo-panes').textContent = `Los panes del ${DIAS[x.d]}`;
    $('#especiales-titulo').textContent = `Solo el ${DIAS[x.d]}`;
    pintarLista('lista-especiales', ESPECIALES[x.d], true);
    pintarLista('lista-diarios', DIARIOS, verTodos);
    pintarFranjas();
    verPrincipal();
    resumen();
    if (!inicial && cambia && !reducido) $('#lista-especiales').animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' });
  }

  function pintarLista(idLista, panes, todos) {
    const ul = document.getElementById(idLista); ul.innerHTML = '';
    panes.forEach((p, i) => {
      const li = document.createElement('li');
      li.className = 'pan' + (p.foto ? ' pan--foto' : '');
      li.dataset.id = p.id;
      if (!todos && i >= VISIBLES() && !pedido.has(p.id)) li.hidden = true;
      const q = pedido.get(p.id)?.q || 0;
      li.innerHTML = `<div class="pan__texto"><span class="pan__nombre" id="n-${p.id}">${p.n}</span><span class="pan__comp">${p.c}</span></div>
        <div class="contador" role="group" aria-labelledby="n-${p.id}">
          <button type="button" class="contador__b" data-a="-1" aria-label="Uno menos de ${p.n}" ${q ? '' : 'disabled'}><svg aria-hidden="true"><use href="#i-menos"/></svg></button>
          <output class="contador__n">${q}</output>
          <button type="button" class="contador__b" data-a="1" aria-label="Uno más de ${p.n}"><svg aria-hidden="true"><use href="#i-mas"/></svg></button>
        </div>${p.foto ? `<div class="pan__grande" hidden><img src="img/mostrador/${p.foto}-panel-700.webp?v=6" width="700" height="525" alt="${p.n}" loading="lazy"></div>` : ''}`;
      li.classList.toggle('elegido', q > 0);
      li.querySelectorAll('.contador__b').forEach((b) => b.addEventListener('click', () => cambiar(p, +b.dataset.a, li)));
      // con ratón: al pasar por encima, el pan se ve grande en el panel
      li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') mirar(p); });
      li.addEventListener('focusin', () => mirar(p));
      ul.appendChild(li);
    });
    marcarGrande();
  }

  function cambiar(p, paso, li) {
    const nq = Math.max(0, Math.min(20, (pedido.get(p.id)?.q || 0) + paso));
    if (nq) {
      const v = { n: p.n, q: nq, foto: p.foto };
      pedido.delete(p.id); pedido.set(p.id, v);   // lo último que tocas va al final del mensaje
    } else pedido.delete(p.id);
    if (paso > 0 && nq) ultimo = p.id;
    if (!nq && ultimo === p.id) ultimo = [...pedido.keys()].pop() || null;
    li.querySelector('output').textContent = nq;
    li.querySelector('[data-a="-1"]').disabled = !nq;
    li.classList.toggle('elegido', nq > 0);
    verPrincipal();
    marcarGrande();
    resumen();
  }

  // Lo que manda en el panel: el último pan con foto que has elegido o, si no, el pan estrella del día.
  // el último pan que has elegido (con su foto o, si no la tiene, su nombre sobre el mostrador) o, sin nada, el pan estrella del día
  const buscar = (id) => TODOS().find((x) => x.id === id);
  function verPrincipal() { const p = ultimo ? buscar(ultimo) : porFoto(ESTRELLA[diaElegido]); vitrina(p.foto || 'fondo', p); }

  // En móvil, el último pan con foto que eliges se ve grande en su propia fila.
  function marcarGrande() {
    $$('.pan__grande').forEach((g) => { const id = g.closest('.pan').dataset.id; g.hidden = !(ultimo === id && pedido.has(id)); });
  }

  let relojVitrina = null;
  function mirar(p) { clearTimeout(relojVitrina); vitrina(p.foto || 'fondo', p, true); }
  function vitrina(f, p = porFoto(f), señalado = false) {
    const caja = $('#vitrina-foto');
    if (!p) return;
    $$('.pan').forEach((li) => li.classList.toggle('viendo', señalado && li.dataset.id === p.id));
    $('#vitrina').classList.toggle('sin-foto', f === 'fondo');
    $('#vitrina-nombre').textContent = p.n;
    const solo = ESPECIALES[diaElegido].some((x) => x.id === p.id);
    $('#vitrina-comp').textContent = solo ? `Solo el ${DIAS[diaElegido]} · ${p.c}` : p.c;
    const actual = caja.querySelector('img.activa');
    if (actual && actual.dataset.f === f) return;
    caja.querySelectorAll('img:not(.activa)').forEach((x) => x.remove());
    const img = new Image();
    img.srcset = `img/mostrador/${f}-panel-700.webp?v=6 700w, img/mostrador/${f}-panel-1400.webp?v=6 1400w`;
    img.sizes = '(min-width: 1000px) 520px, 100vw';
    img.src = `img/mostrador/${f}-panel-700.webp?v=6`; img.alt = f === 'fondo' ? '' : p.n; img.dataset.f = f; img.width = 1000; img.height = 750;
    caja.appendChild(img);
    const mostrar = () => requestAnimationFrame(() => {
      if (!img.isConnected) return;
      img.classList.add('activa');
      if (actual) { actual.classList.remove('activa'); setTimeout(() => { if (!actual.classList.contains('activa')) actual.remove(); }, 320); }
    });
    img.decode ? img.decode().then(mostrar, mostrar) : mostrar();
  }

  function pintarFranjas() {
    const caja = $('#franjas'), t = HORARIO[diaElegido];
    const opciones = [['mañana', `De ${hhmm(t[0][0])} a ${hhmm(t[0][1])}`]];
    if (t[1]) opciones.push(['tarde', `De ${hhmm(t[1][0])} a ${hhmm(t[1][1])}`]);
    caja.innerHTML = '';
    opciones.forEach(([v, txt]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'franja'; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', v === franja ? 'true' : 'false'); b.textContent = txt;
      b.addEventListener('click', () => { franja = franja === v ? null : v; pintarFranjas(); resumen(); });
      caja.appendChild(b);
    });
  }

  function textoPedido() {
    const nombre = $('#nombre').value.trim().replace(/\s+/g, ' ');
    const extra = $('#extra').value.trim();
    const tel = $('#telefono').value.trim();
    const hay = pedido.size || extra;
    const saludo = `Hola${nombre ? `, soy ${nombre}` : ''}.`;
    const lineas = [];
    if (!hay) lineas.push(`${saludo} Quería reservar pan para el ${DIAS[diaElegido]} ${fechaLarga(fechaElegida)}.`);
    else {
      lineas.push(`${saludo} Quería reservar para el ${DIAS[diaElegido]} ${fechaLarga(fechaElegida)}:`);
      for (const { n, q } of pedido.values()) lineas.push(`- ${q} × ${n}`);
      if (extra) lineas.push(`- ${extra}`);
    }
    if (franja) { const t = HORARIO[diaElegido][franja === 'tarde' ? 1 : 0]; lineas.push(`Paso a recogerlo de ${hhmm(t[0])} a ${hhmm(t[1])}.`); }
    if (tel) lineas.push(`Mi teléfono: ${tel}`);
    lineas.push('Gracias.');
    return lineas.join('\n');
  }

  /* El mensaje se escribe solo mientras eliges; si lo retocas, se respeta y se puede rehacer. */
  const caja = () => $('#mensaje');
  let editado = false, escrito = '';
  function ajustar() { const t = caja(); t.style.height = 'auto'; t.style.height = `${Math.max(t.scrollHeight + 3, 132)}px`; }
  function resumen() {
    escrito = textoPedido();
    if (!editado) { caja().value = escrito; ajustar(); }
    else $('#rehacer').hidden = caja().value === escrito;
    enlazar();
    const total = [...pedido.values()].reduce((s, x) => s + x.q, 0);
    const cuenta = total ? `${total} ${total === 1 ? 'pan' : 'panes'}` : '';
    $('#cuenta').textContent = total && !editado ? ` · ${cuenta}` : '';
    // barra móvil
    const hay = total || $('#extra').value.trim();
    $('#barra-eti').textContent = hay ? 'Tu pedido' : 'Reserva tu pan';
    $('#barra-txt').textContent = hay ? [cuenta, `${DIAS[diaElegido]} ${fechaCorta(fechaElegida)}`].filter(Boolean).join(' · ') : '';
    $('#barra-principal').setAttribute('href', hay ? '#titulo-pedido' : '#reserva');
    window.dispatchEvent(new Event('pedido'));
  }
  function enlazar() {
    const t = caja().value.trim() || textoPedido();
    const asunto = `Reserva de pan · ${DIAS[diaElegido]} ${fechaLarga(fechaElegida)}`;
    $('#correo').href = `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(t)}`;
  }

  function reserva() {
    pintarDias();
    const verMas = $('#ver-mas');
    const etiqueta = () => (verTodos ? 'Ver menos' : `Ver los otros ${DIARIOS.length - VISIBLES()} panes diarios`);
    verMas.textContent = etiqueta();
    verMas.addEventListener('click', () => {
      verTodos = !verTodos; verMas.setAttribute('aria-expanded', String(verTodos)); verMas.textContent = etiqueta();
      pintarLista('lista-diarios', DIARIOS, verTodos);
    });
    ['nombre', 'extra', 'telefono'].forEach((id) => $('#' + id).addEventListener('input', resumen));
    $('#form-reserva').addEventListener('submit', (e) => e.preventDefault());
    // al salir de la lista, el panel vuelve a lo que has elegido
    $$('.lista').forEach((ul) => ul.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(relojVitrina); relojVitrina = setTimeout(verPrincipal, 260);
    }));
    caja().addEventListener('input', () => { editado = caja().value !== escrito; $('#rehacer').hidden = !editado; ajustar(); enlazar(); if (editado) $('#cuenta').textContent = ''; });
    $('#rehacer').addEventListener('click', () => { editado = false; $('#rehacer').hidden = true; resumen(); caja().focus(); });
    const copiar = $('#copiar'); let relojCopia = null;
    copiar.addEventListener('click', async () => {
      const t = caja().value;
      try { await navigator.clipboard.writeText(t); }
      catch { caja().select(); try { document.execCommand('copy'); } catch { /* sin portapapeles */ } }
      copiar.classList.add('hecho'); copiar.setAttribute('aria-label', 'Pedido copiado');
      clearTimeout(relojCopia);
      relojCopia = setTimeout(() => { copiar.classList.remove('hecho'); copiar.setAttribute('aria-label', 'Copiar el pedido'); }, 1800);
    });
    // fuera de temporada no se habla de roscón como algo de ahora
    const mes = ahoraMadrid().fecha.getUTCMonth();
    if (!(mes === 11 || mes === 0)) $('#dulce-temporada').textContent = 'Y en Navidad, roscón.';
    window.addEventListener('resize', ajustar, { passive: true });
  }

  /* ---------- Barra móvil: cuando la portada ya no se ve y el pedido no está a la vista ---------- */
  function barraMovil() {
    const barra = $('#barra-movil');
    const vis = { inicio: true, reserva: false, 'titulo-pedido': false, donde: false };
    const pinta = () => {
      const hay = pedido.size > 0 || $('#extra').value.trim();
      const ver = !vis.inicio && !vis['titulo-pedido'] && !vis.donde && (!vis.reserva || hay);
      barra.classList.toggle('visible', !!ver);
      document.body.classList.toggle('con-barra', !!ver);
    };
    const io = new IntersectionObserver((es) => { es.forEach((e) => (vis[e.target.id] = e.isIntersecting)); pinta(); }, { threshold: 0 });
    ['inicio', 'reserva', 'titulo-pedido', 'donde'].forEach((id) => io.observe(document.getElementById(id)));
    window.addEventListener('pedido', pinta);
  }

  estado(); setInterval(estado, 60000);
  mostrador();
  reserva();
  barraMovil();
})();

/* indicador de desplazamiento: se va en cuanto se baja un poco (y deja de ser enfocable) */
;(() => { const d = document.querySelector('.desliza'); if (!d) return; const ver = () => d.classList.toggle('fuera', scrollY > 40); addEventListener('scroll', ver, { passive: true }); ver(); })();
