/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 8 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los pacientes y casos de los laboratorios son FICTICIOS. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const _c = (id, txt, es, en, pt) => ({id, txt, sin: {es: es.split('|'), en: en.split('|'), pt: pt.split('|')}});
const _VF = {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Busca un ejemplo que contradiga la frase.', 'Look for an example that contradicts the statement.', 'Procure um exemplo que contradiga a frase.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')};
const _CL = (es, en, pt, pes, pen, ppt) => ({enun: _(es, en, pt), pistas: [_(pes, pen, ppt)], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los participantes y casos de los laboratorios son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. The participants and cases in the labs are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os participantes e casos dos laboratórios são fictícios.'),
    modelo: _('Para aprender: no sustituye al texto oficial de las normas, al comité de ética ni al criterio de tu tutor.', 'For learning: it does not replace the official text of the rules, the ethics committee or your tutor’s judgement.', 'Para aprender: não substitui o texto oficial das normas, o comité de ética nem o critério do seu tutor.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },


  /* ── 1 · Principios de la ICH E6 ── */
  principios: {
    ciclo: {
      experimenta: _('Elige una situación de un ensayo y mira qué principio de buena práctica clínica está en juego y qué habría que hacer.', 'Choose a trial situation and see which good clinical practice principle is at stake and what should be done.', 'Escolha uma situação de um ensaio e veja que princípio de boa prática clínica está em jogo e o que haveria que fazer.'),
      explica: _('Explica qué busca la buena práctica clínica y por qué los derechos y la seguridad de los participantes están por encima del interés de la ciencia.', 'Explain what good clinical practice seeks and why participants’ rights and safety come before the interests of science.', 'Explique o que procura a boa prática clínica e porque os direitos e a segurança dos participantes estão acima do interesse da ciência.'),
      conceptos: [
        _c('der', _('derechos, seguridad y bienestar primero', 'rights, safety and well-being first', 'direitos, segurança e bem-estar primeiro'), 'derechos|seguridad|bienestar', 'rights|safety|well-being|wellbeing', 'direitos|seguranca|bem-estar'),
        _c('fia', _('datos fiables', 'reliable data', 'dados fiáveis'), 'fiable|calidad|integridad|credib', 'reliable|quality|integrity|credib', 'fiave|qualidade|integridade|credib'),
        _c('etica', _('comité de ética y consentimiento', 'ethics committee and consent', 'comité de ética e consentimento'), 'comite|ceim|consentimiento', 'committee|irb|consent', 'comite|consentimento'),
        _c('riesgo', _('enfoque basado en el riesgo', 'risk-based approach', 'abordagem baseada no risco'), 'riesgo|proporcional|r3', 'risk|proportionate|r3', 'risco|proporcional|r3')
      ]
    },
    pri: {derechos: _('Los derechos, la seguridad y el bienestar de los participantes prevalecen', 'Participants’ rights, safety and well-being prevail', 'Os direitos, a segurança e o bem-estar dos participantes prevalecem'), ciencia: _('El ensayo debe ser científicamente sólido y seguir un protocolo claro', 'The trial must be scientifically sound and follow a clear protocol', 'O ensaio deve ser cientificamente sólido e seguir um protocolo claro'), consentimiento: _('El consentimiento informado debe ser libre y previo', 'Informed consent must be free and prior', 'O consentimento informado deve ser livre e prévio'), calidad: _('Los datos y registros deben ser fiables y verificables', 'Data and records must be reliable and verifiable', 'Os dados e registos devem ser fiáveis e verificáveis')},
    banco: [
      {k: 'derechos', txt: _('El promotor pide mantener a un paciente con un efecto adverso grave para no perder el dato del final del estudio', 'The sponsor asks to keep a patient with a serious adverse effect in the study so the end-of-study data are not lost', 'O promotor pede para manter um doente com um efeito adverso grave para não perder o dado do fim do estudo'), por: _('La seguridad del participante va antes que el dato.', 'Participant safety comes before the data.', 'A segurança do participante vem antes do dado.')},
      {k: 'ciencia', txt: _('Un ensayo sin hipótesis ni tamaño muestral justificado expone a pacientes a riesgos sin poder responder a nada', 'A trial without hypothesis or justified sample size exposes patients to risk without being able to answer anything', 'Um ensaio sem hipótese nem tamanho amostral justificado expõe doentes a riscos sem poder responder a nada'), por: _('Un ensayo mal diseñado tampoco es ético.', 'A badly designed trial is not ethical either.', 'Um ensaio mal desenhado também não é ético.')},
      {k: 'consentimiento', txt: _('Un participante firma la hoja de consentimiento el día después de su primera dosis', 'A participant signs the consent form the day after their first dose', 'Um participante assina a folha de consentimento no dia seguinte à primeira dose'), por: _('El consentimiento se obtiene antes de cualquier procedimiento del ensayo.', 'Consent is obtained before any trial procedure.', 'O consentimento obtém-se antes de qualquer procedimento do ensaio.')},
      {k: 'calidad', txt: _('Los valores de tensión del cuaderno de recogida de datos no constan en la historia clínica', 'Blood pressure values in the case report form do not appear in the clinical record', 'Os valores de tensão do caderno de recolha de dados não constam da história clínica'), por: _('Todo dato debe poder verificarse en la fuente.', 'Every data point must be verifiable in the source.', 'Todo o dado deve poder verificar-se na fonte.')}
    ],
    prima: {derechos: _('Los derechos y la seguridad del participante', 'The participant’s rights and safety', 'Os direitos e a segurança do participante'), ciencia: _('El interés de la ciencia y de la sociedad', 'The interest of science and society', 'O interesse da ciência e da sociedade'), promotor: _('Lo que diga el promotor', 'Whatever the sponsor says', 'O que disser o promotor'), protocolo: _('Lo que diga el protocolo, siempre', 'Whatever the protocol says, always', 'O que disser o protocolo, sempre')},
    preOp: [_('Retirarlo y tratarlo: su seguridad va primero', 'Withdraw and treat them: their safety comes first', 'Retirá-lo e tratá-lo: a sua segurança vem primeiro'), _('Mantenerlo para no perder el dato', 'Keep them so the data are not lost', 'Mantê-lo para não perder o dado'), _('Esperar a que lo decida el promotor', 'Wait for the sponsor to decide', 'Esperar que o promotor decida'), _('Ocultarlo hasta el final', 'Hide it until the end', 'Ocultá-lo até ao fim')],
    afirma: [
      {v: true, txt: _('En la ICH E6, los derechos, la seguridad y el bienestar de los participantes prevalecen sobre los intereses de la ciencia y la sociedad.', 'In ICH E6, participants’ rights, safety and well-being prevail over the interests of science and society.', 'Na ICH E6, os direitos, a segurança e o bem-estar dos participantes prevalecem sobre os interesses da ciência e da sociedade.'), por: _('Es el principio central.', 'It is the central principle.', 'É o princípio central.')},
      {v: false, txt: _('La buena práctica clínica solo se aplica a los ensayos de la industria farmacéutica.', 'Good clinical practice only applies to pharmaceutical industry trials.', 'A boa prática clínica só se aplica aos ensaios da indústria farmacêutica.'), por: _('Se aplica también a los ensayos académicos.', 'It also applies to academic trials.', 'Aplica-se também aos ensaios académicos.')},
      {v: true, txt: _('La ICH E6(R3) promueve un enfoque proporcional al riesgo.', 'ICH E6(R3) promotes a risk-proportionate approach.', 'A ICH E6(R3) promove uma abordagem proporcional ao risco.'), por: _('Adoptada en enero de 2025.', 'Adopted in January 2025.', 'Adotada em janeiro de 2025.')},
      {v: false, txt: _('Si el protocolo lo permite, se puede empezar un ensayo sin dictamen del comité de ética.', 'If the protocol allows it, a trial can start without an ethics committee opinion.', 'Se o protocolo o permitir, pode começar-se um ensaio sem parecer do comité de ética.'), por: _('Hace falta dictamen favorable y autorización.', 'A favourable opinion and authorisation are needed.', 'É preciso parecer favorável e autorização.')}
    ],
    retos: {
      pre: {enun: _('Un paciente presenta un efecto adverso grave a mitad de ensayo y el promotor pide mantenerlo para completar el dato final. ¿Qué haces?', 'A patient has a serious adverse effect mid-trial and the sponsor asks to keep them to complete the final data. What do you do?', 'Um doente apresenta um efeito adverso grave a meio do ensaio e o promotor pede para mantê-lo para completar o dado final. O que faz?'),
        pistas: [_('¿Qué va antes, el dato o el participante?', 'What comes first, the data or the participant?', 'O que vem primeiro, o dado ou o participante?')], sol: _('Retirarlo y tratarlo.', 'Withdraw and treat them.', 'Retirá-lo e tratá-lo.')},
      principio: _CL('¿Qué principio está en juego? {0}', 'Which principle is at stake? {0}', 'Que princípio está em jogo? {0}', 'Derechos, ciencia, consentimiento o calidad de los datos.', 'Rights, science, consent or data quality.', 'Direitos, ciência, consentimento ou qualidade dos dados.'),
      prima: {enun: _('Si chocan el interés de la ciencia y el bienestar de un participante, ¿qué prevalece?', 'If the interest of science and a participant’s well-being clash, what prevails?', 'Se o interesse da ciência e o bem-estar de um participante entrarem em conflito, o que prevalece?'),
        pistas: [_('Es el primer principio de la ICH E6.', 'It is ICH E6’s first principle.', 'É o primeiro princípio da ICH E6.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 2 · Consentimiento informado ── */
  consentimiento: {
    ciclo: {
      experimenta: _('Marca los elementos que tiene una hoja de información y consentimiento y mira cuáles faltan.', 'Tick the elements an information and consent sheet has and see which are missing.', 'Marque os elementos que tem uma folha de informação e consentimento e veja quais faltam.'),
      explica: _('Explica qué hace válido un consentimiento informado y quién consiente cuando el participante no puede hacerlo.', 'Explain what makes informed consent valid and who consents when the participant cannot.', 'Explique o que torna válido um consentimento informado e quem consente quando o participante não pode fazê-lo.'),
      conceptos: [
        _c('lib', _('libre y voluntario', 'free and voluntary', 'livre e voluntário'), 'voluntari|libre|sin coaccion|retirarse', 'voluntar|free|without coercion|withdraw', 'voluntari|livre|sem coacao|retirar'),
        _c('prev', _('antes de cualquier procedimiento', 'before any procedure', 'antes de qualquer procedimento'), 'antes|previo', 'before|prior', 'antes|previo'),
        _c('info', _('riesgos, beneficios y alternativas', 'risks, benefits and alternatives', 'riscos, benefícios e alternativas'), 'riesgo|beneficio|alternativa', 'risk|benefit|alternative', 'risco|beneficio|alternativa'),
        _c('rep', _('representante legal si no puede', 'legal representative if unable', 'representante legal se não puder'), 'representante|tutor|padres|incapaz', 'representative|guardian|parents|incapable', 'representante|tutor|pais|incapaz')
      ]
    },
    elem: {objetivo: _('Objetivo y procedimientos del ensayo', 'Trial objective and procedures', 'Objetivo e procedimentos do ensaio'), riesgos: _('Riesgos y molestias previsibles', 'Foreseeable risks and discomforts', 'Riscos e incómodos previsíveis'), beneficios: _('Beneficios esperados', 'Expected benefits', 'Benefícios esperados'), alternativas: _('Alternativas de tratamiento', 'Treatment alternatives', 'Alternativas de tratamento'), retirada: _('Derecho a retirarse sin perjuicio', 'Right to withdraw without penalty', 'Direito a retirar-se sem prejuízo'), datos: _('Confidencialidad y uso de los datos', 'Confidentiality and use of data', 'Confidencialidade e uso dos dados'), seguro: _('Seguro y compensación por daños', 'Insurance and compensation for harm', 'Seguro e compensação por danos'), contacto: _('Contacto del investigador', 'Investigator contact', 'Contacto do investigador')},
    quien: {propio: _('El propio participante', 'The participant themself', 'O próprio participante'), representante: _('Su representante legal', 'Their legal representative', 'O seu representante legal'), diferido: _('Se incluye por urgencia y se pide el consentimiento después, si el protocolo y el comité lo prevén', 'Included as an emergency, with consent sought afterwards if the protocol and committee allow', 'Inclui-se por urgência e pede-se o consentimento depois, se o protocolo e o comité o previrem'), medico: _('El médico responsable', 'The responsible doctor', 'O médico responsável')},
    banco: [
      {k: 'propio', txt: _('Adulto de 45 años con plena capacidad', 'A 45-year-old adult with full capacity', 'Adulto de 45 anos com plena capacidade'), por: _('Consiente él mismo.', 'They consent themselves.', 'Consente ele próprio.')},
      {k: 'representante', txt: _('Paciente con demencia avanzada sin capacidad para decidir', 'Patient with advanced dementia without capacity to decide', 'Doente com demência avançada sem capacidade para decidir'), por: _('Consiente su representante legal.', 'Their legal representative consents.', 'Consente o seu representante legal.')},
      {k: 'representante', txt: _('Niño de 8 años en un ensayo pediátrico', 'An 8-year-old child in a paediatric trial', 'Criança de 8 anos num ensaio pediátrico'), por: _('Consienten los padres o tutores; el niño recibe información adaptada.', 'Parents or guardians consent; the child receives adapted information.', 'Consentem os pais ou tutores; a criança recebe informação adaptada.')},
      {k: 'diferido', txt: _('Paciente inconsciente en una parada cardiaca en un ensayo de urgencias aprobado para ello, sin representante localizable', 'Unconscious patient in cardiac arrest in an emergency trial approved for this, with no representative available', 'Doente inconsciente numa paragem cardíaca num ensaio de urgência aprovado para isso, sem representante localizável'), por: _('Ensayo en situación de urgencia del Reglamento 536/2014.', 'Emergency trial under Regulation 536/2014.', 'Ensaio em situação de urgência do Regulamento 536/2014.')}
    ],
    preOp: [_('El derecho a retirarse sin perjuicio', 'The right to withdraw without penalty', 'O direito a retirar-se sem prejuízo'), _('Los beneficios', 'The benefits', 'Os benefícios'), _('Los riesgos', 'The risks', 'Os riscos'), _('Nada: está completa', 'Nothing: it is complete', 'Nada: está completa')],
    afirma: [
      {v: true, txt: _('El participante puede retirarse en cualquier momento sin dar explicaciones y sin perder su atención médica.', 'The participant can withdraw at any time without giving reasons and without losing their care.', 'O participante pode retirar-se a qualquer momento sem dar explicações e sem perder os seus cuidados médicos.'), por: _('Es un elemento obligatorio de la información.', 'It is a mandatory element of the information.', 'É um elemento obrigatório da informação.')},
      {v: false, txt: _('Basta con informar oralmente al participante si luego lo anota el investigador.', 'Informing the participant orally is enough if the investigator notes it later.', 'Basta informar oralmente o participante se depois o investigador o anotar.'), por: _('El consentimiento en un ensayo con medicamentos se documenta por escrito y firmado.', 'Consent in a medicinal product trial is documented in writing and signed.', 'O consentimento num ensaio com medicamentos documenta-se por escrito e assinado.')},
      {v: true, txt: _('El participante debe recibir una copia de la hoja de información y del consentimiento firmado.', 'The participant must receive a copy of the information sheet and signed consent.', 'O participante deve receber uma cópia da folha de informação e do consentimento assinado.'), por: _('El original se guarda en el archivo del investigador.', 'The original is kept in the investigator file.', 'O original guarda-se no arquivo do investigador.')},
      {v: false, txt: _('Si cambia el protocolo, no hace falta volver a informar a los participantes ya incluidos.', 'If the protocol changes, participants already included need not be re-informed.', 'Se o protocolo mudar, não é preciso voltar a informar os participantes já incluídos.'), por: _('Si el cambio les afecta, hay que reconsentir.', 'If the change affects them, re-consent is needed.', 'Se a mudança os afetar, é preciso voltar a consentir.')}
    ],
    retos: {
      pre: {enun: _('Una hoja de información explica objetivo, riesgos, beneficios, alternativas, confidencialidad, seguro y contacto. ¿Qué le falta?', 'An information sheet explains objective, risks, benefits, alternatives, confidentiality, insurance and contact. What is missing?', 'Uma folha de informação explica objetivo, riscos, benefícios, alternativas, confidencialidade, seguro e contacto. O que lhe falta?'),
        pistas: [_('Piensa en la libertad del participante.', 'Think about the participant’s freedom.', 'Pense na liberdade do participante.')], sol: _('El derecho a retirarse sin perjuicio.', 'The right to withdraw without penalty.', 'O direito a retirar-se sem prejuízo.')},
      falta: {enun: _('Una hoja de información incluye: {0}. ¿Qué elemento falta?', 'An information sheet includes: {0}. Which element is missing?', 'Uma folha de informação inclui: {0}. Que elemento falta?'),
        pistas: [_('Repasa la lista de elementos obligatorios.', 'Go over the list of mandatory elements.', 'Reveja a lista de elementos obrigatórios.')], sol: _('{1}.', '{1}.', '{1}.')},
      quien: _CL('¿Quién da el consentimiento? {0}', 'Who gives consent? {0}', 'Quem dá o consentimento? {0}', 'Piensa en la capacidad y en la urgencia.', 'Think about capacity and urgency.', 'Pense na capacidade e na urgência.'),
      afirma: _VF
    }
  },

  /* ── 3 · Responsabilidades ── */
  roles: {
    ciclo: {
      experimenta: _('Elige una tarea de un ensayo clínico y mira a quién corresponde: investigador, promotor, comité de ética o monitor.', 'Choose a clinical trial task and see who is responsible: investigator, sponsor, ethics committee or monitor.', 'Escolha uma tarefa de um ensaio clínico e veja a quem corresponde: investigador, promotor, comité de ética ou monitor.'),
      explica: _('Explica qué hace cada uno y por qué el comité de ética debe ser independiente del promotor y del investigador.', 'Explain what each does and why the ethics committee must be independent of sponsor and investigator.', 'Explique o que faz cada um e porque o comité de ética deve ser independente do promotor e do investigador.'),
      conceptos: [
        _c('inv', _('el investigador cuida al participante', 'the investigator cares for the participant', 'o investigador cuida do participante'), 'investigador|consentimiento|atencion', 'investigator|consent|care', 'investigador|consentimento|cuidado'),
        _c('pro', _('el promotor responde del ensayo', 'the sponsor is responsible for the trial', 'o promotor responde pelo ensaio'), 'promotor|seguro|financia|farmacovigil', 'sponsor|insurance|fund|pharmacovigil', 'promotor|seguro|financia|farmacovigil'),
        _c('cei', _('el comité evalúa y es independiente', 'the committee evaluates and is independent', 'o comité avalia e é independente'), 'comite|ceim|independiente|dictamen', 'committee|independent|opinion', 'comite|independente|parecer'),
        _c('mon', _('el monitor verifica para el promotor', 'the monitor verifies for the sponsor', 'o monitor verifica para o promotor'), 'monitor|verifica|visita', 'monitor|verif|visit', 'monitor|verifica|visita')
      ]
    },
    rol: {investigador: _('Investigador', 'Investigator', 'Investigador'), promotor: _('Promotor', 'Sponsor', 'Promotor'), comite: _('Comité de ética (CEIm)', 'Ethics committee', 'Comité de ética'), monitor: _('Monitor', 'Monitor', 'Monitor')},
    banco: [
      {k: 'investigador', txt: _('Obtener el consentimiento informado de cada participante', 'Obtaining informed consent from each participant', 'Obter o consentimento informado de cada participante'), por: _('Lo hace el investigador o alguien delegado por él.', 'Done by the investigator or a delegate.', 'Fá-lo o investigador ou alguém por ele delegado.')},
      {k: 'investigador', txt: _('Atender médicamente a un participante con un acontecimiento adverso', 'Providing medical care to a participant with an adverse event', 'Prestar cuidados médicos a um participante com um acontecimento adverso'), por: _('Responsabilidad médica del investigador.', 'The investigator’s medical responsibility.', 'Responsabilidade médica do investigador.')},
      {k: 'promotor', txt: _('Contratar el seguro que cubre los daños a los participantes', 'Taking out the insurance that covers harm to participants', 'Contratar o seguro que cobre os danos aos participantes'), por: _('Lo garantiza el promotor.', 'Guaranteed by the sponsor.', 'Garante-o o promotor.')},
      {k: 'promotor', txt: _('Notificar las reacciones adversas graves e inesperadas a las autoridades', 'Reporting serious unexpected adverse reactions to the authorities', 'Notificar as reações adversas graves e inesperadas às autoridades'), por: _('Farmacovigilancia del ensayo.', 'Trial pharmacovigilance.', 'Farmacovigilância do ensaio.')},
      {k: 'comite', txt: _('Emitir el dictamen sobre la idoneidad ética del ensayo', 'Issuing the opinion on the trial’s ethical suitability', 'Emitir o parecer sobre a idoneidade ética do ensaio'), por: _('Es su función principal.', 'It is its main role.', 'É a sua função principal.')},
      {k: 'monitor', txt: _('Comprobar en el centro que los datos del cuaderno coinciden con la historia clínica', 'Checking at the site that case report form data match the clinical record', 'Verificar no centro que os dados do caderno coincidem com a história clínica'), por: _('Verificación de datos fuente en nombre del promotor.', 'Source data verification on the sponsor’s behalf.', 'Verificação de dados-fonte em nome do promotor.')}
    ],
    preOp: [_('El investigador', 'The investigator', 'O investigador'), _('El promotor', 'The sponsor', 'O promotor'), _('El comité de ética', 'The ethics committee', 'O comité de ética'), _('El monitor', 'The monitor', 'O monitor')],
    afirma: [
      {v: true, txt: _('El investigador puede delegar tareas, pero sigue siendo responsable y debe registrar la delegación.', 'The investigator may delegate tasks but remains responsible and must record the delegation.', 'O investigador pode delegar tarefas, mas continua responsável e deve registar a delegação.'), por: _('En el registro de delegación de tareas.', 'In the delegation log.', 'No registo de delegação de tarefas.')},
      {v: false, txt: _('El monitor puede modificar los datos del cuaderno si cree que hay un error.', 'The monitor may change case report form data if they think there is an error.', 'O monitor pode modificar os dados do caderno se achar que há um erro.'), por: _('Lo señala; corrige el investigador.', 'They flag it; the investigator corrects.', 'Assinala-o; corrige o investigador.')},
      {v: true, txt: _('Un investigador académico que pone en marcha su propio ensayo es también su promotor.', 'An academic investigator who starts their own trial is also its sponsor.', 'Um investigador académico que inicia o seu próprio ensaio é também o seu promotor.'), por: _('Asume las responsabilidades de los dos.', 'They take on both sets of responsibilities.', 'Assume as responsabilidades dos dois.')},
      {v: false, txt: _('El comité de ética puede estar formado solo por investigadores del propio ensayo.', 'The ethics committee may consist only of the trial’s own investigators.', 'O comité de ética pode ser formado só por investigadores do próprio ensaio.'), por: _('Debe ser independiente e incluir miembros legos.', 'It must be independent and include lay members.', 'Deve ser independente e incluir membros leigos.')}
    ],
    retos: {
      pre: {enun: _('¿Quién debe obtener el consentimiento informado de un participante?', 'Who must obtain a participant’s informed consent?', 'Quem deve obter o consentimento informado de um participante?'),
        pistas: [_('Quien atiende al participante en el centro.', 'Whoever cares for the participant at the site.', 'Quem atende o participante no centro.')], sol: _('El investigador o un miembro delegado.', 'The investigator or a delegated member.', 'O investigador ou um membro delegado.')},
      quien: _CL('¿A quién corresponde? {0}', 'Who is responsible? {0}', 'A quem corresponde? {0}', 'Investigador, promotor, comité o monitor.', 'Investigator, sponsor, committee or monitor.', 'Investigador, promotor, comité ou monitor.'),
      afirma: _VF
    }
  },

  /* ── 4 · Seguridad ── */
  seguridad: {
    ciclo: {
      experimenta: _('Cambia si el acontecimiento es grave, si puede estar relacionado con el medicamento y si estaba descrito, y mira cómo se clasifica y qué plazos de notificación tiene.', 'Change whether the event is serious, possibly related to the drug and described, and see how it is classified and its reporting deadlines.', 'Mude se o acontecimento é grave, se pode estar relacionado com o medicamento e se estava descrito, e veja como se classifica e que prazos de notificação tem.'),
      explica: _('Explica qué hace grave a un acontecimiento adverso, qué es una sospecha de reacción adversa grave e inesperada y por qué se notifica tan rápido.', 'Explain what makes an adverse event serious, what a suspected unexpected serious adverse reaction is and why it is reported so fast.', 'Explique o que torna grave um acontecimento adverso, o que é uma suspeita de reação adversa grave e inesperada e porque se notifica tão depressa.'),
      conceptos: [
        _c('grave', _('criterios de gravedad', 'seriousness criteria', 'critérios de gravidade'), 'muerte|hospitaliz|amenaza|discapacidad|congenit', 'death|hospitali|life-threatening|disabilit|congenital', 'morte|hospitaliz|ameaca|incapacidade|congenit'),
        _c('rel', _('relación causal', 'causal relationship', 'relação causal'), 'relacion|causal|reaccion', 'relat|causal|reaction', 'relacao|causal|reacao'),
        _c('esp', _('esperado según la información de referencia', 'expected per the reference safety information', 'esperado segundo a informação de referência'), 'esperad|manual del investigador|ficha tecnica|referencia', 'expected|investigator.s brochure|smpc|reference', 'esperad|brochura|resumo|referencia'),
        _c('plazo', _('24 horas, 7 y 15 días', '24 hours, 7 and 15 days', '24 horas, 7 e 15 dias'), '24|7 dias|15 dias', '24|7 days|15 days', '24|7 dias|15 dias')
      ]
    },
    tipo: {aa: _('Acontecimiento adverso no grave', 'Non-serious adverse event', 'Acontecimento adverso não grave'), ra: _('Reacción adversa no grave', 'Non-serious adverse reaction', 'Reação adversa não grave'), aag: _('Acontecimiento adverso grave no relacionado', 'Unrelated serious adverse event', 'Acontecimento adverso grave não relacionado'), rag: _('Reacción adversa grave esperada', 'Expected serious adverse reaction', 'Reação adversa grave esperada'), susar: _('Sospecha de reacción adversa grave e inesperada (SUSAR)', 'Suspected unexpected serious adverse reaction (SUSAR)', 'Suspeita de reação adversa grave e inesperada (SUSAR)')},
    caso: _('{0}; {1}; {2}', '{0}; {1}; {2}', '{0}; {1}; {2}'),
    gr: {si: _('grave', 'serious', 'grave'), no: _('no grave', 'not serious', 'não grave')},
    re: {si: _('posiblemente relacionado con el medicamento', 'possibly related to the drug', 'possivelmente relacionado com o medicamento'), no: _('sin relación con el medicamento', 'unrelated to the drug', 'sem relação com o medicamento')},
    es: {si: _('descrito en el manual del investigador', 'described in the investigator’s brochure', 'descrito na brochura do investigador'), no: _('no descrito en el manual del investigador', 'not described in the investigator’s brochure', 'não descrito na brochura do investigador')},
    preOp: [_('Una SUSAR: el promotor la notifica en 7 días como máximo', 'A SUSAR: the sponsor reports it within 7 days at most', 'Uma SUSAR: o promotor notifica-a em 7 dias no máximo'), _('Un acontecimiento no grave', 'A non-serious event', 'Um acontecimento não grave'), _('Una reacción esperada: no se notifica', 'An expected reaction: it is not reported', 'Uma reação esperada: não se notifica'), _('Se notifica en el informe final', 'It is reported in the final report', 'Notifica-se no relatório final')],
    afirma: [
      {v: true, txt: _('El investigador debe comunicar al promotor los acontecimientos adversos graves en un máximo de 24 horas.', 'The investigator must report serious adverse events to the sponsor within 24 hours at most.', 'O investigador deve comunicar ao promotor os acontecimentos adversos graves num máximo de 24 horas.'), por: _('Reglamento (UE) 536/2014, art. 41.', 'Regulation (EU) 536/2014, art. 41.', 'Regulamento (UE) 536/2014, art. 41.')},
      {v: false, txt: _('Un acontecimiento adverso grave siempre está relacionado con el medicamento en estudio.', 'A serious adverse event is always related to the study drug.', 'Um acontecimento adverso grave está sempre relacionado com o medicamento em estudo.'), por: _('Grave y relacionado son criterios distintos.', 'Serious and related are different criteria.', 'Grave e relacionado são critérios distintos.')},
      {v: true, txt: _('Una SUSAR mortal o que amenaza la vida se notifica en 7 días como máximo.', 'A fatal or life-threatening SUSAR is reported within 7 days at most.', 'Uma SUSAR mortal ou que ameaça a vida notifica-se em 7 dias no máximo.'), por: _('Las demás, en 15 días.', 'Others within 15 days.', 'As restantes em 15 dias.')},
      {v: false, txt: _('Un efecto «grave» y uno «intenso» significan lo mismo.', '“Serious” and “severe” mean the same.', 'Um efeito «grave» e um «intenso» significam o mesmo.'), por: _('La intensidad mide cuánto molesta; la gravedad, sus consecuencias.', 'Severity measures intensity; seriousness, its consequences.', 'A intensidade mede quanto incomoda; a gravidade, as suas consequências.')}
    ],
    retos: {
      pre: {enun: _('Un participante ingresa por una hepatitis grave, posiblemente por el fármaco en estudio, que no figura en el manual del investigador. ¿Qué es y en qué plazo se notifica?', 'A participant is admitted with severe hepatitis, possibly due to the study drug, not listed in the investigator’s brochure. What is it and when must it be reported?', 'Um participante é internado por uma hepatite grave, possivelmente pelo fármaco em estudo, que não consta da brochura do investigador. O que é e em que prazo se notifica?'),
        pistas: [_('Grave, relacionada e inesperada.', 'Serious, related and unexpected.', 'Grave, relacionada e inesperada.')], sol: _('Una SUSAR; si no es mortal ni amenaza la vida, 15 días.', 'A SUSAR; if not fatal or life-threatening, 15 days.', 'Uma SUSAR; se não for mortal nem ameaçar a vida, 15 dias.')},
      tipo: {enun: _('Acontecimiento {0}. ¿Cómo se clasifica?', 'Event {0}. How is it classified?', 'Acontecimento {0}. Como se classifica?'),
        pistas: [_('Primero la gravedad, después la relación y por último si era esperado.', 'First seriousness, then relatedness and finally expectedness.', 'Primeiro a gravidade, depois a relação e por fim se era esperado.')], sol: _('{1}.', '{1}.', '{1}.')},
      plazo: {enun: _('SUSAR {0}. ¿En cuántos días como máximo la notifica el promotor?', 'SUSAR {0}. Within how many days at most does the sponsor report it?', 'SUSAR {0}. Em quantos dias no máximo a notifica o promotor?'),
        pistas: [_('Mortal o amenaza vital: 7; las demás: 15.', 'Fatal or life-threatening: 7; others: 15.', 'Mortal ou ameaça vital: 7; as restantes: 15.')], sol: _('{1} días.', '{1} days.', '{1} dias.')},
      afirma: _VF
    },
    mort: {si: _('mortal', 'fatal', 'mortal'), no: _('con hospitalización, sin riesgo vital', 'with hospitalisation, not life-threatening', 'com internamento, sem risco vital')}
  },

  /* ── 5 · Protocolo ── */
  protocolo: {
    ciclo: {
      experimenta: _('Elige un contenido y mira en qué sección del protocolo va; después decide si un cambio es una modificación que necesita autorización.', 'Choose a content and see which protocol section it belongs to; then decide whether a change is an amendment needing approval.', 'Escolha um conteúdo e veja em que secção do protocolo vai; depois decida se uma mudança é uma modificação que precisa de autorização.'),
      explica: _('Explica para qué sirve el protocolo, qué es una desviación y cuándo una modificación necesita autorización antes de aplicarse.', 'Explain what the protocol is for, what a deviation is and when an amendment needs approval before it is applied.', 'Explique para que serve o protocolo, o que é um desvio e quando uma modificação precisa de autorização antes de se aplicar.'),
      conceptos: [
        _c('plan', _('el plan completo del ensayo', 'the full trial plan', 'o plano completo do ensaio'), 'plan|objetivo|diseno|metodolog', 'plan|objective|design|method', 'plano|objetivo|desenho|metodolog'),
        _c('mod', _('modificación sustancial: autorización previa', 'substantial modification: prior approval', 'modificação substancial: autorização prévia'), 'sustancial|relevante|autoriz', 'substantial|approv|authoris', 'substancial|relevante|autoriz'),
        _c('urg', _('medida urgente de seguridad', 'urgent safety measure', 'medida urgente de segurança'), 'urgente|seguridad', 'urgent|safety', 'urgente|seguranca'),
        _c('spirit', _('guía SPIRIT', 'SPIRIT guideline', 'guia SPIRIT'), 'spirit', 'spirit', 'spirit')
      ]
    },
    sec: {seleccion: _('Criterios de selección', 'Eligibility criteria', 'Critérios de seleção'), estadistica: _('Análisis estadístico y tamaño muestral', 'Statistical analysis and sample size', 'Análise estatística e tamanho amostral'), asignacion: _('Aleatorización y enmascaramiento', 'Randomisation and blinding', 'Aleatorização e ocultação'), seguridad: _('Evaluación de la seguridad', 'Safety assessment', 'Avaliação da segurança')},
    banco: [
      {k: 'seleccion', txt: _('Se excluyen las embarazadas y los menores de 18 años', 'Pregnant women and people under 18 are excluded', 'Excluem-se as grávidas e os menores de 18 anos'), por: _('Criterios de exclusión.', 'Exclusion criteria.', 'Critérios de exclusão.')},
      {k: 'estadistica', txt: _('Se necesitan 120 pacientes por grupo para una potencia del 80 %', '120 patients per group are needed for 80% power', 'São precisos 120 doentes por grupo para uma potência de 80 %'), por: _('Tamaño muestral.', 'Sample size.', 'Tamanho amostral.')},
      {k: 'asignacion', txt: _('La secuencia se genera por bloques y ni paciente ni investigador saben el grupo', 'The sequence is generated in blocks and neither patient nor investigator knows the group', 'A sequência gera-se por blocos e nem o doente nem o investigador sabem o grupo'), por: _('Aleatorización y doble ciego.', 'Randomisation and double blinding.', 'Aleatorização e dupla ocultação.')},
      {k: 'seguridad', txt: _('Cómo se registran y comunican los acontecimientos adversos', 'How adverse events are recorded and reported', 'Como se registam e comunicam os acontecimentos adversos'), por: _('Evaluación de la seguridad.', 'Safety assessment.', 'Avaliação da segurança.')}
    ],
    mod: {sustancial: _('Modificación sustancial: necesita autorización antes de aplicarse', 'Substantial modification: needs approval before being applied', 'Modificação substancial: precisa de autorização antes de se aplicar'), no: _('Cambio no sustancial: se documenta y se comunica', 'Non-substantial change: documented and notified', 'Mudança não substancial: documenta-se e comunica-se'), urgente: _('Medida urgente de seguridad: se aplica ya y se comunica después', 'Urgent safety measure: applied now and notified afterwards', 'Medida urgente de segurança: aplica-se já e comunica-se depois'), nada: _('No hace falta comunicarlo a nadie', 'It need not be notified to anyone', 'Não é preciso comunicá-lo a ninguém')},
    banco2: [
      {k: 'sustancial', txt: _('Añadir un grupo con una dosis más alta', 'Adding a group with a higher dose', 'Acrescentar um grupo com uma dose mais alta'), por: _('Cambia la seguridad y el diseño.', 'It changes safety and design.', 'Muda a segurança e o desenho.')},
      {k: 'sustancial', txt: _('Cambiar la variable principal del ensayo', 'Changing the trial’s primary endpoint', 'Mudar a variável principal do ensaio'), por: _('Afecta a la validez científica.', 'It affects scientific validity.', 'Afeta a validade científica.')},
      {k: 'no', txt: _('Corregir una errata en el teléfono de contacto del promotor', 'Correcting a typo in the sponsor’s contact phone number', 'Corrigir uma gralha no telefone de contacto do promotor'), por: _('No afecta a participantes ni a datos.', 'It does not affect participants or data.', 'Não afeta participantes nem dados.')},
      {k: 'urgente', txt: _('Suspender una dosis tras dos muertes inesperadas', 'Suspending a dose after two unexpected deaths', 'Suspender uma dose após duas mortes inesperadas'), por: _('Protege a los participantes sin esperar.', 'It protects participants without waiting.', 'Protege os participantes sem esperar.')}
    ],
    preOp: [_('Una modificación sustancial: necesita autorización', 'A substantial modification: needs approval', 'Uma modificação substancial: precisa de autorização'), _('Un cambio menor', 'A minor change', 'Uma mudança menor'), _('Se puede aplicar ya', 'It can be applied now', 'Pode aplicar-se já'), _('Basta con avisar a los participantes', 'Telling the participants is enough', 'Basta avisar os participantes')],
    afirma: [
      {v: true, txt: _('Una desviación del protocolo debe documentarse aunque no cause daño.', 'A protocol deviation must be documented even if it causes no harm.', 'Um desvio do protocolo deve documentar-se mesmo que não cause dano.'), por: _('Y valorarse su impacto.', 'And its impact assessed.', 'E avaliar-se o seu impacto.')},
      {v: false, txt: _('El investigador puede cambiar los criterios de inclusión si le cuesta reclutar.', 'The investigator may change inclusion criteria if recruitment is hard.', 'O investigador pode mudar os critérios de inclusão se lhe custar recrutar.'), por: _('Es una modificación sustancial.', 'It is a substantial modification.', 'É uma modificação substancial.')},
      {v: true, txt: _('La guía SPIRIT 2013 enumera los apartados mínimos de un protocolo.', 'The SPIRIT 2013 guideline lists the minimum sections of a protocol.', 'A guia SPIRIT 2013 enumera as secções mínimas de um protocolo.'), por: _('33 apartados.', '33 items.', '33 itens.')},
      {v: false, txt: _('Una medida urgente de seguridad debe esperar a la autorización.', 'An urgent safety measure must wait for approval.', 'Uma medida urgente de segurança deve esperar pela autorização.'), por: _('Se aplica ya y se comunica después.', 'It is applied now and notified afterwards.', 'Aplica-se já e comunica-se depois.')}
    ],
    retos: {
      pre: {enun: _('A mitad de ensayo, el promotor quiere añadir un grupo con una dosis más alta. ¿Qué es?', 'Mid-trial, the sponsor wants to add a group with a higher dose. What is it?', 'A meio do ensaio, o promotor quer acrescentar um grupo com uma dose mais alta. O que é?'),
        pistas: [_('¿Afecta a la seguridad o al diseño?', 'Does it affect safety or design?', 'Afeta a segurança ou o desenho?')], sol: _('Una modificación sustancial.', 'A substantial modification.', 'Uma modificação substancial.')},
      seccion: _CL('¿En qué sección del protocolo va? {0}', 'Which protocol section does it belong to? {0}', 'Em que secção do protocolo vai? {0}', 'Selección, estadística, asignación o seguridad.', 'Eligibility, statistics, allocation or safety.', 'Seleção, estatística, alocação ou segurança.'),
      cambio: {enun: _('Cambio propuesto: {0}. ¿Qué es?', 'Proposed change: {0}. What is it?', 'Mudança proposta: {0}. O que é?'),
        pistas: [_('¿Afecta a la seguridad, a los derechos o a la validez? ¿Es urgente?', 'Does it affect safety, rights or validity? Is it urgent?', 'Afeta a segurança, os direitos ou a validade? É urgente?')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 6 · Documentos esenciales ── */
  documentos: {
    ciclo: {
      experimenta: _('Elige un documento y mira en qué fase del ensayo se genera y en qué archivo se guarda.', 'Choose a document and see in which trial phase it is generated and in which file it is kept.', 'Escolha um documento e veja em que fase do ensaio se gera e em que arquivo se guarda.'),
      explica: _('Explica para qué sirven los documentos esenciales, qué contiene el manual del investigador y por qué se guardan años después del ensayo.', 'Explain what essential documents are for, what the investigator’s brochure contains and why they are kept for years after the trial.', 'Explique para que servem os documentos essenciais, o que contém a brochura do investigador e porque se guardam anos depois do ensaio.'),
      conceptos: [
        _c('rec', _('reconstruir el ensayo', 'reconstruct the trial', 'reconstruir o ensaio'), 'reconstru|demostrar|auditor|inspecc', 'reconstruct|demonstrat|audit|inspect', 'reconstru|demonstrar|auditor|inspec'),
        _c('fase', _('antes, durante y después', 'before, during and after', 'antes, durante e depois'), 'antes|durante|despues', 'before|during|after', 'antes|durante|depois'),
        _c('mi', _('manual del investigador', 'investigator’s brochure', 'brochura do investigador'), 'manual del investigador|preclinic|seguridad', 'investigator.s brochure|nonclinical|preclinical|safety', 'brochura|pre-clinic|seguranca'),
        _c('tmf', _('archivo maestro del ensayo', 'trial master file', 'arquivo mestre do ensaio'), 'archivo|tmf|maestro|25 anos', 'file|tmf|master|25 years', 'arquivo|tmf|mestre|25 anos')
      ]
    },
    fase: {antes: _('Antes del inicio del ensayo', 'Before the trial starts', 'Antes do início do ensaio'), durante: _('Durante el ensayo', 'During the trial', 'Durante o ensaio'), despues: _('Al terminar el ensayo', 'After the trial ends', 'No fim do ensaio')},
    banco: [
      {k: 'antes', txt: _('Manual del investigador', 'Investigator’s brochure', 'Brochura do investigador'), por: _('Se necesita para evaluar el ensayo.', 'Needed to evaluate the trial.', 'É precisa para avaliar o ensaio.')},
      {k: 'antes', txt: _('Dictamen favorable del comité de ética', 'Favourable ethics committee opinion', 'Parecer favorável do comité de ética'), por: _('Sin él no se empieza.', 'Without it nothing starts.', 'Sem ele não se começa.')},
      {k: 'antes', txt: _('Currículos de los investigadores', 'Investigators’ CVs', 'Currículos dos investigadores'), por: _('Prueban su cualificación.', 'They show qualification.', 'Provam a sua qualificação.')},
      {k: 'durante', txt: _('Informes de las visitas de monitorización', 'Monitoring visit reports', 'Relatórios das visitas de monitorização'), por: _('Se generan mientras dura el ensayo.', 'Generated while the trial runs.', 'Geram-se enquanto dura o ensaio.')},
      {k: 'durante', txt: _('Notificaciones de acontecimientos adversos graves', 'Serious adverse event reports', 'Notificações de acontecimentos adversos graves'), por: _('Durante el seguimiento.', 'During follow-up.', 'Durante o seguimento.')},
      {k: 'despues', txt: _('Informe final del ensayo', 'Clinical study report', 'Relatório final do ensaio'), por: _('Al cierre.', 'At closure.', 'No encerramento.')},
      {k: 'despues', txt: _('Registro final de la medicación devuelta y destruida', 'Final log of returned and destroyed medication', 'Registo final da medicação devolvida e destruída'), por: _('Contabilidad final del producto.', 'Final product accountability.', 'Contabilidade final do produto.')}
    ],
    guarda: {veinticinco: _('Al menos 25 años', 'At least 25 years', 'Pelo menos 25 anos'), cinco: _('5 años', '5 years', '5 anos'), fin: _('Hasta el final del ensayo', 'Until the end of the trial', 'Até ao fim do ensaio'), nada: _('No hay plazo', 'There is no deadline', 'Não há prazo')},
    preOp: [_('Antes de empezar', 'Before starting', 'Antes de começar'), _('Durante el ensayo', 'During the trial', 'Durante o ensaio'), _('Al terminar', 'At the end', 'No fim'), _('No es un documento esencial', 'It is not an essential document', 'Não é um documento essencial')],
    afirma: [
      {v: true, txt: _('Los documentos esenciales permiten reconstruir y evaluar cómo se hizo el ensayo.', 'Essential documents allow reconstructing and evaluating how the trial was conducted.', 'Os documentos essenciais permitem reconstruir e avaliar como se fez o ensaio.'), por: _('Es lo que mira una inspección.', 'It is what an inspection looks at.', 'É o que vê uma inspeção.')},
      {v: false, txt: _('El manual del investigador lo redacta el investigador principal de cada centro.', 'The investigator’s brochure is written by each site’s principal investigator.', 'A brochura do investigador é redigida pelo investigador principal de cada centro.'), por: _('Lo prepara y actualiza el promotor.', 'The sponsor prepares and updates it.', 'Prepara-a e atualiza-a o promotor.')},
      {v: true, txt: _('El Reglamento (UE) 536/2014 obliga a conservar el archivo maestro al menos 25 años tras el final del ensayo.', 'Regulation (EU) 536/2014 requires keeping the master file at least 25 years after the trial ends.', 'O Regulamento (UE) 536/2014 obriga a conservar o arquivo mestre pelo menos 25 anos após o fim do ensaio.'), por: _('Artículo 58.', 'Article 58.', 'Artigo 58.')},
      {v: false, txt: _('Una vez publicado el artículo, se pueden destruir los consentimientos firmados.', 'Once the paper is published, signed consents can be destroyed.', 'Depois de publicado o artigo, podem destruir-se os consentimentos assinados.'), por: _('Se conservan con el archivo.', 'They are kept with the file.', 'Conservam-se com o arquivo.')}
    ],
    retos: {
      pre: {enun: _('¿En qué fase del ensayo debe estar disponible el manual del investigador?', 'In which trial phase must the investigator’s brochure be available?', 'Em que fase do ensaio deve estar disponível a brochura do investigador?'),
        pistas: [_('El comité lo necesita para evaluar.', 'The committee needs it to evaluate.', 'O comité precisa dela para avaliar.')], sol: _('Antes de empezar.', 'Before starting.', 'Antes de começar.')},
      cuando: _CL('¿Cuándo se genera? {0}', 'When is it generated? {0}', 'Quando se gera? {0}', 'Antes, durante o al terminar.', 'Before, during or after.', 'Antes, durante ou no fim.'),
      guarda: {enun: _('Según el Reglamento (UE) 536/2014, ¿cuánto tiempo debe conservarse el archivo maestro del ensayo?', 'Under Regulation (EU) 536/2014, how long must the trial master file be kept?', 'Segundo o Regulamento (UE) 536/2014, quanto tempo deve conservar-se o arquivo mestre do ensaio?'),
        pistas: [_('Artículo 58.', 'Article 58.', 'Artigo 58.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 7 · ALCOA+ ── */
  alcoa: {
    ciclo: {
      experimenta: _('Elige un hallazgo de una visita de monitorización y mira qué principio de integridad de los datos incumple.', 'Choose a monitoring visit finding and see which data-integrity principle it breaches.', 'Escolha um achado de uma visita de monitorização e veja que princípio de integridade dos dados incumpre.'),
      explica: _('Explica qué significa cada letra de ALCOA y cómo se corrige bien un dato en papel o en un sistema electrónico.', 'Explain what each letter of ALCOA means and how to correct a data point properly on paper or in an electronic system.', 'Explique o que significa cada letra de ALCOA e como se corrige bem um dado em papel ou num sistema eletrónico.'),
      conceptos: [
        _c('atr', _('atribuible: quién y cuándo', 'attributable: who and when', 'atribuível: quem e quando'), 'atribuible|quien|firma|iniciales', 'attributable|who|signature|initials', 'atribuivel|quem|assinatura|iniciais'),
        _c('cont', _('contemporáneo: en el momento', 'contemporaneous: at the time', 'contemporâneo: no momento'), 'contemporane|momento|al instante', 'contemporaneous|at the time', 'contemporane|momento'),
        _c('orig', _('original o copia certificada', 'original or certified copy', 'original ou cópia certificada'), 'original|copia certificada', 'original|certified copy', 'original|copia certificada'),
        _c('aud', _('pista de auditoría', 'audit trail', 'pista de auditoria'), 'pista|auditoria|traza|registro de cambios', 'audit trail|change log', 'pista|auditoria|registo de alteracoes')
      ]
    },
    pri: {atribuible: _('Atribuible', 'Attributable', 'Atribuível'), legible: _('Legible', 'Legible', 'Legível'), contemporaneo: _('Contemporáneo', 'Contemporaneous', 'Contemporâneo'), original: _('Original', 'Original', 'Original'), exacto: _('Exacto', 'Accurate', 'Exato')},
    banco: [
      {k: 'atribuible', txt: _('Una anotación en la historia sin firma ni iniciales de quien la hizo', 'A note in the record without the signature or initials of whoever made it', 'Uma anotação na história sem assinatura nem iniciais de quem a fez'), por: _('No se sabe quién la hizo.', 'It is unknown who made it.', 'Não se sabe quem a fez.')},
      {k: 'legible', txt: _('Una dosis escrita a mano que puede leerse como 1 o como 7', 'A handwritten dose that can be read as 1 or 7', 'Uma dose escrita à mão que pode ler-se como 1 ou como 7'), por: _('No se puede leer con seguridad.', 'It cannot be read with certainty.', 'Não se pode ler com segurança.')},
      {k: 'contemporaneo', txt: _('Las constantes de la visita se anotan una semana después de memoria', 'Visit vital signs are noted a week later from memory', 'Os sinais vitais da visita anotam-se uma semana depois de memória'), por: _('Se registra cuando ocurre.', 'It is recorded when it happens.', 'Regista-se quando ocorre.')},
      {k: 'original', txt: _('Se descarta el electrocardiograma impreso y solo se guarda una foto del móvil', 'The printed ECG is discarded and only a phone photo is kept', 'Descarta-se o eletrocardiograma impresso e só se guarda uma foto do telemóvel'), por: _('Hace falta el original o una copia certificada.', 'The original or a certified copy is needed.', 'É preciso o original ou uma cópia certificada.')},
      {k: 'exacto', txt: _('El cuaderno dice 78 kg y la báscula marcaba 87 kg', 'The case report form says 78 kg and the scale showed 87 kg', 'O caderno diz 78 kg e a balança marcava 87 kg'), por: _('El dato no refleja lo medido.', 'The data do not reflect what was measured.', 'O dado não reflete o que se mediu.')}
    ],
    corr: {bien: _('Tachar con una línea que deje leer el dato, escribir el nuevo, con iniciales, fecha y motivo', 'Strike through with one line leaving the old value readable, write the new one, with initials, date and reason', 'Riscar com uma linha que deixe ler o dado, escrever o novo, com iniciais, data e motivo'), tipex: _('Usar corrector líquido y escribir encima', 'Use correction fluid and write over it', 'Usar corretor líquido e escrever por cima'), rehacer: _('Pasar la hoja a limpio y destruir la original', 'Rewrite the page cleanly and destroy the original', 'Passar a folha a limpo e destruir a original'), lapiz: _('Escribir a lápiz para poder borrar', 'Write in pencil so it can be erased', 'Escrever a lápis para poder apagar')},
    preOp: [_('Contemporáneo: se anota cuando ocurre', 'Contemporaneous: it is noted when it happens', 'Contemporâneo: anota-se quando ocorre'), _('Legible', 'Legible', 'Legível'), _('Atribuible', 'Attributable', 'Atribuível'), _('No incumple nada', 'It breaches nothing', 'Não incumpre nada')],
    afirma: [
      {v: true, txt: _('En un sistema electrónico, la pista de auditoría registra quién cambió un dato, cuándo y por qué.', 'In an electronic system, the audit trail records who changed a data point, when and why.', 'Num sistema eletrónico, a pista de auditoria regista quem mudou um dado, quando e porquê.'), por: _('Es la versión electrónica de la corrección en papel.', 'It is the electronic version of the paper correction.', 'É a versão eletrónica da correção em papel.')},
      {v: false, txt: _('Corregir un dato con corrector líquido es aceptable si queda limpio.', 'Correcting with correction fluid is acceptable if it looks clean.', 'Corrigir um dado com corretor líquido é aceitável se ficar limpo.'), por: _('El dato original debe seguir legible.', 'The original value must remain legible.', 'O dado original deve continuar legível.')},
      {v: true, txt: _('ALCOA+ añade que los datos sean completos, coherentes, duraderos y disponibles.', 'ALCOA+ adds that data be complete, consistent, enduring and available.', 'ALCOA+ acrescenta que os dados sejam completos, coerentes, duradouros e disponíveis.'), por: _('El «más» de ALCOA+.', 'The “plus” in ALCOA+.', 'O «mais» de ALCOA+.')},
      {v: false, txt: _('Si el investigador recuerda bien el valor, puede anotarlo días después sin indicarlo.', 'If the investigator remembers the value well, they may note it days later without saying so.', 'Se o investigador se lembrar bem do valor, pode anotá-lo dias depois sem o indicar.'), por: _('Incumple el principio de contemporaneidad.', 'It breaches contemporaneity.', 'Incumpre o princípio da contemporaneidade.')}
    ],
    retos: {
      pre: {enun: _('Las constantes de una visita se anotan una semana después, de memoria. ¿Qué principio de integridad se incumple?', 'Visit vital signs are noted a week later from memory. Which integrity principle is breached?', 'Os sinais vitais de uma visita anotam-se uma semana depois, de memória. Que princípio de integridade se incumpre?'),
        pistas: [_('¿Cuándo debe registrarse un dato?', 'When should data be recorded?', 'Quando deve registar-se um dado?')], sol: _('Contemporáneo.', 'Contemporaneous.', 'Contemporâneo.')},
      principio: _CL('¿Qué principio se incumple? {0}', 'Which principle is breached? {0}', 'Que princípio se incumpre? {0}', 'Atribuible, legible, contemporáneo, original o exacto.', 'Attributable, legible, contemporaneous, original or accurate.', 'Atribuível, legível, contemporâneo, original ou exato.'),
      corr: {enun: _('Has escrito mal la tensión arterial en la hoja de papel del ensayo. ¿Cómo la corriges?', 'You wrote the blood pressure wrongly on the paper trial form. How do you correct it?', 'Escreveu mal a tensão arterial na folha de papel do ensaio. Como a corrige?'),
        pistas: [_('El dato original debe seguir legible.', 'The original value must stay legible.', 'O dado original deve continuar legível.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 8 · Datos fuente ── */
  fuente: {
    ciclo: {
      experimenta: _('Cambia los campos verificados y las discrepancias encontradas en una visita de monitorización y mira la tasa de errores.', 'Change verified fields and discrepancies found in a monitoring visit and see the error rate.', 'Mude os campos verificados e as discrepâncias encontradas numa visita de monitorização e veja a taxa de erros.'),
      explica: _('Explica qué es un documento fuente, por qué la historia clínica debe reflejar todo lo que va al cuaderno y qué se hace con una discrepancia.', 'Explain what a source document is, why the clinical record must reflect everything that goes into the case report form and what is done with a discrepancy.', 'Explique o que é um documento-fonte, porque a história clínica deve refletir tudo o que vai para o caderno e o que se faz com uma discrepância.'),
      conceptos: [
        _c('fte', _('documento fuente: donde se anota primero', 'source document: where first recorded', 'documento-fonte: onde se anota primeiro'), 'fuente|primer registro|historia clinica', 'source|first record|medical record', 'fonte|primeiro registo|historia clinica'),
        _c('crd', _('el cuaderno copia de la fuente', 'the CRF copies the source', 'o caderno copia da fonte'), 'cuaderno|crd|transcrib', 'case report form|crf|transcrib', 'caderno|crd|transcri'),
        _c('query', _('consulta y corrección', 'query and correction', 'consulta e correção'), 'consulta|query|correccion|resolver', 'query|correction|resolve', 'consulta|query|correcao|resolver'),
        _c('riesgo', _('monitorización basada en el riesgo', 'risk-based monitoring', 'monitorização baseada no risco'), 'riesgo|critico|muestreo|centralizad', 'risk|critical|sampling|centrali', 'risco|critico|amostragem|centraliz')
      ]
    },
    tipo: {fuente: _('Documento fuente', 'Source document', 'Documento-fonte'), crd: _('Cuaderno de recogida de datos (CRD)', 'Case report form (CRF)', 'Caderno de recolha de dados (CRD)'), esencial: _('Documento esencial del archivo', 'Essential file document', 'Documento essencial do arquivo')},
    banco: [
      {k: 'fuente', txt: _('La nota de evolución que escribe el médico en la historia clínica el día de la visita', 'The progress note the doctor writes in the clinical record on the visit day', 'A nota de evolução que o médico escreve na história clínica no dia da visita'), por: _('Es el primer registro.', 'It is the first record.', 'É o primeiro registo.')},
      {k: 'fuente', txt: _('El informe del laboratorio con la creatinina', 'The laboratory report with creatinine', 'O relatório do laboratório com a creatinina'), por: _('Dato original.', 'Original data.', 'Dado original.')},
      {k: 'crd', txt: _('El formulario electrónico donde se transcribe la creatinina para el promotor', 'The electronic form where creatinine is transcribed for the sponsor', 'O formulário eletrónico onde se transcreve a creatinina para o promotor'), por: _('Recoge datos de la fuente.', 'It collects data from the source.', 'Recolhe dados da fonte.')},
      {k: 'esencial', txt: _('El registro de delegación de tareas del equipo investigador', 'The investigator team’s delegation log', 'O registo de delegação de tarefas da equipa investigadora'), por: _('Documento del archivo del investigador.', 'An investigator file document.', 'Documento do arquivo do investigador.')}
    ],
    preOp: [_('Un 2,5 %', '2.5%', '2,5 %'), _('Un 25 %', '25%', '25 %'), _('Un 0,25 %', '0.25%', '0,25 %'), _('Un 40 %', '40%', '40 %')],
    afirma: [
      {v: true, txt: _('Todo dato del cuaderno de recogida de datos debe poder comprobarse en un documento fuente.', 'Every case report form data point must be verifiable in a source document.', 'Todo o dado do caderno de recolha de dados deve poder verificar-se num documento-fonte.'), por: _('Salvo que el protocolo diga que el cuaderno es la fuente.', 'Unless the protocol states the CRF is the source.', 'Salvo se o protocolo disser que o caderno é a fonte.')},
      {v: false, txt: _('Ante una discrepancia, el monitor corrige directamente la historia clínica.', 'Faced with a discrepancy, the monitor directly corrects the clinical record.', 'Perante uma discrepância, o monitor corrige diretamente a história clínica.'), por: _('Abre una consulta; corrige el centro.', 'They raise a query; the site corrects.', 'Abre uma consulta; corrige o centro.')},
      {v: true, txt: _('La monitorización basada en el riesgo concentra la verificación en los datos críticos.', 'Risk-based monitoring focuses verification on critical data.', 'A monitorização baseada no risco concentra a verificação nos dados críticos.'), por: _('Variable principal, seguridad y consentimiento.', 'Primary endpoint, safety and consent.', 'Variável principal, segurança e consentimento.')},
      {v: false, txt: _('Si un dato no consta en la historia, se puede anotar en el cuaderno lo que diga el paciente por teléfono meses después.', 'If a data point is not in the record, what the patient says by phone months later can be entered in the CRF.', 'Se um dado não constar da história, pode anotar-se no caderno o que o doente disser por telefone meses depois.'), por: _('No sería un dato fiable ni contemporáneo.', 'It would be neither reliable nor contemporaneous.', 'Não seria um dado fiável nem contemporâneo.')}
    ],
    retos: {
      pre: {enun: _('En una visita de monitorización se verifican 400 campos y se encuentran 10 discrepancias. ¿Cuál es la tasa de discrepancias?', 'In a monitoring visit 400 fields are verified and 10 discrepancies found. What is the discrepancy rate?', 'Numa visita de monitorização verificam-se 400 campos e encontram-se 10 discrepâncias. Qual é a taxa de discrepâncias?'),
        pistas: [_('Discrepancias entre campos verificados.', 'Discrepancies over verified fields.', 'Discrepâncias a dividir pelos campos verificados.')], sol: _('Un 2,5 %.', '2.5%.', '2,5 %.')},
      tasa: {enun: _('Se verifican {0} campos y hay {1} discrepancias. ¿Cuál es la tasa de discrepancias (%)?', '{0} fields verified and {1} discrepancies. What is the discrepancy rate (%)?', 'Verificam-se {0} campos e há {1} discrepâncias. Qual é a taxa de discrepâncias (%)?'),
        pistas: [_('Discrepancias / campos × 100.', 'Discrepancies / fields × 100.', 'Discrepâncias / campos × 100.')], sol: _('{2} %.', '{2}%.', '{2} %.')},
      tipo: _CL('¿Qué es? {0}', 'What is it? {0}', 'O que é? {0}', 'Documento fuente, cuaderno de recogida de datos o documento esencial.', 'Source document, case report form or essential document.', 'Documento-fonte, caderno de recolha de dados ou documento essencial.'),
      afirma: _VF
    }
  }
};
