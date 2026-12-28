/* ══ umh2666 · los ocho simuladores. Dibujos en SVG a mano; los cálculos salen de src/nucleo.js ══ */
const SIM = {};
const CL = {rojo: '#BD2A34', rosa: '#E7A9AD', azul: '#1D6A9C', verde: '#2B7157', ambar: '#A66A00', gris: '#5F5759', tinta: '#1F1B1C', claro: '#E9E2E1', morado: '#6A4C93'};
const r1 = v => Math.round(v * 10) / 10;
const esc1 = (lo, hi, a, b) => v => a + (v - lo) / (hi - lo) * (b - a);
const dec = (v, d = 2) => isFinite(v) ? v.toLocaleString(locale(), {minimumFractionDigits: d, maximumFractionDigits: d}) : '∞';
const por = (v, d = 1) => dec(v * 100, d) + ' %';
const pval = p => p < 0.001 ? '< ' + dec(0.001, 3) : dec(p, 3);
const lectura = pares => `<div class="fa-read">${pares.map(([k, v]) => `<div><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`;
const sl = (id, k, v, min, max, step, lbl, unidad = '') => `<label>${esc(lbl)} <output id="o-${id}-${k}">${fmtN(v)} ${unidad}</output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${esc(lbl)}"></label>`;
const segB = (k, ops, val, et = '') => `<div class="seg" role="group"${et ? ` aria-label="${esc(et)}"` : ''}>${ops.map(([v, txt]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${esc(txt)}</button>`).join('')}</div>`;
const svgT = (w, h, tit, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${dentro}</svg>`;
/* enlaza controles: los deslizadores repintan solo lo calculado; los botones, todo el simulador */
function enlaza(id, box, recalcula) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[type=range][data-k]').forEach(i => i.oninput = () => { Sm[i.dataset.k] = +i.value; recalcula(); experimento(id); });
  box.querySelectorAll('button[data-k][data-v]').forEach(b => b.onclick = () => { const {k, v} = b.dataset; Sm[k] = isNaN(+v) ? v : +v; experimento(id); pintaSim(id); const q = $('sim-' + id).querySelector(`[data-k="${k}"][data-v="${v}"]`); if (q) q.focus({preventScroll: true}); });
}
const salida = (id, k, v, u = '') => { const o = $('o-' + id + '-' + k); if (o) o.textContent = (typeof v === 'string' ? v : fmtN(v)) + (u ? ' ' + u : ''); };
const ini = (Sm, o) => { Object.keys(o).forEach(k => { if (Sm[k] === undefined) Sm[k] = o[k]; }); return Sm; };

const barra = (v, c, et) => `<div class="fa-bar" style="--c:${c}" role="img" aria-label="${esc(et + ': ' + por(v, 0))}"><span style="width:${Math.max(0.5, v * 100)}%"></span></div>`;
const sn = () => [[1, t('sí')], [0, t('no')]];
const fila = (Sm, et, k, ops) => `<div class="fa-ctl"><span>${esc(et)}</span>${segB(k, ops, Sm[k], et)}</div>`;
const big = (c, txt, id = '') => `<div class="fa-big" style="--c:${c}"${id ? ` id="${id}"` : ''} aria-live="polite">${esc(txt)}</div>`;
const simBanco = (id, ico0, tit, dic, extra) => ({pinta(box) {
  const B = LABS[id], Sm = ini(lab(id).sim, {i: 0}), banco = B[extra && extra.banco || 'banco'], x = banco[Sm.i], D = B[dic];
  box.innerHTML = `<h3>${ico(ico0)} ${esc(t(tit))}</h3>${fila(Sm, t('Situación'), 'i', banco.map((b, j) => [j, L(b.txt)]))}${big(CL.azul, L(D[x.k]))}<div class="fa-fb ok">${esc(L(x.por))}</div>${extra && extra.help ? `<p class="help">${esc(t(extra.help))}</p>` : ''}`;
  enlaza(id, box, () => {});
}});

/* 1 · principios */
SIM.principios = simBanco('principios', 'shield', 'Situaciones de un ensayo', 'pri');

