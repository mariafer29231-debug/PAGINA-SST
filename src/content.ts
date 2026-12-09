export type GlossaryItem = { id: number; term: string; definition: string; example: string };
export type LegalItem = { id: number; question: string; answer: string };

export const glossary: GlossaryItem[] = [
  {
    "id": 1,
    "term": "Peligro",
    "definition": "Fuente, situación o acto con potencial de causar daño a la salud, lesiones, daños materiales o afectaciones al entorno laboral.",
    "example": "En la sala de servidores de SoftSolutions, una regleta eléctrica deteriorada constituye un peligro porque puede producir descarga o incendio. Se debe retirar de servicio y reportar para su reemplazo."
  },
  {
    "id": 2,
    "term": "Riesgo",
    "definition": "Combinación de la probabilidad de que ocurra un evento peligroso y la severidad de sus consecuencias.",
    "example": "Un desarrollador trabaja ocho horas con la pantalla a una distancia inadecuada. Existe riesgo de fatiga visual; se controla ajustando distancia, brillo, iluminación y pausas."
  },
  {
    "id": 3,
    "term": "Identificación de peligros",
    "definition": "Proceso sistemático para reconocer fuentes, situaciones o actos que pueden generar daño en los lugares de trabajo.",
    "example": "Durante una inspección, el responsable SST identifica cables atravesando el paso entre estaciones de trabajo y registra el peligro para corregirlo."
  },
  {
    "id": 4,
    "term": "Evaluación y valoración del riesgo (IPER)",
    "definition": "Proceso para estimar el nivel de riesgo a partir de la probabilidad y las consecuencias, y determinar si requiere intervención. IPER significa identificación de peligros y evaluación de riesgos.",
    "example": "SoftSolutions evalúa el riesgo de incendio en el cuarto de servidores considerando conexiones, carga eléctrica, controles existentes y posibles consecuencias, y prioriza acciones según el resultado."
  },
  {
    "id": 5,
    "term": "Accidente de trabajo (AT)",
    "definition": "Suceso repentino que sobreviene por causa o con ocasión del trabajo y que produce lesión orgánica, perturbación funcional o psiquiátrica, invalidez o muerte, conforme a la legislación aplicable.",
    "example": "Un técnico sufre una descarga al manipular un equipo conectado durante una reparación. Se activa la atención de emergencia, se reporta el evento y se investiga."
  },
  {
    "id": 6,
    "term": "Enfermedad laboral (EL)",
    "definition": "Enfermedad contraída como resultado de la exposición a factores de riesgo inherentes a la actividad laboral o del medio en que el trabajador se ha visto obligado a trabajar, según la normativa colombiana.",
    "example": "Una persona que realiza digitación intensiva y repetitiva desarrolla una afección musculoesquelética reconocida como laboral tras la evaluación correspondiente."
  },
  {
    "id": 7,
    "term": "ATEL",
    "definition": "Sigla utilizada para referirse conjuntamente a accidentes de trabajo y enfermedades laborales.",
    "example": "El área SST consolida los reportes ATEL de SoftSolutions para analizar causas, tendencias y medidas de prevención, sin confundirlos con incidentes sin lesión."
  },
  {
    "id": 8,
    "term": "Acto inseguro o subestándar",
    "definition": "Comportamiento que se aparta de un procedimiento o práctica segura y puede contribuir a un accidente o exposición.",
    "example": "Un técnico desconecta un servidor tirando del cable y sin aplicar el procedimiento seguro. La empresa debe reforzar la capacitación y exigir el método correcto."
  },
  {
    "id": 9,
    "term": "Condición insegura o subestándar",
    "definition": "Estado físico u organizacional del lugar de trabajo que puede favorecer un accidente o daño a la salud.",
    "example": "Un cable de alimentación con aislamiento roto en el rack es una condición insegura. Se señaliza el área y se solicita reparación por personal autorizado."
  },
  {
    "id": 10,
    "term": "Ergonomía",
    "definition": "Disciplina que adapta el trabajo, los equipos y el entorno a las capacidades y limitaciones de las personas para mejorar seguridad, salud y desempeño.",
    "example": "Se ajustan silla, escritorio, monitor y periféricos para que el programador mantenga una postura neutral y reduzca molestias musculares."
  },
  {
    "id": 11,
    "term": "Ergonomía cognitiva",
    "definition": "Rama de la ergonomía que estudia procesos mentales como percepción, memoria, razonamiento y carga mental en la interacción con tareas y sistemas.",
    "example": "Un desarrollador recibe alertas constantes de varias plataformas y cambia continuamente de tarea. Se reorganizan notificaciones y prioridades para reducir sobrecarga cognitiva."
  },
  {
    "id": 12,
    "term": "Riesgo biomecánico",
    "definition": "Riesgo asociado con posturas forzadas o mantenidas, movimientos repetitivos, manipulación de cargas y esfuerzos que pueden afectar músculos y articulaciones.",
    "example": "Una programadora permanece sentada y encorvada durante varias horas. Se ajusta el puesto, se promueve alternancia postural y se programan pausas."
  },
  {
    "id": 13,
    "term": "Síndrome del túnel carpiano",
    "definition": "Afección por compresión del nervio mediano en la muñeca, que puede causar hormigueo, dolor, adormecimiento o debilidad en mano y dedos.",
    "example": "Un trabajador reporta hormigueo frecuente en pulgar e índice tras tareas repetitivas. Se solicita valoración de salud y se revisan teclado, mouse, postura y organización del trabajo; no se diagnostica solo por el reporte."
  },
  {
    "id": 14,
    "term": "Síndrome visual informático",
    "definition": "Conjunto de molestias visuales y oculares asociadas al uso prolongado de pantallas, como sequedad, visión borrosa, fatiga y dolor de cabeza.",
    "example": "Una desarrolladora presenta ojos secos y visión borrosa al final de la jornada. Se revisan reflejos, distancia de pantalla, iluminación y descansos visuales."
  },
  {
    "id": 15,
    "term": "Riesgo psicosocial",
    "definition": "Condiciones de la organización, el contenido del trabajo y las relaciones laborales que pueden afectar la salud y el bienestar psicológico y físico.",
    "example": "La entrega de un proyecto con plazos imposibles, horas extra frecuentes y poca autonomía genera estrés. Se revisan cargas, tiempos, liderazgo y apoyo del equipo."
  },
  {
    "id": 16,
    "term": "Carga mental",
    "definition": "Cantidad y complejidad de información y demandas cognitivas que una persona debe procesar para realizar su trabajo.",
    "example": "Un programador debe depurar código, atender chats, asistir a reuniones y responder incidentes simultáneamente. Se limitan interrupciones y se distribuyen tareas."
  },
  {
    "id": 17,
    "term": "Pausa activa",
    "definition": "Descanso breve acompañado de movimientos suaves o ejercicios de movilidad que interrumpen la postura mantenida y favorecen la recuperación durante la jornada.",
    "example": "A media mañana, el equipo realiza movilidad de cuello, hombros, manos y espalda durante unos minutos, sin reemplazar los descansos ni la evaluación ergonómica."
  },
  {
    "id": 18,
    "term": "Higiene postural",
    "definition": "Conjunto de hábitos y ajustes para mantener posturas y movimientos que reduzcan cargas innecesarias sobre el cuerpo.",
    "example": "El trabajador coloca la pantalla frente a sus ojos, apoya los pies y mantiene muñecas alineadas al digitar para disminuir tensión."
  },
  {
    "id": 19,
    "term": "COPASST",
    "definition": "Comité Paritario de Seguridad y Salud en el Trabajo; organismo de promoción y vigilancia de las normas y actividades del SG-SST, integrado por representantes del empleador y de los trabajadores conforme a la normativa.",
    "example": "El COPASST revisa reportes de tropiezos por cableado, propone inspecciones y hace seguimiento a las acciones correctivas."
  },
  {
    "id": 20,
    "term": "Comité de Convivencia Laboral (CCL)",
    "definition": "Instancia preventiva encargada de promover relaciones laborales respetuosas y tramitar situaciones que puedan constituir acoso laboral, de acuerdo con sus competencias y la normativa vigente.",
    "example": "Un trabajador informa conflictos reiterados y trato irrespetuoso en el equipo de desarrollo. El comité aplica el procedimiento confidencial y preventivo correspondiente."
  },
  {
    "id": 21,
    "term": "Sistema de Gestión de SST (SG-SST)",
    "definition": "Proceso lógico y por etapas, basado en la mejora continua, que incluye política, organización, planificación, aplicación, evaluación, auditoría y acciones de mejora para anticipar, reconocer, evaluar y controlar riesgos laborales.",
    "example": "SoftSolutions establece objetivos SST, identifica peligros, ejecuta capacitaciones, verifica indicadores y ajusta controles cada año o cuando sea necesario."
  },
  {
    "id": 22,
    "term": "Jerarquía de controles",
    "definition": "Orden de preferencia para intervenir riesgos: eliminación, sustitución, controles de ingeniería, controles administrativos y elementos de protección personal.",
    "example": "Para reducir tropiezos, primero se elimina el cableado del paso mediante canaletas (ingeniería) en lugar de depender únicamente de señales o de pedir cuidado."
  },
  {
    "id": 23,
    "term": "Elemento de Protección Personal (EPP)",
    "definition": "Equipo o dispositivo destinado a ser llevado o sujetado por el trabajador para protegerlo de uno o varios riesgos, cuando estos no se han podido controlar suficientemente por otros medios.",
    "example": "El técnico que realiza una tarea autorizada con riesgo residual usa el EPP definido en el análisis de trabajo, por ejemplo protección ocular cuando la tarea lo exige."
  },
  {
    "id": 24,
    "term": "Bloqueo y etiquetado (LOTO)",
    "definition": "Procedimiento para aislar fuentes de energía, bloquear los dispositivos de aislamiento y colocar etiquetas para evitar una energización inesperada durante mantenimiento.",
    "example": "Antes de intervenir un equipo eléctrico del rack, el técnico autorizado aísla la energía, coloca candado y etiqueta, verifica ausencia de energía y sigue el procedimiento establecido."
  },
  {
    "id": 25,
    "term": "Inspección de seguridad",
    "definition": "Revisión planificada o rutinaria de instalaciones, equipos y condiciones de trabajo para detectar desviaciones y definir acciones correctivas.",
    "example": "El responsable inspecciona semanalmente tomas, extensiones, pasillos, extintores y climatización del cuarto de servidores, registrando hallazgos y responsables."
  },
  {
    "id": 26,
    "term": "Plan de prevención, preparación y respuesta ante emergencias",
    "definition": "Conjunto organizado de recursos, procedimientos y responsabilidades para prevenir, prepararse y responder ante situaciones de emergencia.",
    "example": "Ante una alarma de incendio, el personal de SoftSolutions sigue la ruta señalizada, evacúa al punto de encuentro y espera instrucciones de la brigada."
  },
  {
    "id": 27,
    "term": "Brigada de emergencias",
    "definition": "Grupo de trabajadores capacitados y organizados para apoyar la prevención y respuesta inicial ante emergencias, dentro de su entrenamiento y sin sustituir a los organismos especializados.",
    "example": "La brigada guía la evacuación, verifica que no queden personas en las áreas asignadas y comunica novedades al coordinador de emergencias."
  },
  {
    "id": 28,
    "term": "Incidente de trabajo",
    "definition": "Suceso ocurrido en el curso del trabajo o en relación con este que tuvo el potencial de ser un accidente, aunque no produjo lesión ni daño en las personas.",
    "example": "Una extensión genera chispas en la sala de servidores, pero nadie resulta lesionado. Se reporta como incidente y se investiga para evitar que se repita."
  },
  {
    "id": 29,
    "term": "Vigilancia de la salud de los trabajadores",
    "definition": "Recopilación, análisis e interpretación sistemática de información sobre la salud de los trabajadores y su exposición, para orientar acciones preventivas respetando la confidencialidad.",
    "example": "Con apoyo de profesionales competentes, la empresa analiza tendencias de molestias visuales y musculoesqueléticas y ajusta controles colectivos, protegiendo los datos personales."
  },
  {
    "id": 30,
    "term": "Residuos de aparatos eléctricos y electrónicos (RAEE)",
    "definition": "Residuos derivados de equipos eléctricos y electrónicos descartados, incluidos computadores, monitores, baterías y periféricos, que requieren manejo diferenciado.",
    "example": "Cuando se reemplazan monitores y baterías, SoftSolutions los almacena temporalmente de forma segura y los entrega a un gestor autorizado, evitando mezclarlos con residuos ordinarios."
  }
];

