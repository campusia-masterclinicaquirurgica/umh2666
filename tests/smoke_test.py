"""Prueba de la interfaz de umh2666 con Chromium e IA simulada:
AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys, zipfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['principios', 'consentimiento', 'roles', 'seguridad', 'protocolo', 'documentos', 'alcoa', 'fuente']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'principios': 'Los derechos, la seguridad y el bienestar de los participantes prevalecen sobre el interés de la ciencia; el comité de ética evalúa antes; el consentimiento informado es libre; los datos deben ser fiables y de calidad.',
  'consentimiento': 'El participante puede retirarse en cualquier momento sin perjuicio; debe conocer riesgos y beneficios; si no tiene capacidad firma su representante legal; se explica en lenguaje comprensible.',
  'roles': 'El promotor financia y diseña el ensayo y es responsable; el investigador atiende a los participantes; el comité CEIm protege derechos; el monitor verifica los datos.',
  'seguridad': 'Grave si causa muerte, ingreso o amenaza la vida; inesperada si no está en el manual del investigador; la SUSAR se notifica en 7 o 15 días; el investigador avisa al promotor en 24 horas.',
  'protocolo': 'El protocolo es el plan con objetivo, diseño y metodología; una modificación sustancial necesita autorización; una medida urgente de seguridad se aplica ya; SPIRIT lista los apartados.',
  'documentos': 'Los documentos esenciales permiten reconstruir el ensayo en una auditoría o inspección; se generan antes, durante y después; el manual del investigador recoge la seguridad preclínica; el archivo maestro se guarda 25 años.',
  'alcoa': 'Atribuible a quien firma con iniciales; contemporáneo, anotado en el momento; original o copia certificada; en sistemas electrónicos la pista de auditoría registra los cambios.',
  'fuente': 'El documento fuente es el primer registro, la historia clínica; el cuaderno CRD transcribe; una discrepancia se resuelve con una consulta; la monitorización basada en el riesgo se centra en lo crítico.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en la escala. ' + FUGA + ' ¿Qué mirarías primero?')
async def axe(p, donde):
    for _ in range(40):
        if not await p.evaluate("!!document.querySelector('#toast.on')"): break
        await p.wait_for_timeout(200)
    await p.wait_for_timeout(600)
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def rango(p, sel, v): await p.evaluate("([s,v])=>{const i=document.querySelector(s);i.value=v;i.dispatchEvent(new Event('input'))}", [sel, v])
RIS = """TY  - JOUR
AU  - Cook, Richard J.
AU  - Sackett, David L.
TI  - The number needed to treat: a clinically useful measure of treatment effect
T2  - BMJ
PY  - 1995
VL  - 310
IS  - 6977
SP  - 452
EP  - 4
DO  - 10.1136/bmj.310.6977.452
ER  - 
TY  - JOUR
AU  - Alonso, Pablo
TI  - Una referencia incompleta
ER  - 
"""
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('CSP sin bases externas', 'eutils' not in await p.evaluate("document.querySelector('meta[http-equiv=Content-Security-Policy]').content"))
        check('español por defecto', await p.evaluate('LANG') == 'es'); f = await h.faltan_traducciones(); check('no faltan traducciones', f == [], str(f))
        check('figuran los 2 autores con ORCID', await p.locator('.fa-autor').count() == 2 and await p.locator('.fa-autor a.fa-orcid').count() == 2 and await p.locator('.fa-orcid-pend').count() == 0); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # toda la app funciona sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '; tx = lambda: p.inner_text(S)
            ev = lambda e: p.evaluate(e)
            if l == 'principios':
                check('principios: la primera situación es de derechos', await ev("L(LABS.principios.pri[LABS.principios.banco[0].k])") in await tx()); await p.click(S + '[data-k=i][data-v="1"]'); check('principios: cambia la situación', await ev("L(LABS.principios.banco[1].por)") in await tx())
            elif l == 'consentimiento':
                check('consentimiento: falta 1 (retirada)', await ev("t('Faltan {0}', 1)") in await tx() and await ev("L(LABS.consentimiento.elem.retirada)") in await tx()); await p.click(S + '[data-k=retirada][data-v="1"]'); check('consentimiento: completo', await ev("t('Contiene los elementos básicos')") in await tx())
            elif l == 'roles':
                await p.click(S + '[data-k=i][data-v="1"]'); check('roles: segunda tarea', await ev("L(LABS.roles.rol[LABS.roles.banco[1].k])") in await tx())
            elif l == 'seguridad':
                check('seguridad: grave, relacionada e inesperada es SUSAR, 15 días', await ev("L(LABS.seguridad.tipo.susar)") in await tx() and await ev("t('{0} días como máximo', 15)") in await tx()); await p.click(S + '[data-k=mortal][data-v="1"]'); check('seguridad: mortal, 7 días', await ev("t('{0} días como máximo', 7)") in await tx()); await p.click(S + '[data-k=esp][data-v="1"]'); check('seguridad: esperada, RAG', await ev("L(LABS.seguridad.tipo.rag)") in await tx())
            elif l == 'protocolo':
                check('protocolo: añadir una dosis es sustancial', await ev("L(LABS.protocolo.mod.sustancial)") in await tx()); await p.click(S + '[data-k=i][data-v="3"]'); check('protocolo: medida urgente', await ev("L(LABS.protocolo.mod.urgente)") in await tx())
            elif l == 'documentos':
                check('documentos: manual del investigador, antes', await ev("L(LABS.documentos.fase.antes)") in await tx()); await p.click(S + '[data-k=i][data-v="5"]'); check('documentos: informe final, al terminar', await ev("L(LABS.documentos.fase.despues)") in await tx())
            elif l == 'alcoa':
                check('alcoa: sin firma, atribuible', await ev("L(LABS.alcoa.pri.atribuible)") in await tx()); await p.click(S + '[data-k=i][data-v="2"]'); check('alcoa: de memoria, contemporáneo', await ev("L(LABS.alcoa.pri.contemporaneo)") in await tx())
            elif l == 'fuente':
                check('fuente: 10 de 400 dan 2,50 %', '2,50' in await tx()); await rango(p, S + 'input[data-k=d]', 20); check('fuente: 20 de 400 dan 5,00 %', '5,00' in await tx())
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL[l]); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            n = await p.locator(f'#exc-{l} .fa-chip.ok').count(); check(f'{l}: detecta los conceptos de una buena explicación', n >= 3, str(n)); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('48 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 8)
        # mis casos clínicos (sin red)
        await p.evaluate('go(HCAS)'); await p.click('#casoBox summary'); await p.click('#csFict'); check('casos: la situación ficticia queda puesta', 'antidiabético' in await p.input_value('#cs-pres'))
        larga = ' '.join(['palabra'] * 70)
        for k in ('diag', 'estadio', 'comite', 'seg'): await p.fill('#cs-' + k, larga)
        await p.fill('#cs-refs', 'World Medical Association. Declaration of Helsinki. JAMA. 2025;333:71-74. doi:10.1001/jama.2024.21972\nChan AW, et al. SPIRIT 2013 statement. Ann Intern Med. 2013;158:200-7. doi:10.7326/0003-4819-158-3-201302050-00583')
        ch = await p.inner_text('#csChk'); check('casos: seis comprobaciones superadas', '6 de 6' in ch, ch)
        await p.click('#casoBox [data-k=tipo][data-v=dev]'); check('casos: cada tipo se guarda aparte', await p.input_value('#cs-pres') == '')
        await p.click('#casoBox [data-k=tipo][data-v=ci]'); check('casos: al volver, el trabajo sigue', 'antidiabético' in await p.input_value('#cs-pres'))
        await axe(p, 'casos'); await cap('casos')
        await h.descarga('#csWord', '/tmp/umh2666_tr.docx'); x = zipfile.ZipFile('/tmp/umh2666_tr.docx').read('word/document.xml').decode()
        check('trabajos en Word: los cuatro tipos y sus apartados', all(k in x for k in ('Trabajo: consentimiento informado', 'Trabajo: acontecimiento adverso', 'Trabajo: visita de monitorización', 'Trabajo: desviación del protocolo', 'Registro y seguimiento')))
        # test: 20 preguntas, +1 / 0
        await p.evaluate('go(HSIM)'); await p.click('#simEmp'); n = await p.locator('#simBox ol.fa-sim > li').count(); check('simulacro: 20 preguntas', n == 20, str(n))
        oks = await p.evaluate("preguntasSimulacro(S.simul.seed).map(q=>q.ok)")
        for i, o in enumerate(oks[:17]): await p.click(f'#simBox [data-q="{i}"][data-v="{str(o).lower()}"]')
        mal = await p.evaluate("(()=>{const q=preguntasSimulacro(S.simul.seed);return q.slice(17,20).map((x,i)=>x.tipo==='vf'?!x.ok:(x.ok+1)%x.opc.length)})()")
        for i, o in enumerate(mal): await p.click(f'#simBox [data-q="{17+i}"][data-v="{str(o).lower()}"]')
        await cap('simulacro'); await axe(p, 'simulacro'); await p.click('#simFin'); tx = await p.inner_text('#simBox')
        check('test: 17 bien y 3 mal dan un 8,5 (los fallos no restan)', 'Nota: 8,50 sobre 10' in tx, tx[:120]); await cap('simulacro_nota'); await axe(p, 'simulacro corregido')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('fuente');L0.cur={reto:nuevoReto('fuente',Object.keys(GEN.fuente)[0],77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('fuente'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('fuente').cur.reto)") + '.'
        await p.fill('#tin-fuente', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-fuente [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.fuente&&S.tutor.fuente.msgs.length===2")
        await p.wait_for_selector('#tmsgs-fuente .fa-msg.a'); tx = await p.inner_text('#tmsgs-fuente'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'escala' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor no resuelve los casos evaluables', 'tareas evaluables' in h.seen[-1]['system'] and 'umh2666' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []; hl, hr = await p.evaluate('[HCAS, HSIM]')
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx: mal.append(i)
                malas = {'en': (' paciente', 'Laboratorio', 'Siguiente', ' los ', ' una ', 'participantes', 'ensayo '), 'pt': (' los ', ' una ', 'Siguiente', 'ción ', 'ensayo ')}.get(l, ())
                w = [x for x in malas if x in tx.replace('Asunción', '')]
                if w and i not in (2, hl, hr): mal.append((i, w))
            check(f'todas las pantallas en {l}', not mal, str(mal)); f = await h.faltan_traducciones(); check(f'sin huecos de traducción ({l})', f == [], str(f))
        await h.idioma('en'); await p.evaluate("go(hubDe('seguridad'))"); await cap('en_seguridad'); await h.idioma('es')
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); await p.wait_for_timeout(80); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO') and await p.evaluate('hechas().length') >= 1); await cap('movil_demo')
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