/* 2 · consentimiento */
SIM.consentimiento = {pinta(box) {
  const C = LABS.consentimiento, ks = Object.keys(C.elem), Sm = ini(lab('consentimiento').sim, Object.fromEntries(ks.map(k => [k, k === 'retirada' ? 0 : 1])));
  const falta = ks.filter(k => !Sm[k]);
  box.innerHTML = `<h3>${ico('doc')} ${esc(t('Hoja de información al participante'))}</h3>${ks.map(k => fila(Sm, L(C.elem[k]), k, sn())).join('')}
    ${big(falta.length ? CL.rojo : CL.verde, falta.length ? t('Faltan {0}', falta.length) : t('Contiene los elementos básicos'))}${falta.length ? `<ul class="fa-tareas">${falta.map(k => `<li>○ ${esc(L(C.elem[k]))}</li>`).join('')}</ul>` : ''}`;
  enlaza('consentimiento', box, () => {});
}};

/* 3 · responsabilidades */
SIM.roles = simBanco('roles', 'users', 'Tareas del ensayo', 'rol');

/* 4 · seguridad */
SIM.seguridad = {pinta(box) {
  const G = LABS.seguridad, Sm = ini(lab('seguridad').sim, {grave: 1, rel: 1, esp: 0, mortal: 0}), k = clasifAA({grave: !!Sm.grave, relacionado: !!Sm.rel, esperado: !!Sm.esp});
  box.innerHTML = `<h3>${ico('flame')} ${esc(t('Acontecimiento adverso'))}</h3>${fila(Sm, t('Grave'), 'grave', sn())}${fila(Sm, t('Posible relación con el medicamento'), 'rel', sn())}${fila(Sm, t('Descrito en el manual del investigador'), 'esp', sn())}${k === 'susar' ? fila(Sm, t('Mortal o amenaza la vida'), 'mortal', sn()) : ''}
    ${big(k === 'susar' ? CL.rojo : Sm.grave ? '#865300' : CL.verde, L(G.tipo[k]))}${lectura([[t('Investigador → promotor'), Sm.grave ? t('{0} horas como máximo', HORAS_INVESTIGADOR) : t('según el protocolo')], [t('Promotor → autoridades y comité'), k === 'susar' ? t('{0} días como máximo', plazoSusar(!!Sm.mortal)) : t('informe anual de seguridad')]])}`;
  enlaza('seguridad', box, () => {});
}};

/* 5 · protocolo */
SIM.protocolo = simBanco('protocolo', 'layers', 'Cambios propuestos', 'mod', {banco: 'banco2'});

/* 6 · documentos */
SIM.documentos = simBanco('documentos', 'grid', 'Documentos del ensayo', 'fase', {help: 'El archivo maestro se conserva al menos 25 años tras el final del ensayo (Reglamento (UE) 536/2014, art. 58).'});

/* 7 · ALCOA+ */
SIM.alcoa = simBanco('alcoa', 'check', 'Hallazgos de monitorización', 'pri');

/* 8 · datos fuente */
SIM.fuente = {pinta(box) {
  const Sm = ini(lab('fuente').sim, {c: 400, d: 10});
  box.innerHTML = `<h3>${ico('target')} ${esc(t('Visita de monitorización'))}</h3><div class="fa-ctl">${sl('fuente', 'c', Sm.c, 50, 1000, 10, t('Campos verificados'))}</div><div class="fa-ctl">${sl('fuente', 'd', Sm.d, 0, 100, 1, t('Discrepancias'))}</div><div id="fu-out" aria-live="polite"></div>`;
  const pinta = () => { const x = tasaDiscrepancias(Sm.d, Sm.c);
    $('fu-out').innerHTML = `${lectura([[t('Discrepancias por 100 campos'), dec(x * 100, 2)]])}${big(CL.azul, t('Tasa de discrepancias {0}', por(x, 2)))}<p class="help">${esc(t('Cada discrepancia se resuelve con una consulta al centro, que corrige y deja constancia.'))}</p>`; };
  enlaza('fuente', box, () => { salida('fuente', 'c', Sm.c); salida('fuente', 'd', Sm.d); pinta(); }); pinta();
}};