export const legalQuestions: LegalItem[] = [
  {
    "id": 1,
    "question": "Nombre y explique los componentes o subsistemas de los cuales se compone la Ley 100 de 1993.",
    "answer": "La Ley 100 de 1993 creó el Sistema de Seguridad Social Integral en Colombia, compuesto por cuatro grandes componentes:\nSistema General de Pensiones: garantiza la protección económica de las personas cuando llegan a la edad de jubilación, sufren una invalidez o fallecen, mediante el reconocimiento de pensiones.\nSistema General de Seguridad Social en Salud: garantiza que las personas puedan acceder a los servicios médicos, tratamientos, medicamentos y atención en salud.\nSistema General de Riesgos Laborales: protege a los trabajadores frente a accidentes de trabajo y enfermedades laborales, brindando atención médica y prestaciones económicas cuando sea necesario.\nServicios Sociales Complementarios: buscan brindar apoyo y protección a las personas que se encuentran en condiciones de vulnerabilidad, especialmente a los adultos mayores que no cuentan con recursos suficientes.\nEn una empresa de desarrollo de software, estos componentes permiten proteger a los trabajadores tanto en su salud como en su bienestar económico y laboral."
  },
  {
    "id": 2,
    "question": "¿Qué significan las siguientes siglas o acrónimos?",
    "answer": "EPS: Entidad Promotora de Salud. Son las entidades encargadas de afiliar a las personas al sistema de salud y garantizar el acceso a los servicios médicos.\nARL: Administradora de Riesgos Laborales. Se encarga de proteger a los trabajadores frente a accidentes de trabajo y enfermedades laborales.\nIPS: Institución Prestadora de Servicios de Salud. Son los hospitales, clínicas, centros médicos y laboratorios donde se prestan los servicios de salud.\nPBS: Plan de Beneficios en Salud. Es el conjunto de servicios, procedimientos, medicamentos y tecnologías en salud a los que tienen derecho los afiliados.\nADRES: Administradora de los Recursos del Sistema General de Seguridad Social en Salud. Es la entidad encargada de administrar los recursos financieros del sistema de salud colombiano.\nAFP: Administradora de Fondos de Pensiones. Son entidades encargadas de administrar los ahorros pensionales de sus afiliados."
  },
  {
    "id": 3,
    "question": "La Ley 1438 de 2011 complementó el Sistema General de Seguridad Social en Salud y planteó la modificación de los dos regímenes existentes; nómbrelos y explíquelos.",
    "answer": "Los dos regímenes del sistema de salud colombiano son:\nRégimen contributivo: está dirigido a las personas que tienen capacidad de pago, como los trabajadores dependientes, independientes y pensionados. Sus afiliados realizan aportes económicos al sistema de salud.\nRégimen subsidiado: está dirigido a las personas que no cuentan con suficientes recursos económicos para pagar su afiliación al sistema de salud. El Estado financia total o parcialmente su aseguramiento para garantizar el acceso a los servicios médicos.\nLa Ley 1438 de 2011 buscó fortalecer el sistema de salud, mejorar la calidad de la atención y avanzar hacia la cobertura universal, incluyendo medidas para facilitar la afiliación y permanencia de las personas."
  },
  {
    "id": 4,
    "question": "¿Qué reglamenta la Resolución 2013 de 1986?",
    "answer": "La Resolución 2013 de 1986 reglamenta la organización y el funcionamiento de los antiguos Comités de Medicina, Higiene y Seguridad Industrial, conocidos actualmente como COPASST. Establece cómo deben conformarse, quiénes los integran, cuáles son sus funciones y cada cuánto deben reunirse. Su finalidad es promover la prevención de accidentes y enfermedades laborales, así como vigilar el cumplimiento de las normas de seguridad y salud en el trabajo."
  },
  {
    "id": 5,
    "question": "¿Qué es el Comité Paritario de Seguridad y Salud en el Trabajo (COPASST)?",
    "answer": "El COPASST es un organismo encargado de promover y vigilar el cumplimiento de las normas de Seguridad y Salud en el Trabajo dentro de una empresa. Está conformado por representantes del empleador y de los trabajadores, quienes trabajan conjuntamente para identificar riesgos, proponer medidas preventivas y mejorar las condiciones laborales.\nPor ejemplo, en una empresa de desarrollo de software, el COPASST puede identificar riesgos relacionados con las malas posturas, el uso prolongado del computador, la iluminación inadecuada y el estrés laboral."
  },
  {
    "id": 6,
    "question": "¿Cómo debe estar compuesto el Comité Paritario de Seguridad y Salud en el Trabajo en una empresa?",
    "answer": "Según la Resolución 2013 de 1986, el comité debe tener igual número de representantes del empleador y de los trabajadores, cada uno con sus respectivos suplentes. Su composición depende de la cantidad de trabajadores:\n\n[TABLA]\nNúmero de trabajadores | Representantes por cada parte\nDe 10 a 49 | 1 principal y 1 suplente\nDe 50 a 499 | 2 principales y 2 suplentes\nDe 500 a 999 | 3 principales y 3 suplentes\n1.000 o más | 4 principales y 4 suplentes\n[/TABLA]\n\nCuando una empresa tiene menos de 10 trabajadores, debe contar con un vigía de Seguridad y Salud en el Trabajo en lugar del comité."
  },
  {
    "id": 7,
    "question": "¿Cada cuánto se debe reunir el Comité Paritario de Seguridad y Salud en el Trabajo y en qué lugar?",
    "answer": "El COPASST debe reunirse por lo menos una vez al mes, en las instalaciones de la empresa y durante el horario laboral. En caso de presentarse un accidente grave o un riesgo inminente, debe realizarse una reunión extraordinaria dentro de los cinco días siguientes al acontecimiento.\nEn una empresa con modalidad híbrida o teletrabajo, también es importante facilitar la participación de los representantes que desarrollan sus actividades fuera de las instalaciones."
  },
  {
    "id": 8,
    "question": "En el COPASST, ¿quién nombra los representantes del empleador? ¿Quién nombra los representantes de los trabajadores?",
    "answer": "Representantes del empleador: son nombrados directamente por el empleador o representante legal de la empresa.\nRepresentantes de los trabajadores: son elegidos por los mismos trabajadores mediante votación libre.\nEste procedimiento garantiza que ambas partes tengan participación y representación en las decisiones relacionadas con la seguridad y salud laboral."
  },
  {
    "id": 9,
    "question": "¿Cuál es el objeto del Decreto 1477 de 2014?",
    "answer": "El Decreto 1477 de 2014 tiene como objetivo establecer la Tabla de Enfermedades Laborales en Colombia, identificando las enfermedades que pueden desarrollarse como consecuencia de la exposición a diferentes factores de riesgo en el entorno de trabajo.\nEsta tabla incluye factores químicos, físicos, biológicos, psicosociales y ergonómicos.\nPor ejemplo, en una empresa de desarrollo de software, un trabajador podría presentar problemas musculoesqueléticos por mantener posturas inadecuadas durante largas jornadas frente al computador, o afectaciones relacionadas con factores de riesgo psicosocial."
  },
  {
    "id": 10,
    "question": "¿Qué reglamenta la Resolución 3461 de 2025?",
    "answer": "La Resolución 3461 del 1 de septiembre de 2025 reglamenta la conformación y el funcionamiento del Comité de Convivencia Laboral en las entidades públicas y empresas privadas. También establece las responsabilidades de los empleadores y de las Administradoras de Riesgos Laborales (ARL) frente a las medidas de prevención y corrección del acoso laboral.\nSu propósito es promover ambientes de trabajo respetuosos, prevenir situaciones de violencia y acoso laboral y establecer mecanismos para atender los conflictos entre trabajadores.\nEsta resolución derogó las Resoluciones 652 y 1356 de 2012."
  },
  {
    "id": 11,
    "question": "Nombre y explique las modalidades de acoso laboral que se expresan en la Ley 1010 de 2006.",
    "answer": "La Ley 1010 de 2006 establece seis modalidades principales de acoso laboral:\nMaltrato laboral: consiste en actos de violencia física o psicológica, insultos, humillaciones, ofensas o comportamientos que afectan la dignidad y autoestima de un trabajador.\nPersecución laboral: se presenta cuando una persona realiza acciones repetitivas e injustificadas para provocar la desmotivación o conseguir que un trabajador renuncie, por ejemplo, asignándole cargas excesivas de trabajo.\nDiscriminación laboral: consiste en dar un trato desfavorable a un trabajador por razones como su género, origen, religión, raza o cualquier otra condición que no esté relacionada con sus capacidades laborales.\nEntorpecimiento laboral: ocurre cuando se obstaculiza el cumplimiento de las funciones de un trabajador, dificultando su desempeño o impidiendo que realice correctamente sus actividades.\nInequidad laboral: consiste en asignar funciones o responsabilidades de manera injusta, buscando menospreciar o desvalorizar el trabajo de una persona.\nDesprotección laboral: sucede cuando se ponen en riesgo la seguridad y la integridad del trabajador al asignarle actividades sin las medidas de protección necesarias.\nEjemplo aplicado al desarrollo de software: estas situaciones pueden presentarse cuando un programador recibe humillaciones constantes, es excluido de las actividades del equipo, recibe cargas de trabajo injustificadas o se le niegan las herramientas necesarias para cumplir sus funciones."
  },
  {
    "id": 12,
    "question": "De acuerdo con la Resolución 1401 de 2007 y la Ley 1562 de 2012, defina incidente, accidente de trabajo y enfermedad laboral.",
    "answer": "Incidente de trabajo: es un suceso que ocurre durante el desarrollo de las actividades laborales y que pudo haber ocasionado un accidente, pero no produjo lesiones a las personas ni daños materiales. Ejemplo: un trabajador tropieza con un cable de un computador, pero logra recuperar el equilibrio y no sufre lesiones.\nAccidente de trabajo: es un acontecimiento repentino que ocurre por causa o con ocasión del trabajo y que provoca lesiones físicas, alteraciones funcionales o psicológicas, invalidez o incluso la muerte. Ejemplo: un desarrollador de software sufre una caída en la oficina mientras realiza sus actividades laborales.\nEnfermedad laboral: es aquella que se desarrolla como consecuencia de la exposición a factores de riesgo relacionados con las actividades o condiciones del trabajo. Ejemplo: un trabajador que desarrolla una lesión musculoesquelética debido a las posturas inadecuadas y los movimientos repetitivos durante sus jornadas frente al computador."
  },
  {
    "id": 13,
    "question": "¿Quiénes deben estar afiliados al Sistema General de Riesgos Laborales?",
    "answer": "Deben estar afiliados obligatoriamente:\nLos trabajadores dependientes, tanto nacionales como extranjeros.\nLos servidores públicos.\nLas personas vinculadas mediante contratos de prestación de servicios con duración superior a un mes, cuando se cumplan las condiciones legales.\nLos trabajadores asociados a cooperativas y precooperativas de trabajo asociado.\nLos estudiantes que realicen actividades que impliquen riesgos ocupacionales, en los casos establecidos por la normativa.\nLos trabajadores independientes que desarrollen actividades de alto riesgo, según las disposiciones legales.\nTambién existen personas que pueden afiliarse voluntariamente cuando cumplen los requisitos establecidos por la ley.\nEn una empresa de desarrollo de software, todos los empleados vinculados mediante contrato laboral deben estar afiliados a una ARL, sin importar si trabajan presencialmente, desde casa o de manera híbrida."
  },
  {
    "id": 14,
    "question": "Según la normatividad, ¿cuándo se considera accidente de trabajo? (Incluya su aplicación en trabajo en casa o teletrabajo).",
    "answer": "Se considera accidente de trabajo cuando ocurre un suceso repentino por causa o con ocasión de las actividades laborales y produce una lesión física, psicológica, invalidez o muerte. También se consideran accidentes laborales los siguientes casos:\nCuando el trabajador sufre un accidente mientras cumple órdenes de su empleador, incluso fuera de las instalaciones o del horario habitual.\nCuando ocurre durante el desplazamiento entre la residencia y el trabajo, siempre que el transporte sea suministrado por el empleador.\nCuando sucede durante actividades recreativas, deportivas o culturales realizadas por cuenta o en representación de la empresa.\nCuando ocurre durante el ejercicio de funciones sindicales.\nAplicación al trabajo en casa o teletrabajo: si un desarrollador de software sufre una caída mientras realiza sus actividades laborales en el espacio de trabajo previamente informado y autorizado, el hecho puede considerarse accidente laboral. También puede ocurrir si presenta una lesión durante una actividad ordenada por el empleador fuera de su lugar habitual de trabajo.\nEs importante aclarar que no todo accidente ocurrido dentro de la vivienda se considera laboral; debe existir una relación con las actividades de trabajo."
  },
  {
    "id": 15,
    "question": "Nombre las prestaciones asistenciales a las que tiene derecho un trabajador que sufre un accidente de trabajo o una enfermedad laboral.",
    "answer": "Las prestaciones asistenciales son los servicios médicos y de rehabilitación que recibe el trabajador para recuperar su salud. Según el Decreto Ley 1295 de 1994, incluyen:\nAtención médica, quirúrgica, terapéutica y farmacéutica.\nServicios de hospitalización.\nAtención odontológica.\nSuministro de medicamentos.\nServicios auxiliares de diagnóstico y tratamiento, como exámenes médicos y radiografías.\nPrótesis y órtesis, incluyendo su reparación y reposición cuando sea necesaria.\nRehabilitación física y profesional.\nGastos de traslado necesarios para recibir los servicios médicos.\nEstas prestaciones buscan garantizar la recuperación del trabajador y facilitar su reincorporación a las actividades laborales."
  },
  {
    "id": 16,
    "question": "Nombre y explique las prestaciones económicas a las que tiene derecho un trabajador que sufre un accidente de trabajo o una enfermedad laboral.",
    "answer": "Las prestaciones económicas son los pagos o compensaciones que recibe un trabajador cuando un accidente de trabajo o una enfermedad laboral afecta su capacidad para desempeñar sus funciones. Según la Ley 776 de 2002, son las siguientes:\nSubsidio por incapacidad temporal: es el pago que recibe el trabajador cuando no puede realizar sus actividades laborales durante un tiempo determinado debido a una lesión o enfermedad laboral. Corresponde al 100 % del salario base de cotización, según las condiciones legales.\nIndemnización por incapacidad permanente parcial: es una compensación económica que recibe el trabajador cuando presenta una disminución permanente de su capacidad laboral entre el 5 % y menos del 50 %.\nPensión de invalidez: se reconoce cuando el trabajador pierde el 50 % o más de su capacidad laboral como consecuencia de un accidente o enfermedad laboral.\nPensión de sobrevivientes: es una prestación económica que reciben los familiares o beneficiarios del trabajador cuando este fallece debido a un accidente o enfermedad laboral.\nAuxilio funerario: es una ayuda económica destinada a cubrir los gastos funerarios del trabajador o pensionado que fallece por causas relacionadas con el sistema de riesgos laborales."
  },
  {
    "id": 17,
    "question": "¿Cuál es el objeto de la Resolución 1401 de 2007?",
    "answer": "La Resolución 1401 de 2007 tiene como objeto establecer las obligaciones y los requisitos mínimos para realizar la investigación de incidentes y accidentes de trabajo. Busca identificar las causas que originan estos acontecimientos y establecer medidas correctivas para eliminar o reducir los riesgos, prevenir nuevos accidentes y proteger la salud de los trabajadores."
  },
  {
    "id": 18,
    "question": "Realice un resumen del artículo 6 al artículo 10 de la Resolución 1401 de 2007.",
    "answer": "Artículo 6. Metodología de investigación: establece que cada empresa puede utilizar la metodología que mejor se adapte a sus actividades y necesidades para investigar los incidentes y accidentes laborales, siempre que permita identificar sus causas y prevenir su repetición.\nArtículo 7. Equipo investigador: establece que la empresa debe conformar un equipo encargado de investigar los incidentes y accidentes. Este debe estar integrado como mínimo por el jefe inmediato o supervisor, un representante del COPASST o vigía y la persona encargada del programa de SST. En accidentes graves o mortales se requiere también la participación de un profesional con licencia en SST.\nArtículo 8. Investigación de accidentes de trabajadores no vinculados mediante contrato laboral: establece que cuando el accidente involucra trabajadores independientes, trabajadores en misión o asociados a cooperativas, la investigación debe ser responsabilidad conjunta de las empresas o entidades involucradas, según corresponda.\nArtículo 9. Contenido del informe de investigación: indica que el informe debe contener información completa del trabajador, las circunstancias del accidente, las lesiones ocasionadas, las causas identificadas, las conclusiones y las medidas de prevención y control propuestas.\nArtículo 10. Descripción del accidente o incidente: establece que se debe realizar una descripción detallada de lo sucedido, indicando cuándo, dónde y cómo ocurrió, qué actividad realizaba el trabajador y quiénes estaban presentes. Para obtener información se pueden utilizar fotografías, videos, entrevistas a testigos y revisión del lugar de los hechos."
  },
  {
    "id": 19,
    "question": "¿Cuál es el objeto de la Resolución 0312 de 2019?",
    "answer": "La Resolución 0312 de 2019 tiene como objeto establecer los Estándares Mínimos del Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST) que deben cumplir las empresas, empleadores y contratantes en Colombia.\nSu finalidad es garantizar condiciones laborales seguras, prevenir accidentes y enfermedades laborales y establecer requisitos que deben implementarse de acuerdo con el número de trabajadores, la actividad económica y el nivel de riesgo de cada organización."
  },
  {
    "id": 20,
    "question": "¿Cuáles son los estándares mínimos que debe cumplir una empresa de acuerdo con los artículos 3, 4, 9, 10, 16 y 17 de la Resolución 0312 de 2019? (Indique cuál grupo aplica a su empresa ficticia base según el número de trabajadores).",
    "answer": "La Resolución 0312 de 2019 establece diferentes estándares dependiendo del tamaño de la empresa y de su clasificación de riesgo laboral. Los artículos solicitados se organizan de la siguiente manera:\nArtículo 3. Empresas con 10 o menos trabajadores y riesgo I, II o III.\nDeben cumplir con siete estándares principales:\nAsignar una persona capacitada para diseñar el Sistema de Gestión de SST.\nGarantizar la afiliación de los trabajadores al sistema de seguridad social.\nRealizar capacitaciones sobre seguridad y salud en el trabajo.\nElaborar un plan anual de trabajo en SST.\nRealizar evaluaciones médicas ocupacionales.\nIdentificar los peligros y evaluar los riesgos laborales.\nImplementar medidas de prevención y control de los riesgos identificados.\nArtículo 4. Responsables del diseño e implementación para empresas con 10 o menos trabajadores.\nEstablece quiénes están autorizados para diseñar el SG-SST en estas empresas. Puede hacerlo un técnico en SST con licencia vigente, mínimo un año de experiencia certificada y curso de 50 horas, o un tecnólogo, profesional o profesional con posgrado en SST que cumpla los requisitos correspondientes. También aclara que tener únicamente el curso de 50 horas no autoriza para diseñar el sistema.\nArtículo 9. Empresas de 11 a 50 trabajadores y riesgo I, II o III.\nDeben cumplir estándares como:\nAsignación de una persona capacitada para diseñar el SG-SST.\nAsignación de recursos económicos para seguridad y salud laboral.\nAfiliación al sistema de seguridad social.\nConformación y funcionamiento del COPASST.\nConformación del Comité de Convivencia Laboral.\nPrograma de capacitación.\nPolítica de Seguridad y Salud en el Trabajo.\nPlan anual de trabajo.\nArchivo y conservación de documentos del SG-SST.\nIdentificación de las condiciones sociodemográficas y de salud de los trabajadores.\nEvaluaciones médicas ocupacionales.\nReporte e investigación de accidentes y enfermedades laborales.\nImplementación de actividades de prevención, promoción y control de riesgos.\nArtículo 10. Responsables del diseño e implementación para empresas de 11 a 50 trabajadores.\nEstablece que el diseño e implementación del SG-SST puede ser realizado por tecnólogos en SST con licencia vigente, mínimo dos años de experiencia certificada y curso de 50 horas. También pueden realizarlo profesionales y profesionales con posgrado en SST que cuenten con licencia vigente y el curso correspondiente.\nArtículo 16. Empresas con más de 50 trabajadores y empresas de 50 o menos trabajadores clasificadas en riesgo IV o V.\nEstas organizaciones deben cumplir con un sistema de estándares más amplio, que incluye:\nAsignación de personal responsable del diseño e implementación del SG-SST.\nAsignación de responsabilidades y recursos económicos, humanos y técnicos.\nAfiliación de todos los trabajadores a la seguridad social.\nConformación y funcionamiento del COPASST.\nConformación del Comité de Convivencia Laboral.\nPrograma anual de capacitación.\nInducción y reinducción en SST.\nPolítica y objetivos de seguridad y salud en el trabajo.\nEvaluación inicial y plan anual de trabajo.\nIdentificación de peligros y valoración de riesgos.\nPlan de prevención, preparación y respuesta ante emergencias.\nEvaluaciones médicas ocupacionales.\nInvestigación de accidentes e incidentes.\nSeguimiento, auditorías y acciones de mejora continua.\nArtículo 17. Responsables del diseño e implementación para empresas de más de 50 trabajadores.\nEstablece que el diseño e implementación del SG-SST debe estar a cargo de profesionales en Seguridad y Salud en el Trabajo o profesionales con posgrado en SST, que cuenten con licencia vigente y curso de capacitación virtual de 50 horas. Esta disposición también aplica a empresas de 50 o menos trabajadores clasificadas en riesgo IV o V.\nAplicación a nuestra empresa ficticia de desarrollo de software\nPara este ejercicio se plantea una empresa ficticia dedicada al desarrollo de software, con 8 trabajadores, que realizan actividades de programación, análisis de datos, diseño de interfaces y mantenimiento de aplicaciones, en modalidad presencial, híbrida y teletrabajo.\nSe toma como supuesto que la empresa está clasificada en riesgo I, II o III, según la clasificación que le corresponda por su actividad económica.\nPor lo tanto, le corresponde aplicar principalmente los artículos 3 y 4 de la Resolución 0312 de 2019, porque cuenta con menos de 11 trabajadores.\nEntre las medidas que debe implementar se encuentran:\nGarantizar la afiliación de todos sus trabajadores a la seguridad social.\nCapacitar al personal sobre prevención de riesgos laborales.\nIdentificar los riesgos ergonómicos por el uso prolongado del computador.\nRealizar pausas activas y promover una postura adecuada.\nEvaluar las condiciones de iluminación y organización del espacio de trabajo.\nPrevenir los riesgos psicosociales relacionados con el estrés y las cargas laborales.\nEstablecer medidas de seguridad para los trabajadores que realizan teletrabajo.\nElaborar un plan anual de trabajo en SST.\nEs importante aclarar que si la empresa tiene una clasificación de riesgo IV o V, aunque tenga solamente ocho trabajadores, deberá cumplir los estándares del capítulo III, correspondientes al artículo 16, y los requisitos del artículo 17."
  }
];
