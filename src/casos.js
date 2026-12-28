/* ══ umh2666 · «Mi trabajo final» y «Test de respuesta múltiple». La guía evalúa con un test de respuesta múltiple de cinco opciones y autocorrección
   y un trabajo final en línea; no da pesos ni penalización. Un trabajo por tipo (consentimiento, acontecimiento adverso, visita de monitorización y desviación).
   Se guarda en este navegador; las comprobaciones son de forma y la nota la pone el profesorado. ══ */
const TIPOS_CASO = {
  ci: {n: _('Consentimiento informado', 'Informed consent', 'Consentimento informado'),
    fict: _('Situación ficticia: en un ensayo de un antidiabético oral, una participante de 74 años firma el consentimiento en la sala de espera, con prisa, y comenta luego a la enfermera que no sabía que podía retirarse. La hoja no menciona el seguro ni a quién llamar si tiene un problema fuera de horario.', 'Fictional situation: in an oral antidiabetic trial, a 74-year-old participant signs consent in the waiting room, in a hurry, and later tells the nurse she did not know she could withdraw. The sheet does not mention insurance or whom to call out of hours.', 'Situação fictícia: num ensaio de um antidiabético oral, uma participante de 74 anos assina o consentimento na sala de espera, à pressa, e diz depois à enfermeira que não sabia que podia retirar-se. A folha não menciona o seguro nem a quem ligar fora de horas.')},
  aa: {n: _('Acontecimiento adverso', 'Adverse event', 'Acontecimento adverso'),
    fict: _('Situación ficticia: un participante de un ensayo con un nuevo anticoagulante acude a urgencias un sábado por una hemorragia digestiva y queda ingresado tres días. El manual del investigador describe sangrados menores, pero no digestivos graves. El investigador se entera el lunes.', 'Fictional situation: a participant in a new anticoagulant trial attends the emergency department on a Saturday with gastrointestinal bleeding and is admitted for three days. The investigator’s brochure describes minor bleeding but not serious gastrointestinal bleeding. The investigator finds out on Monday.', 'Situação fictícia: um participante num ensaio com um novo anticoagulante recorre à urgência num sábado por uma hemorragia digestiva e fica internado três dias. A brochura do investigador descreve hemorragias menores, mas não digestivas graves. O investigador sabe na segunda-feira.')},
  mon: {n: _('Visita de monitorización', 'Monitoring visit', 'Visita de monitorização'),
    fict: _('Situación ficticia: en una visita de monitorización, el monitor revisa 300 campos de diez participantes y encuentra 12 discrepancias, dos consentimientos sin fecha del investigador y una nevera de medicación sin registro de temperatura del último mes.', 'Fictional situation: in a monitoring visit, the monitor reviews 300 fields of ten participants and finds 12 discrepancies, two consents without the investigator’s date and a medication fridge without a temperature log for the last month.', 'Situação fictícia: numa visita de monitorização, o monitor revê 300 campos de dez participantes e encontra 12 discrepâncias, dois consentimentos sem data do investigador e um frigorífico de medicação sem registo de temperatura do último mês.')},
  dev: {n: _('Desviación del protocolo', 'Protocol deviation', 'Desvio do protocolo'),
    fict: _('Situación ficticia: se incluye a un paciente con una creatinina de 2,1 mg/dL cuando el protocolo excluye a los que superan 1,5. Se descubre a la tercera visita, tras recibir dos dosis, sin efectos adversos. El investigador pregunta si basta con no anotarlo.', 'Fictional situation: a patient with creatinine 2.1 mg/dL is included although the protocol excludes those above 1.5. It is discovered at the third visit, after two doses, without adverse effects. The investigator asks whether it is enough not to record it.', 'Situação fictícia: inclui-se um doente com creatinina de 2,1 mg/dL quando o protocolo exclui os que ultrapassam 1,5. Descobre-se na terceira visita, após receber duas doses, sem efeitos adversos. O investigador pergunta se basta não o anotar.')}
};
const SECC_CASO = [
  ['pres', 'Situación', 'Qué ha pasado, en qué ensayo y con quién.', 40],
  ['diag', 'Normas aplicables', 'Qué dicen la ICH E6, el Reglamento (UE) 536/2014, el Real Decreto 1090/2015 o la Declaración de Helsinki sobre esta situación.', 40],
  ['estadio', 'Clasificación', 'Cómo se clasifica: tipo de acontecimiento, de desviación, de hallazgo o de defecto del consentimiento.', 20],
  ['comite', 'Actuación', 'Qué hay que hacer, quién lo hace y en qué plazo, empezando por la seguridad del participante.', 60],
  ['seg', 'Registro y seguimiento', 'Qué se documenta, dónde se guarda y cómo se evita que se repita.', 40],
  ['refs', 'Bibliografía', 'Una referencia por línea: normas y guías que apoyan tu respuesta.', 0]
];
function chkCaso(X) {
  const refs = String(X.refs || '').split('\n').filter(l => l.trim().length > 15).length;
  return [...SECC_CASO.filter(s => s[3]).map(([k, n, , m]) => [wcnt(X[k]) >= m, t('{0}: al menos {1} palabras', t(n), m)]), [refs >= 2, t('Al menos dos referencias')]];
}
function pintaCasos() {
  const S0 = S.casos || (S.casos = {tipo: 'ci', d: {ci: {}, aa: {}, mon: {}, dev: {}}}), box = $('casoBox'), X = S0.d[S0.tipo], TC = TIPOS_CASO[S0.tipo];
    box.innerHTML = `<p>${esc(t('La guía pide un trabajo final en línea. Prepara aquí uno de cada tipo, de la situación a la actuación.'))}</p>
    <div class="fa-ctl"><span>${esc(t('Tipo de trabajo'))}</span>${segB('tipo', Object.keys(TIPOS_CASO).map(k => [k, L(TIPOS_CASO[k].n)]), S0.tipo, t('Tipo de trabajo'))}</div>
    <details class="fa-det"><summary>${esc(t('¿Aún no tienes tema? Practica con una situación ficticia'))}</summary><p class="fa-pre-w">${esc(L(TC.fict))}</p><button class="btn btn-ghost btn-sm" type="button" id="csFict">${esc(t('Usar esta situación para practicar'))}</button></details>
    ${SECC_CASO.map(([k, n, ayuda]) => `<div class="field"><label for="cs-${k}">${esc(t(n))}</label><p class="help">${esc(t(ayuda))}</p><textarea class="fa-ta" id="cs-${k}" data-f="${k}" rows="${k === 'comite' ? 6 : 3}">${esc(X[k] || '')}</textarea></div>`).join('')}
    <div id="csChk" role="status"></div><div class="actions"><button class="btn btn-primary" type="button" id="csWord">${ico('download')}${esc(t('Descargar los cuatro trabajos en Word'))}</button></div>
    <p class="help">${esc(t('Las comprobaciones son de forma. Las situaciones ficticias sirven para practicar: la nota la pone el profesorado con el trabajo que plantee.'))}</p>`;
  const chk = () => { const C = chkCaso(X); $('csChk').innerHTML = `<p class="help">${esc(t('{0} de {1} comprobaciones', C.filter(c => c[0]).length, C.length))}</p><ul class="fa-tareas">${C.map(([ok, txt]) => `<li class="${ok ? 'v-bien' : ''}">${ok ? '✓' : '○'} ${esc(txt)}</li>`).join('')}</ul>`; }; chk();
  box.querySelectorAll('button[data-k="tipo"]').forEach(b => b.onclick = () => { S0.tipo = b.dataset.v; guarda(); pintaCasos(); box.querySelector(`button[data-k="tipo"][data-v="${S0.tipo}"]`).focus(); });
  box.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { X[i.dataset.f] = i.value; guarda(); chk(); });
  $('csFict').onclick = () => { if (String(X.pres || '').trim()) return toast(t('La situación ya tiene texto: bórrala si quieres usar la ficticia.'), 6000); X.pres = L(TC.fict); $('cs-pres').value = X.pres; guarda(); chk(); toast(t('Situación ficticia puesta')); };
  $('csWord').onclick = async () => {
    const pend = '*' + t('Pendiente') + '*', md0 = Object.keys(TIPOS_CASO).map(k => { const Y = S0.d[k]; return `## ${t('Trabajo')}: ${L(TIPOS_CASO[k].n).toLowerCase()}\n\n` + SECC_CASO.map(([s, n]) => `### ${t(n)}\n\n${String(Y[s] || '').trim() || pend}`).join('\n\n'); }).join('\n\n');
    dl('umh2666_trabajos.docx', await wordDeMarkdown(md0, {titulo: t('Trabajo final'), kicker: 'UMH 2666', pie: 'umh2666 · UMH 2666'}), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    registro({v: 'casos', n: Object.values(S0.d).filter(Y => chkCaso(Y).every(c => c[0])).length});
  };
}

