import { useEffect, useMemo, useState } from 'react';
import { glossary, legalQuestions, type GlossaryItem, type LegalItem } from './content';

type IconName =
  | 'shield'
  | 'building'
  | 'code'
  | 'server'
  | 'headset'
  | 'briefcase'
  | 'home'
  | 'bio'
  | 'sun'
  | 'flask'
  | 'brain'
  | 'chair'
  | 'alert'
  | 'storm'
  | 'energy'
  | 'recycle'
  | 'snow'
  | 'paper'
  | 'report'
  | 'search'
  | 'bell'
  | 'course'
  | 'check'
  | 'chart'
  | 'book'
  | 'arrow'
  | 'close'
  | 'menu';

const paths: Record<IconName, React.ReactNode> = {
  shield: <><path d="M12 3 5 6v5c0 4.6 2.9 8.7 7 10 4.1-1.3 7-5.4 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></>,
  building: <><path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-4h6v4M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01"/></>,
  code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/></>,
  server: <><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/></>,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2M18 19c0 1.1-.9 2-2 2h-3"/><path d="M4 14h3v5H5a1 1 0 0 1-1-1v-4ZM20 14h-3v5h2a1 1 0 0 0 1-1v-4Z"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
  home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10M9 21v-7h6v7"/></>,
  bio: <><circle cx="12" cy="12" r="3"/><path d="M12 9c-1-5 3-6 5-4 2 3 0 6-2 7M9.5 13.5c-4 3-7 0-6-3 1-3 5-3 7-1M14 14c4 2 2 7-1 7-3 0-4-4-3-6"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
  flask: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/></>,
  brain: <><path d="M9.5 4A3 3 0 0 0 6 7a3 3 0 0 0-1 5 3 3 0 0 0 2 5.6A3 3 0 0 0 12 20V6a3 3 0 0 0-2.5-2ZM14.5 4A3 3 0 0 1 18 7a3 3 0 0 1 1 5 3 3 0 0 1-2 5.6A3 3 0 0 1 12 20V6a3 3 0 0 1 2.5-2Z"/></>,
  chair: <><path d="M7 13h10v5H7zM8 13V6a4 4 0 0 1 8 0v7M9 18l-2 4M15 18l2 4"/></>,
  alert: <><path d="M10.3 3.6 2.5 18a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></>,
  storm: <><path d="M7 18a4 4 0 1 1 .8-7.9A6 6 0 0 1 19 13a3 3 0 0 1-1 5"/><path d="m13 14-3 5h3l-2 3"/></>,
  energy: <path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z"/>,
  recycle: <><path d="m7.5 4.3 2-2.3 2 3.5M9.5 2a8.5 8.5 0 0 1 7 3.7M20 10l1 3-3.5.5M21 13a8.5 8.5 0 0 1-4 6M10 21l-3-.5.5-3.5M7 20.5a8.5 8.5 0 0 1-4-6"/></>,
  snow: <><path d="M12 2v20M4 6l16 12M20 6 4 18M8 4l4 2 4-2M8 20l4-2 4 2"/></>,
  paper: <><path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></>,
  report: <><path d="M9 3h6l1 2h3v16H5V5h3l1-2Z"/><path d="M9 13h6M9 17h4M9 9h.01"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  course: <><path d="m3 5 9-3 9 3-9 3-9-3Z"/><path d="M7 7v6c3 2 7 2 10 0V7M21 5v7"/></>,
  check: <><path d="m4 12 5 5L20 6"/></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M8 7h8M8 11h6"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
};

function Icon({ name, size = 22, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const nav = [
  ['Inicio', 'inicio'], ['Empresa', 'empresa'], ['Peligros', 'peligros'], ['Impacto ambiental', 'impacto'],
  ['Glosario', 'glosario'], ['Legislación', 'legislacion'], ['Conclusión', 'conclusion'],
];

const areas: { title: string; description: string; icon: IconName }[] = [
  { title: 'Desarrollo de software', icon: 'code', description: 'Espacios con computadores y estaciones de trabajo donde los programadores diseñan, desarrollan y prueban aplicaciones.' },
  { title: 'Sala de servidores', icon: 'server', description: 'Espacio donde se encuentran los servidores, racks, equipos de red y sistemas de almacenamiento de información.' },
  { title: 'Soporte técnico', icon: 'headset', description: 'Área encargada de solucionar problemas tecnológicos, realizar mantenimiento y atender solicitudes de los usuarios.' },
  { title: 'Área administrativa', icon: 'briefcase', description: 'Personal encargado de gestión humana, contabilidad, dirección y coordinación de proyectos.' },
  { title: 'Teletrabajo', icon: 'home', description: 'Trabajadores que realizan sus actividades desde casa mediante herramientas digitales y conexión a internet.' },
];

const hazards: { title: string; exposure: string; consequences: string; icon: IconName }[] = [
  { title: 'Biológicos', icon: 'bio', exposure: 'Virus, bacterias y hongos presentes en superficies compartidas, teclados, teléfonos y espacios cerrados.', consequences: 'Gripes, infecciones y enfermedades respiratorias.' },
  { title: 'Físicos', icon: 'sun', exposure: 'Iluminación inadecuada, ruido de ventiladores y servidores, temperaturas elevadas y radiaciones no ionizantes de equipos electrónicos.', consequences: 'Fatiga visual, dolores de cabeza, estrés térmico y molestias auditivas.' },
  { title: 'Químicos', icon: 'flask', exposure: 'Polvo acumulado, productos de limpieza, aerosoles y sustancias utilizadas para el mantenimiento de equipos.', consequences: 'Irritación en la piel, ojos y vías respiratorias.' },
  { title: 'Psicosociales', icon: 'brain', exposure: 'Sobrecarga laboral, cumplimiento de fechas de entrega, presión de clientes, largas jornadas y poca organización del tiempo.', consequences: 'Estrés, ansiedad, agotamiento mental y desmotivación.' },
  { title: 'Biomecánicos', icon: 'chair', exposure: 'Permanecer muchas horas sentado, movimientos repetitivos al utilizar el teclado y el mouse, y malas posturas.', consequences: 'Dolor de espalda, cuello, hombros, tendinitis y lesiones musculares.' },
  { title: 'Condiciones de seguridad', icon: 'alert', exposure: 'Cables desordenados, conexiones eléctricas defectuosas, sobrecarga de tomas, caídas, incendios y contacto con equipos energizados.', consequences: 'Golpes, caídas, quemaduras, electrocuciones y accidentes laborales.' },
  { title: 'Fenómenos naturales', icon: 'storm', exposure: 'Sismos, inundaciones, tormentas eléctricas y fuertes lluvias que puedan afectar las instalaciones.', consequences: 'Lesiones personales, daños en equipos, interrupción de actividades y pérdida de información.' },
];

const impacts: { title: string; text: string; icon: IconName; stat: string }[] = [
  { title: 'Consumo energético', icon: 'energy', stat: 'Energía', text: 'El uso constante de computadores, monitores, servidores, equipos de red y sistemas de climatización genera un consumo elevado de energía eléctrica. Esto contribuye indirectamente a las emisiones de gases de efecto invernadero.' },
  { title: 'Residuos de aparatos eléctricos y electrónicos (RAEE)', icon: 'recycle', stat: 'RAEE', text: 'Los computadores, teclados, mouse, baterías, cables y otros dispositivos que dejan de funcionar generan residuos electrónicos que pueden contener materiales contaminantes si no reciben una disposición adecuada.' },
  { title: 'Sistemas de climatización', icon: 'snow', stat: 'Clima', text: 'La sala de servidores necesita sistemas de refrigeración para evitar el sobrecalentamiento de los equipos. Estos sistemas consumen energía y, si presentan fugas de refrigerantes, pueden generar impactos ambientales.' },
  { title: 'Uso de papel y otros materiales', icon: 'paper', stat: 'Materiales', text: 'Aunque es una empresa tecnológica, algunas actividades administrativas todavía pueden generar residuos de papel, cartón, empaques y elementos de oficina.' },
];

const technologies: { title: string; text: string; icon: IconName }[] = [
  { title: 'Sistema de reportes de incidentes', icon: 'report', text: 'Una plataforma donde los trabajadores puedan informar sobre accidentes, condiciones inseguras y situaciones que representen algún peligro.' },
  { title: 'Software de identificación de riesgos', icon: 'search', text: 'Una herramienta digital que permita registrar los peligros de cada área, evaluar su nivel de riesgo y establecer medidas preventivas.' },
  { title: 'Recordatorios de pausas activas', icon: 'bell', text: 'Un programa que envíe notificaciones a los trabajadores para realizar descansos, estiramientos y ejercicios que reduzcan la fatiga visual y los problemas musculares.' },
  { title: 'Control de capacitaciones', icon: 'course', text: 'Una plataforma que permita programar, registrar y evaluar las capacitaciones relacionadas con prevención de accidentes, ergonomía y autocuidado.' },
  { title: 'Inspecciones digitales', icon: 'check', text: 'Formularios que permitan verificar periódicamente el estado de los computadores, instalaciones eléctricas, extintores, servidores y demás equipos de trabajo.' },
  { title: 'Seguimiento de indicadores SST', icon: 'chart', text: 'Un sistema que recopile información sobre incidentes, accidentes, enfermedades laborales y cumplimiento de las actividades preventivas.' },
];

const sources = [
  ['Ley 100 de 1993 – Gestor Normativo de Función Pública', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=5248'],
  ['Ley 1438 de 2011 – Gestor Normativo de Función Pública', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=41355'],
  ['Resolución 2013 de 1986', 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=5411'],
  ['Decreto 1477 de 2014 – Gestor Normativo', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=58849'],
  ['Resolución 3461 de 2025 – Ministerio del Trabajo', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=262916'],
  ['Ley 1010 de 2006 – Gestor Normativo de Función Pública', 'https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=18843'],
  ['Ley 1562 de 2012 – Gestor Normativo de Función Pública', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=48365'],
  ['Resolución 1401 de 2007 – Superintendencia Nacional de Salud', 'https://normograma.supersalud.gov.co/compilacion/docs/resolucion_minproteccion_1401_2007.htm'],
  ['Ley 776 de 2002 – Gestor Normativo', 'https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?0&i=16752'],
  ['Decreto 1072 de 2015 – Gestor Normativo', 'https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=72173'],
  ['Resolución 0312 de 2019 – Ministerio del Trabajo', 'https://www.mintrabajo.gov.co/documents/20147/59995826/Resolucion%2B0312-2019-%2BEstandares%2Bminimos%2Bdel%2BSistema%2Bde%2Bla%2BSeguridad%2By%2BSalud.pdf#page=8'],
];

const legalBlocks = [
  { title: 'Seguridad social', range: [1, 3], caption: 'Sistema integral, siglas y regímenes' },
  { title: 'Comités y convivencia', range: [4, 11], caption: 'COPASST, convivencia y acoso laboral' },
  { title: 'Accidentes y enfermedades laborales', range: [12, 16], caption: 'Cobertura, definiciones y prestaciones' },
  { title: 'Investigación y prevención', range: [17, 20], caption: 'Investigación y estándares mínimos' },
];

const glossaryIcons: Record<number, IconName> = {
  1: 'alert', 2: 'chart', 3: 'search', 4: 'chart', 5: 'report', 6: 'shield',
  7: 'course', 8: 'alert', 9: 'storm', 10: 'chair', 11: 'brain', 12: 'chair',
  13: 'code', 14: 'sun', 15: 'brain', 16: 'brain', 17: 'energy', 18: 'chair',
  19: 'building', 20: 'headset', 21: 'chart', 22: 'check', 23: 'shield',
  24: 'server', 25: 'search', 26: 'alert', 27: 'shield', 28: 'energy',
  29: 'chart', 30: 'recycle',
};

function GlossaryIllustration({ item, large = false }: { item: GlossaryItem; large?: boolean }) {
  const palette = ((item.id - 1) % 5) + 1;
  return <div className={`glossary-illustration palette-${palette} ${large ? 'illustration-large' : ''}`} aria-hidden="true">
    <span className="illustration-orbit orbit-a" />
    <span className="illustration-orbit orbit-b" />
    <span className="illustration-dot dot-a" />
    <span className="illustration-dot dot-b" />
    <div className="illustration-icon"><Icon name={glossaryIcons[item.id]} size={large ? 42 : 31} /></div>
    <span className="illustration-code">{String(item.id).padStart(2, '0')}</span>
  </div>;
}

function SectionTitle({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return <div className="section-heading">
    <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>
    <h2 className={light ? 'text-white' : ''}>{title}</h2>
    {description && <p className={light ? 'text-white/70' : ''}>{description}</p>}
  </div>;
}

function AnswerContent({ answer }: { answer: string }) {
  const lines = answer.split('\n');
  const tableStart = lines.indexOf('[TABLA]');
  const tableEnd = lines.indexOf('[/TABLA]');
  const renderLines = (items: string[]) => items.filter(Boolean).map((line, i) => {
    const isLabel = /^(Artículo \\d+|Aplicación a nuestra empresa|Representantes del|Régimen |Sistema General|Servicios Sociales|Maltrato laboral|Persecución laboral|Discriminación laboral|Entorpecimiento laboral|Inequidad laboral|Desprotección laboral)/.test(line);
    return <p key={`${line}-${i}`} className={isLabel ? 'answer-emphasis' : ''}>{line}</p>;
  });
  if (tableStart < 0) return <div className="answer-copy">{renderLines(lines)}</div>;
  const rows = lines.slice(tableStart + 1, tableEnd).map((r) => r.split(' | '));
  return <div className="answer-copy">
    {renderLines(lines.slice(0, tableStart))}
    <div className="table-wrap"><table><thead><tr>{rows[0].map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{rows.slice(1).map((r, i) => <tr key={i}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table></div>
    {renderLines(lines.slice(tableEnd + 1))}
  </div>;
}

function Accordion({ item, open, onToggle }: { item: LegalItem; open: boolean; onToggle: () => void }) {
  return <article className={`accordion ${open ? 'is-open' : ''}`}>
    <button className="accordion-trigger" onClick={onToggle} aria-expanded={open}>
      <span className="question-number">{String(item.id).padStart(2, '0')}</span>
      <span>{item.question}</span>
      <span className="accordion-plus" aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    <div className="accordion-panel" hidden={!open}><AnswerContent answer={item.answer} /></div>
  </article>;
}

function GlossaryModal({ item, onClose }: { item: GlossaryItem; onClose: () => void }) {
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', close);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', close); document.body.style.overflow = ''; };
  }, [onClose]);
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button className="modal-close" onClick={onClose} aria-label="Cerrar"><Icon name="close" /></button>
      <div className="modal-index">{String(item.id).padStart(2, '0')}</div>
      <GlossaryIllustration item={item} large />
      <span className="eyebrow">Glosario SST</span>
      <h3 id="modal-title">{item.term}</h3>
      <div className="definition-block">
        <span>Definición técnica</span><p>{item.definition}</p>
      </div>
      <div className="example-block">
        <Icon name="building" /><div><span>Ejemplo en SoftSolutions S.A.S.</span><p>{item.example}</p></div>
      </div>
    </div>
  </div>;
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeGlossary, setActiveGlossary] = useState<GlossaryItem | null>(null);
  const [query, setQuery] = useState('');
  const [alpha, setAlpha] = useState('Todos');
  const [openQuestions, setOpenQuestions] = useState<number[]>([1]);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredGlossary = useMemo(() => glossary.filter((item) => {
    const search = `${item.term} ${item.definition} ${item.example}`.toLocaleLowerCase('es');
    const matchesQuery = search.includes(query.toLocaleLowerCase('es').trim());
    const first = item.term[0].toLocaleUpperCase('es');
    const matchesAlpha = alpha === 'Todos' || (alpha === 'A–G' && first <= 'G') || (alpha === 'H–P' && first >= 'H' && first <= 'P') || (alpha === 'Q–Z' && first >= 'Q');
    return matchesQuery && matchesAlpha;
  }), [query, alpha]);

  const toggleQuestion = (id: number) => setOpenQuestions((current) => current.includes(id) ? current.filter((n) => n !== id) : [...current, id]);

  return <div className="app-shell">
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="SoftSolutions SST, inicio">
        <span className="brand-mark"><Icon name="shield" /></span>
        <span><strong>SoftSolutions</strong><small>SST · Aprender para prevenir</small></span>
      </a>
      <nav className={mobileOpen ? 'nav-open' : ''} aria-label="Navegación principal">
        {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMobileOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#glosario">Explorar contenidos <Icon name="arrow" size={17} /></a>
      <button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Abrir menú"><Icon name={mobileOpen ? 'close' : 'menu'} /></button>
    </header>

    <main>
      <section id="inicio" className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orb orb-one" aria-hidden="true" /><div className="hero-orb orb-two" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="pulse-dot" /> Plataforma educativa · Seguridad y Salud en el Trabajo</div>
            <h1>Entornos digitales,<br /><em>personas protegidas.</em></h1>
            <p>Una guía aplicada a SoftSolutions S.A.S. para reconocer peligros, comprender la legislación colombiana y convertir la prevención en una práctica cotidiana.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#peligros">Comenzar recorrido <Icon name="arrow" size={18} /></a>
              <a className="button button-ghost" href="#empresa">Conocer la empresa</a>
            </div>
          </div>
          <div className="hero-dashboard" aria-label="Resumen de contenidos">
            <div className="dashboard-top"><span>Ruta de aprendizaje</span><span className="live-tag">Contenido completo</span></div>
            <div className="progress-visual">
              <div className="progress-ring"><strong>57</strong><small>temas clave</small></div>
              <div><span className="muted-label">Contenido documental</span><h3>Aprende a tu ritmo</h3><p>Explora riesgos, conceptos y normas con ejemplos del entorno tecnológico.</p></div>
            </div>
            <div className="dashboard-stats">
              <div><strong>07</strong><span>peligros</span></div><div><strong>30</strong><span>conceptos</span></div><div><strong>20</strong><span>preguntas</span></div>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#empresa"><span>Desplázate para explorar</span><i /></a>
      </section>

      <section id="empresa" className="section company-section">
        <div className="section-inner">
          <SectionTitle eyebrow="01 · Contexto empresarial" title="Tecnología que impulsa negocios. Personas que la hacen posible." description="La prevención comienza por entender cómo trabaja la organización y dónde se desarrollan sus actividades." />
          <div className="company-overview">
            <div className="company-card company-feature">
              <div className="feature-icon"><Icon name="building" size={30} /></div>
              <span className="card-label">Empresa base</span>
              <h3>SoftSolutions S.A.S.</h3>
              <p>Empresa dedicada al desarrollo de software, creación de aplicaciones web y móviles, mantenimiento de plataformas digitales, soporte técnico y administración de infraestructura tecnológica.</p>
              <div className="employee-count"><strong>30</strong><span>empleados<br />aproximadamente</span></div>
            </div>
            <div className="role-card">
              <span className="eyebrow">El rol de TI</span>
              <h3>El núcleo que conecta toda la organización</h3>
              <p>El área de Tecnología de la Información (TI) cumple una función fundamental, ya que se encarga de desarrollar y mantener los sistemas informáticos, garantizar la seguridad de la información, administrar los servidores y brindar soporte tecnológico a las diferentes áreas de la empresa. Además, contribuye a mejorar los procesos internos mediante herramientas digitales.</p>
              <div className="role-lines"><span>Sistemas</span><span>Seguridad</span><span>Infraestructura</span><span>Soporte</span></div>
            </div>
          </div>
          <div className="areas-grid">
            {areas.map((area, i) => <article className="area-card" key={area.title}>
              <span className="area-number">{String(i + 1).padStart(2, '0')}</span><Icon name={area.icon} size={27} />
              <h3>{area.title}</h3><p>{area.description}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="peligros" className="section hazards-section">
        <div className="section-inner">
          <SectionTitle eyebrow="02 · Peligros y riesgos" title="Lo que no se identifica, no se puede prevenir." description="Aunque las actividades se realizan principalmente frente a computadores, esto no significa que estén libres de riesgos laborales." light />
          <div className="hazard-grid">
            {hazards.map((hazard, i) => <article className="hazard-card" key={hazard.title}>
              <div className="hazard-head"><span><Icon name={hazard.icon} /></span><small>0{i + 1}</small></div>
              <h3>{hazard.title}</h3>
              <div className="hazard-detail"><b>Exposición</b><p>{hazard.exposure}</p></div>
              <div className="hazard-consequence"><i /><div><b>Posibles consecuencias</b><p>{hazard.consequences}</p></div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="impacto" className="section impact-section">
        <div className="section-inner">
          <SectionTitle eyebrow="03 · Impacto ambiental" title="Innovar también significa cuidar el entorno." description="Las actividades de SoftSolutions S.A.S. generan impactos ambientales que deben ser controlados para promover una operación responsable." />
          <div className="impact-layout">
            <div className="impact-list">{impacts.map((impact, i) => <article className="impact-card" key={impact.title}>
              <div className="impact-icon"><Icon name={impact.icon} /></div>
              <div><span>Impacto {String(i + 1).padStart(2, '0')}</span><h3>{impact.title}</h3><p>{impact.text}</p></div>
            </article>)}</div>
            <aside className="sustainability-card">
              <span className="sustainability-mark"><Icon name="recycle" size={36} /></span>
              <span className="eyebrow eyebrow-light">Prevención y sostenibilidad</span>
              <h3>Pequeñas decisiones, impacto positivo.</h3>
              <p>Para disminuir estos impactos, la empresa puede implementar medidas como el ahorro de energía, el apagado de equipos que no estén en uso, el mantenimiento preventivo de los sistemas de climatización y la entrega de residuos electrónicos a gestores autorizados.</p>
              <ul><li>Ahorro de energía</li><li>Apagado de equipos sin uso</li><li>Mantenimiento preventivo</li><li>Gestión autorizada de RAEE</li></ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="section technology-section">
        <div className="section-inner">
          <SectionTitle eyebrow="04 · Tecnología preventiva" title="Software que también protege." description="El software puede automatizar procesos, identificar peligros, controlar riesgos y realizar seguimiento a las condiciones laborales." />
          <div className="technology-grid">{technologies.map((tech, i) => <article className="technology-card" key={tech.title}>
            <div className="tech-top"><span><Icon name={tech.icon} /></span><small>0{i + 1}</small></div><h3>{tech.title}</h3><p>{tech.text}</p>
          </article>)}</div>
        </div>
      </section>

      <section id="glosario" className="section glossary-section">
        <div className="section-inner">
          <SectionTitle eyebrow="05 · Glosario ilustrado y aplicado" title="30 conceptos para hablar el lenguaje de la prevención." description="Cada concepto reúne su definición técnica y una aplicación concreta en SoftSolutions S.A.S." />
          <div className="glossary-tools">
            <label className="search-box"><Icon name="search" size={20} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar concepto, definición o ejemplo..." /><span>{filteredGlossary.length} resultados</span></label>
            <div className="alpha-filters" aria-label="Filtrar por letra">{['Todos', 'A–G', 'H–P', 'Q–Z'].map((filter) => <button className={alpha === filter ? 'active' : ''} onClick={() => setAlpha(filter)} key={filter}>{filter}</button>)}</div>
          </div>
          <div className="glossary-grid">
            {filteredGlossary.map((item) => <button className="glossary-card" key={item.id} onClick={() => setActiveGlossary(item)}>
              <GlossaryIllustration item={item} />
              <div><span className="glossary-number">{String(item.id).padStart(2, '0')}</span><span className="open-icon"><Icon name="arrow" size={17} /></span></div>
              <h3>{item.term}</h3><p>{item.definition}</p><span className="read-more">Ver definición y ejemplo</span>
            </button>)}
          </div>
          {!filteredGlossary.length && <div className="empty-state"><Icon name="search" size={34} /><h3>Sin coincidencias</h3><p>Prueba con otra palabra o selecciona “Todos”.</p></div>}
        </div>
      </section>

      <section id="legislacion" className="section legislation-section">
        <div className="section-inner">
          <SectionTitle eyebrow="06 · Legislación básica de SST" title="La norma, explicada para poder aplicarla." description="20 preguntas y respuestas basadas en la legislación colombiana, relacionadas con el trabajo presencial, híbrido y remoto." light />
          <div className="legal-summary">{legalBlocks.map((block, i) => <a href={`#bloque-${i + 1}`} key={block.title}><span>0{i + 1}</span><div><strong>{block.title}</strong><small>{block.caption}</small></div><Icon name="arrow" size={18} /></a>)}</div>
          <div className="legal-content">
            {legalBlocks.map((block, index) => <div className="legal-block" id={`bloque-${index + 1}`} key={block.title}>
              <div className="legal-block-heading"><span>Bloque {String(index + 1).padStart(2, '0')}</span><h3>{block.title}</h3><p>{block.caption}</p></div>
              <div>{legalQuestions.filter((q) => q.id >= block.range[0] && q.id <= block.range[1]).map((q) => <Accordion key={q.id} item={q} open={openQuestions.includes(q.id)} onToggle={() => toggleQuestion(q.id)} />)}</div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="section standards-section">
        <div className="section-inner">
          <SectionTitle eyebrow="07 · Aplicación normativa" title="Resolución 0312 de 2019: estándares según el contexto." description="La norma establece los Estándares Mínimos del SG-SST de acuerdo con el número de trabajadores, la actividad económica y el nivel de riesgo." />
          <div className="scenario-note">
            <Icon name="book" size={28} /><div><strong>Dos datos conservados del documento base</strong><p>La caracterización inicial presenta a SoftSolutions S.A.S. con <b>30 empleados</b>. El ejercicio de aplicación normativa plantea después un supuesto específico con <b>8 trabajadores</b>. Ambos contenidos se presentan sin alterar.</p></div>
          </div>
          <div className="standards-grid">
            <article className="standard-card primary-standard"><span>Artículo 3</span><h3>Empresas con 10 o menos trabajadores y riesgo I, II o III</h3><p>Deben cumplir con siete estándares principales:</p><ol><li>Asignar una persona capacitada para diseñar el Sistema de Gestión de SST.</li><li>Garantizar la afiliación de los trabajadores al sistema de seguridad social.</li><li>Realizar capacitaciones sobre seguridad y salud en el trabajo.</li><li>Elaborar un plan anual de trabajo en SST.</li><li>Realizar evaluaciones médicas ocupacionales.</li><li>Identificar los peligros y evaluar los riesgos laborales.</li><li>Implementar medidas de prevención y control de los riesgos identificados.</li></ol></article>
            <article className="standard-card"><span>Artículo 4</span><h3>Responsables del diseño e implementación</h3><p>Puede hacerlo un técnico en SST con licencia vigente, mínimo un año de experiencia certificada y curso de 50 horas, o un tecnólogo, profesional o profesional con posgrado en SST que cumpla los requisitos correspondientes. Tener únicamente el curso de 50 horas no autoriza para diseñar el sistema.</p></article>
            <article className="standard-card application-card"><span>Aplicación empresarial del ejercicio</span><h3>Supuesto: 8 trabajadores · Riesgo I, II o III</h3><p>Para este ejercicio se plantea una empresa dedicada al desarrollo de software con 8 trabajadores, en modalidad presencial, híbrida y teletrabajo. Por lo tanto, le corresponde aplicar principalmente los artículos 3 y 4 porque cuenta con menos de 11 trabajadores.</p><p className="risk-alert">Si la empresa tiene una clasificación de riesgo IV o V, aunque tenga solamente ocho trabajadores, deberá cumplir los estándares del capítulo III, correspondientes al artículo 16, y los requisitos del artículo 17.</p></article>
          </div>
          <div className="application-measures">
            <h3>Medidas que debe implementar</h3>
            <div>{['Garantizar la afiliación de todos sus trabajadores a la seguridad social.', 'Capacitar al personal sobre prevención de riesgos laborales.', 'Identificar los riesgos ergonómicos por el uso prolongado del computador.', 'Realizar pausas activas y promover una postura adecuada.', 'Evaluar las condiciones de iluminación y organización del espacio de trabajo.', 'Prevenir los riesgos psicosociales relacionados con el estrés y las cargas laborales.', 'Establecer medidas de seguridad para los trabajadores que realizan teletrabajo.', 'Elaborar un plan anual de trabajo en SST.'].map((text) => <p key={text}><Icon name="check" size={17} />{text}</p>)}</div>
          </div>
        </div>
      </section>

      <section className="section sources-section">
        <div className="section-inner">
          <SectionTitle eyebrow="08 · Fuentes oficiales" title="Consulta las normas en su origen." description="Direcciones originales citadas en el documento base." />
          <div className="sources-grid">{sources.map(([title, url], i) => <a key={title} href={url} target="_blank" rel="noreferrer"><span>{String(i + 1).padStart(2, '0')}</span><div><strong>{title}</strong><small>{new URL(url).hostname}</small></div><Icon name="arrow" size={18} /></a>)}</div>
        </div>
      </section>

      <section id="conclusion" className="conclusion-section">
        <div className="conclusion-mark"><Icon name="shield" size={48} /></div>
        <span className="eyebrow eyebrow-light">Conclusión</span>
        <h2>Prevenir es diseñar un mejor lugar para trabajar.</h2>
        <p>La legislación colombiana en Seguridad y Salud en el Trabajo establece medidas para proteger a los trabajadores y garantizar ambientes laborales seguros. En el desarrollo de software es especialmente importante prevenir los riesgos ergonómicos, físicos y psicosociales, tanto en las oficinas como en el trabajo desde casa. La prevención y el cumplimiento de estas normas permiten cuidar la salud de los trabajadores y mejorar sus condiciones laborales.</p>
      </section>
    </main>

    <footer>
      <div className="footer-main">
        <div className="footer-brand"><span className="brand-mark"><Icon name="shield" /></span><div><strong>SoftSolutions S.A.S.</strong><p>Seguridad y Salud en el Trabajo aplicada al entorno tecnológico.</p></div></div>
        <div className="footer-links"><strong>Explorar</strong>{nav.slice(1).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        <blockquote>“La prevención es<br /><em>responsabilidad de todos</em>”.</blockquote>
      </div>
      <div className="footer-bottom"><span>Plataforma educativa SST</span><span>SoftSolutions S.A.S. · Colombia</span></div>
    </footer>
    {showTop && <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Volver arriba"><span>↑</span></button>}
    {activeGlossary && <GlossaryModal item={activeGlossary} onClose={() => setActiveGlossary(null)} />}
  </div>;
}