/* ── TEST DE RESPUESTA MÚLTIPLE: 20 preguntas de los ocho laboratorios; acierto +1, fallo y en blanco 0 (la guía no prevé penalización); nota sobre 10 ── */
const N_SIM = 20;
function preguntasSimulacro(seed) {
  const r = prng(seed), pool = [];
  MISIONES.forEach(m => ['pre', ...PLANTILLAS[m.id]].forEach(pl => pool.push([m.id, pl])));
  const out = []; let k = 0;
  while (out.length < N_SIM && k < 400) { const [lab, pl] = pool[Math.floor(r() * pool.length)], q = nuevoReto(lab, pl, Math.floor(r() * 1e9)); k++;
    if ((q.tipo === 'om' || q.tipo === 'vf') && !out.some(x => x.pl === q.pl && JSON.stringify(x.a) === JSON.stringify(q.a))) out.push(q); }
  return out;
}
const puntoSim = (q, resp) => resp === undefined || resp === null ? 0 : (q.tipo === 'vf' ? resp === q.ok : resp === q.ok) ? 1 : 0;
function notaSimulacro(qs, R) { const ac = qs.filter((q, i) => puntoSim(q, R[i]) === 1).length, resp = qs.filter((q, i) => R[i] !== undefined && R[i] !== null).length; return {ac, fa: resp - ac, bl: qs.length - resp, nota: ac / qs.length * 10}; }
function pintaSimulacro() {
  const X = S.simul || (S.simul = {seed: 0, R: {}, fin: false}), box = $('simBox');
  if (!X.seed) { box.innerHTML = `<p>${esc(t('20 preguntas de los ocho laboratorios. Cada acierto suma 1; los fallos no restan. Nota sobre 10.'))}</p><p class="help">${esc(t('En la asignatura, el test es de autocorrección con 5 opciones por pregunta; aquí las preguntas tienen de 2 a 4.'))}</p><div class="actions"><button class="btn btn-primary" type="button" id="simEmp">${esc(t('Empezar un test'))}</button></div>`;
    $('simEmp').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); }; return; }
  const qs = preguntasSimulacro(X.seed), V = LABS.meta.vf;
  const ops = (q, i) => q.tipo === 'vf' ? [[true, V.v], [false, V.f]] : q.opc.map((o, j) => [j, o]);
  box.innerHTML = `${X.fin ? (() => { const n = notaSimulacro(qs, X.R); return `<div class="fa-big" style="--c:${n.nota >= 5 ? '#2B7157' : '#BD2A34'}" aria-live="polite">${esc(t('Nota: {0} sobre 10', dec(n.nota, 2)))}</div><p class="help">${esc(t('{0} aciertos, {1} fallos y {2} en blanco.', n.ac, n.fa, n.bl))}</p>`; })() : `<p class="help">${esc(t('Contestadas: {0} de {1}', Object.keys(X.R).length, qs.length))}</p>`}
    <ol class="fa-sim">${qs.map((q, i) => `<li><p>${esc(enunciado(q))}</p><div class="fa-opc" role="group" aria-label="${esc(t('Pregunta {0}', i + 1))}">${ops(q, i).map(([v, o], j) => { const sel = X.R[i] === v, bien = X.fin && v === q.ok; return `<button type="button" data-q="${i}" data-v="${v}" aria-pressed="${sel}" ${X.fin ? 'disabled' : ''} class="${bien ? 'fa-bien' : X.fin && sel ? 'fa-mal' : ''}"><span class="fa-let">${'ABCDE'[j]}</span><span>${esc(cap(rt(o)))}</span></button>`; }).join('')}</div>${X.fin ? `<p class="help">${esc(solucion(q))}</p>` : ''}</li>`).join('')}</ol>
    <div class="actions">${X.fin ? `<button class="btn btn-primary" type="button" id="simOtro">${esc(t('Hacer otro test'))}</button>` : `<button class="btn btn-primary" type="button" id="simFin">${esc(t('Terminar y corregir'))}</button>`}</div>`;
  box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q, v = b.dataset.v === 'true' ? true : b.dataset.v === 'false' ? false : +b.dataset.v; X.R[i] = X.R[i] === v ? null : v; if (X.R[i] === null) delete X.R[i]; guarda(); pintaSimulacro(); box.querySelector(`[data-q="${i}"][data-v="${b.dataset.v}"]`).focus(); });
  if ($('simFin')) $('simFin').onclick = () => { X.fin = true; guarda(); registro({v: 'simulacro', n: Math.round(notaSimulacro(qs, X.R).nota * 100) / 100}); pintaSimulacro(); window.scrollTo(0, 0); };
  if ($('simOtro')) $('simOtro').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); };
}
