import type { ImageMetadata } from 'astro';
import type { EscenaId } from '@/data/escenas';
import votando from '@/assets/img/acho-2026-votando-de-espaldas.jpg';
import totem from '@/assets/img/acho-2026-totem-de-espaldas.jpg';
import aquaepi from '@/assets/img/aquaepi-2026-totem.jpg';
import esmoversePantalla from '@/assets/img/esmoverse-pantalla.jpg';
import pepper from '@/assets/img/pepper-robot.jpg';
import desafiando from '@/assets/img/desafiando-el-cancer.jpg';
import pinkPulse from '@/assets/img/pink-pulse.jpg';
import corazon from '@/assets/img/corazon-particulas.jpg';
import adn from '@/assets/img/adn-molecula.jpg';
import campus from '@/assets/img/gen-campus-plataforma.jpg';
import colfi1 from '@/assets/img/colfi-campana-1.jpg';
import colfi3 from '@/assets/img/colfi-campana-3.jpg';
import colfi4 from '@/assets/img/colfi-campana-4.jpg';

export type FigureKind =
  | 'phyllotaxis' | 'spiral' | 'harmonograph' | 'lissajous' | 'orbit'
  | 'flower' | 'cell' | 'wave' | 'vesica' | 'rose';

export type Status =
  | 'Disponible' | 'Listo para un piloto' | 'Lista para demostrar'
  | 'En desarrollo' | 'Nuevo modelo' | 'Realizada' | 'Diseñada';

/** Toda imagen que muestra algo que aún no se ha hecho, o que se creó con IA, lleva esta marca. */
export const REFERENCIA = 'Imagen de referencia';

export interface Pic { src: ImageMetadata; alt: string; caption?: string }
export interface Stat { value: number; label: string; prefix?: string; suffix?: string; decimals?: number }
export interface Item { title: string; text: string; status?: Status; pic?: Pic }
export interface Faq { q: string; a: string }

export interface Product {
  slug: string;
  pillar: PillarSlug;
  name: string;
  /** La marca de Geniality que firma la página, cuando no es la del nombre. */
  firma?: string;
  kicker: string;
  /** H1 de la landing. */
  title: string;
  /** Meta description: 130–160 caracteres. */
  description: string;
  /** Lo que se lee en la tarjeta. */
  card: string;
  lead: string;
  status: Status;
  figure: FigureKind;
  /** La escena con la que abre, la misma que tiene el producto en geniality.com.co. */
  escena?: EscenaId;
  audiences: string[];
  features: Item[];
  stats?: Stat[];
  statsTitle?: string;
  statsSource?: string;
  gallery?: Pic[];
  compare?: { head: [string, string, string]; rows: [string, string, string][] };
  /** Lo que le interesa al laboratorio va aparte, en su propio bloque. */
  industry?: { title: string; text: string };
  faqs: Faq[];
  keywords: string[];
  /** Su página general, fuera de la salud. */
  more?: { label: string; href: string };
}

export type PillarSlug =
  | 'congresos-y-eventos' | 'gen-oma' | 'educacion-medica-continua'
  | 'practica-clinica' | 'comunicacion-y-audiencia-medica';

export interface Pillar {
  slug: PillarSlug;
  index: string;
  name: string;
  verb: string;
  title: string;
  description: string;
  lead: string;
  /** La frase que acompaña la primera imagen. */
  intro?: string;
  figure: FigureKind;
  escena?: EscenaId;
  hero?: Pic;
  keywords: string[];
}

const familia = 'https://geniality.com.co';

export const pillars: Pillar[] = [
  {
    slug: 'congresos-y-eventos',
    index: '01',
    name: 'Congresos y eventos',
    verb: 'Donde se comparte',
    title: 'El congreso donde una especialidad se encuentra',
    description:
      'Congresos médicos pensados con su comité: la idea, la convocatoria, los patrocinadores, los pósters digitales y los encuentros entre colegas.',
    lead:
      'Un congreso reúne en pocos días lo que una especialidad aprendió en un año. Trabajamos junto a su comité en la idea, la convocatoria y la búsqueda de patrocinadores, y lo acompañamos hasta la última sesión.',
    intro: 'En un congreso también se aprende conversando entre una sesión y otra. Por eso cuidamos los espacios donde los colegas se encuentran y comentan su trabajo.',
    figure: 'phyllotaxis',
    hero: { src: votando, alt: 'Dos asistentes, de espaldas, leen un póster en una pantalla táctil', caption: 'Pósters digitales · Congreso de ACHO, 2026' },
    keywords: ['congresos médicos', 'organización de congresos científicos', 'patrocinio de congresos', 'pósters digitales'],
  },
  {
    slug: 'gen-oma',
    index: '02',
    name: 'Gen.oma',
    verb: 'Donde se guarda',
    title: 'Décadas de conocimiento de su especialidad, al alcance de cada médico',
    description:
      'Gen.oma responde las preguntas de los médicos con las guías, los consensos y la investigación de su asociación, y muestra la fuente, el año y la página.',
    lead:
      'Sus especialistas han construido guías, consensos e investigación durante años. Gen.oma reúne ese conocimiento y la experiencia de sus maestros, y lo pone a disposición de quien su asociación decida, con su aval.',
    figure: 'cell',
    escena: 'gen-oma',
    keywords: ['IA para asociaciones médicas', 'inteligencia artificial en medicina', 'agente de IA guías clínicas', 'biblioteca médica digital'],
  },
  {
    slug: 'educacion-medica-continua',
    index: '03',
    name: 'Educación médica continua',
    verb: 'Donde se aprende',
    title: 'Aprender todo el año, en el tiempo que el médico tiene',
    description:
      'Educación médica continua con el aval de su asociación: simposios en vivo, cursos certificables en línea y certificados que se descargan al instante.',
    lead:
      'El médico estudia entre consultas y turnos. Con el conocimiento y el aval de su asociación, preparamos simposios en vivo, cursos que cada quien hace a su ritmo y certificados que se descargan sin trámites.',
    intro: 'Sabemos que un médico tiene poco tiempo para estudiar. Por eso cada curso se puede retomar en el punto donde quedó.',
    figure: 'harmonograph',
    hero: { src: campus, alt: 'EndoCampus, la escuela en línea de la asociación de endocrinología, en tres pantallas', caption: 'EndoCampus, la escuela en línea de la ACE' },
    keywords: ['educación médica continua', 'EMC Colombia', 'webinars médicos', 'cursos certificables médicos', 'Resolución 1644 de 2026'],
  },
  {
    slug: 'practica-clinica',
    index: '04',
    name: 'Práctica clínica',
    verb: 'Donde se aplica',
    title: 'El conocimiento de la especialidad, en el momento de la consulta',
    description:
      'Gen.CareFlow, consulta entre el médico general y el especialista, y Gen.On, compañía para el paciente entre una cita y otra. El médico siempre decide.',
    lead:
      'Herramientas para que el médico general cuente con el apoyo de un especialista y para que el paciente esté acompañado entre una cita y la siguiente. El criterio clínico siempre es del profesional.',
    figure: 'vesica',
    escena: 'gen-health',
    keywords: ['consulta entre profesionales', 'adherencia al tratamiento', 'programas de soporte a pacientes', 'clínicas e IPS'],
  },
  {
    slug: 'comunicacion-y-audiencia-medica',
    index: '05',
    name: 'Comunicación y audiencia médica',
    verb: 'En todo el camino',
    title: 'Información confiable de su institución, fácil de encontrar',
    description:
      'Comunicación en salud para asociaciones médicas: redes, web, prensa y campañas hechas por profesionales de la salud, y convocatoria con autorización.',
    lead:
      'Médicos, residentes y pacientes buscan respuestas en redes, en Google y en asistentes de IA. Preparamos con su institución contenidos claros y con aval, escritos por comunicadoras que son profesionales de la salud.',
    intro: 'Antes de publicar, leemos el estudio y consultamos al experto. Después lo explicamos con palabras que un paciente pueda entender.',
    figure: 'wave',
    hero: { src: colfi1, alt: 'Sistema de identidad visual digital del Colegio Colombiano de Fisioterapeutas', caption: 'Sistema visual digital · COLFI, 2026' },
    keywords: ['comunicación en salud', 'marketing para asociaciones médicas', 'prensa en salud', 'audiencia médica'],
  },
];

export const products: Product[] = [
  // ───────────── 01 · Congresos y eventos
  {
    slug: 'arquitectura-y-comercializacion',
    pillar: 'congresos-y-eventos',
    name: 'Arquitectura de congresos',
    firma: 'Gen.Lab',
    kicker: 'Congresos médicos',
    title: 'Un congreso pensado para quienes asisten',
    description:
      'Acompañamos la idea de su congreso médico, el recorrido, la convocatoria, los patrocinios y la prensa, junto a su comité y con patrocinio transparente.',
    card: 'La idea, el recorrido, la convocatoria y los aliados de su congreso, trabajados con su comité.',
    lead:
      'Gen.Lab trabaja con su comité en la idea del congreso, el recorrido, la convocatoria y el brochure comercial. Así cada médico encuentra una razón para asistir y cada patrocinador, una forma transparente de apoyar.',
    status: 'Disponible',
    figure: 'phyllotaxis',
    escena: 'gen-lab',
    audiences: ['Comités organizadores de congresos médicos', 'Asociaciones que quieren convocar a más colegas', 'Colegios profesionales y sociedades científicas'],
    features: [
      { title: 'La idea del congreso', text: 'Definimos con su comité qué hará valioso el congreso para los colegas. De ahí salen el concepto, el recorrido, la página y la app.' },
      { title: 'La convocatoria', text: 'Invitamos por correo, WhatsApp y redes, respondemos las dudas y acompañamos a cada inscrito hasta el día del congreso.' },
      { title: 'Los patrocinios', text: 'Pensamos con usted qué puede ofrecerle cada aliado al asistente, como una zona de descanso o una experiencia, y le ayudamos a presentar la propuesta.' },
      { title: 'La prensa', text: 'Buscamos espacios en radio, televisión y prensa para que sus voceros expliquen la importancia de los temas del congreso.' },
      { title: 'El informe final', text: 'El comité recibe un informe con la asistencia, los temas de mayor interés y lo que convendría mejorar para el próximo año.' },
    ],
    stats: [
      { value: 534, label: 'profesionales de 70 ciudades llegaron al congreso de químicos farmacéuticos · CNQF' },
      { value: 222564, label: 'visualizaciones en Instagram mientras se preparaba y vivía el congreso · ASCOFAME' },
      { value: 11, label: 'apariciones en medios nacionales, entre radio, televisión y prensa digital · ASCOFAME' },
    ],
    statsTitle: 'Congresos que ya <span class="serif-em accent">acompañamos</span>',
    statsSource: 'Informes de resultados de CNQF y ASCOFAME',
    industry: {
      title: 'Si usted quiere apoyar un congreso',
      text: 'Su apoyo se declara y cuenta con el aval de la asociación, que decide los temas y los ponentes. Al terminar, usted recibe un reporte general de participación, nunca datos personales.',
    },
    faqs: [
      { q: '¿Qué incluye la arquitectura de un congreso médico?', a: 'La idea del congreso, el recorrido del asistente, la página y la app, la convocatoria y las inscripciones, la propuesta para los patrocinadores, la prensa y el informe final. Puede contar con nosotros para todo el proceso o solo para una parte.' },
      { q: '¿Cómo se buscan patrocinios sin afectar la neutralidad científica?', a: 'El patrocinio siempre se declara. Los temas y los ponentes los decide la asociación, y la industria recibe reportes generales, nunca datos personales.' },
      { q: '¿Trabajan congresos presenciales, virtuales e híbridos?', a: 'Sí. En los tres casos el médico se inscribe, asiste y recibe su certificado en un mismo lugar.' },
    ],
    keywords: ['organización de congresos médicos', 'comercialización de congresos', 'patrocinio farmacéutico ético', 'inscripciones congreso médico'],
    more: { label: 'Gen.Lab', href: `${familia}/gen-lab/` },
  },
  {
    slug: 'gen-posters',
    pillar: 'congresos-y-eventos',
    name: 'Gen.Pósters',
    kicker: 'Pósters digitales',
    title: 'Los trabajos del congreso, al alcance de todos los asistentes',
    description:
      'Pósters digitales para congresos médicos: en la web, en el celular y en pantallas táctiles, con buscador, video del autor y votación en vivo.',
    card: 'Los pósters del congreso en la web, en el celular y en pantallas táctiles, con votación en vivo.',
    lead:
      'Gen.Pósters presenta la investigación del congreso en la web, en el celular y en pantallas táctiles. Los asistentes pueden buscar los trabajos, conversar con sus autores y votar en vivo.',
    status: 'Disponible',
    figure: 'flower',
    escena: 'gen-posters',
    audiences: ['Comités científicos que reciben y evalúan trabajos', 'Investigadores y residentes que presentan su investigación', 'Asistentes que quieren consultar los trabajos'],
    features: [
      { title: 'Cada trabajo, bien presentado', text: 'Recibimos los pósters y los videos de los autores, los revisamos con su comité y los dejamos listos para la sala.' },
      { title: 'Una búsqueda sencilla', text: 'Se busca por tema, autor, institución o palabra clave, en la pantalla o desde el celular, con ayuda de la inteligencia artificial.' },
      { title: 'Votación en vivo', text: 'Los asistentes votan por los trabajos y el comité ve los resultados al momento, lo que facilita la premiación.' },
      { title: 'Una lectura cómoda', text: 'En la pantalla táctil la imagen se amplía con dos dedos y el autor puede explicar su trabajo en video.' },
      { title: 'Disponibles después del congreso', text: 'La investigación se puede seguir consultando cuando termina el evento, y el comité sabe cuáles trabajos se leyeron más.' },
    ],
    stats: [
      { value: 259, label: 'investigaciones en el congreso de ACHO, en nueve pantallas' },
      { value: 518, label: 'votos de 427 médicos' },
      { value: 93, suffix: ' %', label: 'de los trabajos lo abrió por lo menos una persona' },
      { value: 1193, label: 'veces se vieron los 22 pósters de AquaEpi, en Medellín' },
    ],
    statsTitle: 'Resultados en <span class="serif-em accent">dos eventos de 2026</span>',
    statsSource: 'Informes del congreso de ACHO (13 al 15 de noviembre de 2026) y de AquaEpi IV (septiembre de 2026)',
    gallery: [
      { src: votando, alt: 'Dos asistentes, de espaldas, leen un póster en una pantalla táctil', caption: 'Consulta de pósters digitales · Congreso de ACHO, 2026' },
      { src: totem, alt: 'Una asistente, de espaldas, toca la pantalla de un tótem', caption: 'Congreso de ACHO, 2026' },
      { src: aquaepi, alt: 'Una asistente lee un póster digital en Medellín', caption: 'AquaEpi IV · Medellín, 2026' },
    ],
    faqs: [
      { q: '¿Qué es un póster digital en un congreso médico?', a: 'Es el póster científico de siempre, en una pantalla táctil, en la web y en el celular. Se puede buscar, ampliar, votar y conversar con su autor, y queda disponible cuando el congreso termina.' },
      { q: '¿Se integra con los certificados del congreso?', a: 'Sí. Los autores reciben su certificado con Gen.Cert, y los trabajos se pueden conservar en Gen.Campus después del evento.' },
    ],
    keywords: ['pósters digitales congreso', 'e-posters médicos', 'pantallas táctiles congreso', 'votación de pósters'],
    more: { label: 'Gen.Pósters', href: `${familia}/gen-posters/` },
  },
  {
    slug: 'gen-networking',
    pillar: 'congresos-y-eventos',
    name: 'Magnetic',
    kicker: 'Encuentros entre colegas',
    title: 'Una manera sencilla de conocer a colegas con intereses en común',
    description:
      'Networking para congresos médicos: Magnetic sugiere con quién hablar según la especialidad y los intereses, y ayuda a acordar el encuentro por WhatsApp.',
    card: 'Sugiere a cada médico con quién valdría la pena conversar y le ayuda a acordar el encuentro.',
    lead:
      'En un congreso coinciden personas que podrían investigar, enseñar o trabajar juntas, y muchas veces no se conocen. Magnetic les sugiere con quién hablar, según su especialidad y sus intereses, y les ayuda a acordar el encuentro por WhatsApp.',
    status: 'Disponible',
    figure: 'orbit',
    escena: 'magnetic',
    audiences: ['Asistentes que quieren conocer a otros colegas', 'Investigadores que buscan con quién colaborar', 'Comités que quieren fortalecer los vínculos de la especialidad'],
    features: [
      { title: 'Sugerencias según sus intereses', text: 'Cada asistente cuenta qué hace y qué le interesa. Magnetic le sugiere personas con las que podría conversar.' },
      { title: 'Citas acordadas con anticipación', text: 'La invitación y el recordatorio llegan por WhatsApp, y cada persona sabe con quién se va a reunir.' },
      { title: 'Los encuentros, en la pantalla', text: 'La pantalla principal puede mostrar una figura que crece con cada encuentro nuevo.' },
      { title: 'Un resumen para la asociación', text: 'La asociación recibe un informe general de los encuentros. Los datos personales no salen de ella.' },
    ],
    gallery: [
      { src: esmoversePantalla, alt: 'Dos personas frente a una pantalla con una molécula digital de conexiones', caption: `${REFERENCIA} · Diseño para un congreso de oncología, 2026` },
    ],
    faqs: [
      { q: '¿Qué datos ven los patrocinadores?', a: 'Solo reportes generales de participación. Los datos personales quedan con la asociación y con la autorización de cada médico.' },
      { q: '¿Magnetic es el mismo Gen.Networking?', a: 'Sí. Gen.Networking ahora se llama Magnetic. También lo usan cámaras y gremios para sus ruedas de negocios.' },
    ],
    keywords: ['networking congresos médicos', 'app de networking eventos', 'Gen.Networking', 'encuentros entre especialistas'],
    more: { label: 'Magnetic', href: 'https://magneticevents.co/' },
  },
  {
    slug: 'experiencias-interactivas',
    pillar: 'congresos-y-eventos',
    name: 'Experiencias interactivas',
    firma: 'KINEMO',
    kicker: 'Juegos, robots e instalaciones',
    title: 'Experiencias científicas que se viven y se recuerdan',
    description:
      'Experiencias interactivas para congresos médicos: juegos colaborativos desde el celular, robots anfitriones e instalaciones que acercan la ciencia.',
    card: 'Experiencias que ayudan a los asistentes a entender una idea participando en ella.',
    lead:
      'Una idea compleja se entiende mejor cuando se puede tocar, jugar o resolver en equipo. Con KINEMO diseñamos experiencias que acercan la ciencia a los asistentes de un congreso.',
    status: 'Disponible',
    figure: 'rose',
    escena: 'kinemo',
    audiences: ['Comités que buscan una participación más activa', 'Asociaciones que quieren explicar un tema complejo', 'Instituciones que lanzan un programa'],
    features: [
      { title: 'Desafiando el Cáncer', text: 'Un pulmón virtual en el escenario principal. Desde su celular, los asistentes respondieron juntos y, con cada respuesta, el tumor se fue deshaciendo. Fue en el 8.º Simposio de Cáncer de Pulmón de ACHO, con Conquer Cancer, la fundación de ASCO.', status: 'Realizada', pic: { src: desafiando, alt: 'Un pulmón virtual con dos celulares, de la experiencia Desafiando el Cáncer', caption: `${REFERENCIA} · Pieza gráfica de la experiencia, 2024` } },
      { title: 'Pepper, el anfitrión', text: 'Un robot que recibe a los asistentes, responde preguntas y posa para la foto, con un guion escrito para el congreso.', status: 'Diseñada', pic: { src: pepper, alt: 'El robot Pepper, con una pantalla en el pecho, inclina la cabeza para saludar', caption: REFERENCIA } },
      { title: 'ESMOverse', text: 'Cada vez que dos asistentes se conocen, una molécula crece en la pantalla principal. Al final del congreso, la figura reúne todos los encuentros.', status: 'Diseñada', pic: { src: adn, alt: 'Una hélice de ADN y moléculas en un entorno digital', caption: REFERENCIA } },
      { title: 'The Pink Pulse', text: 'El pulso del visitante se vuelve una onda de luz rosa, con su dedicatoria. Todos los latidos juntos forman un mural.', status: 'Diseñada', pic: { src: pinkPulse, alt: 'Dos personas frente a un corazón de luz rosa', caption: REFERENCIA } },
      { title: 'Lounge Connect Zone', text: 'Un espacio para descansar, tomar un café y seguir la conferencia con audífonos.', status: 'Diseñada' },
      { title: 'CorazónArt', text: 'El ritmo del corazón de cada persona se convierte en una obra de arte.', status: 'Diseñada', pic: { src: corazon, alt: 'Un corazón del que salen hojas al viento', caption: REFERENCIA } },
    ],
    industry: {
      title: 'Si usted quiere patrocinar una de estas experiencias',
      text: 'Su apoyo se declara y la asociación revisa los mensajes. Al terminar, usted recibe un reporte general de participación.',
    },
    faqs: [
      { q: '¿Las experiencias sirven para la educación médica continua?', a: 'Sí. Se diseñan alrededor de una idea que la asociación quiere que se recuerde, y las respuestas del grupo muestran qué quedó claro y qué conviene reforzar.' },
      { q: '¿Cuáles ya se han hecho?', a: 'Desafiando el Cáncer se vivió en el simposio de ACHO de 2024. Las que dicen «Diseñada» tienen su concepto listo y se construyen para cada congreso.' },
    ],
    keywords: ['experiencias interactivas congresos', 'activaciones médicas', 'robot Pepper eventos', 'juegos para congresos médicos'],
    more: { label: 'KINEMO', href: 'https://kinemo.co/' },
  },

  // ───────────── 02 · Gen.oma (pilar con landing propia)

  // ───────────── 03 · Educación médica continua
  {
    slug: 'gen-live',
    pillar: 'educacion-medica-continua',
    name: 'Gen.Live',
    kicker: 'Webinars médicos en vivo',
    title: 'Una clase en vivo para toda una especialidad',
    description:
      'Webinars y simposios médicos en vivo con la marca de su asociación: convocatoria, producción y transmisión. 61 eventos y 36.109 asistencias en 2026.',
    card: 'Simposios en vivo con la marca de su asociación y un equipo que se encarga de todo.',
    lead:
      'Un médico en Pasto y otro en Ciudad de México pueden escuchar al mismo experto y hacerle una pregunta. Nuestro equipo se encarga de la convocatoria, la producción y la transmisión, en un espacio con la marca de su asociación.',
    status: 'Disponible',
    figure: 'lissajous',
    escena: 'gen-live',
    audiences: ['Asociaciones con afiliados en distintas ciudades', 'Expertos que quieren enseñar sin tener que viajar', 'Médicos que se conectan después de la consulta'],
    features: [
      { title: 'La invitación', text: 'La escriben comunicadoras en salud y llega por correo y WhatsApp a quienes les interesa ese tema.' },
      { title: 'La preparación del conferencista', text: 'Preparamos la imagen, las piezas y el estudio virtual, para que el experto pueda concentrarse en su presentación.' },
      { title: 'Una sala con el nombre de su asociación', text: 'Un espacio sin anuncios de terceros, donde los médicos escuchan al experto y hacen sus preguntas por el chat.' },
      { title: 'Apoyo durante la transmisión', text: 'Un equipo está pendiente de la imagen, del sonido y de quienes tengan dificultades para conectarse.' },
      { title: 'La grabación', text: 'Quien no pudo asistir en vivo puede ver la sesión después.' },
      { title: 'El informe para su asociación', text: 'Muestra qué temas reunieron a más colegas, desde dónde se conectaron y cuándo conviene volver a invitarlos.' },
    ],
    compare: {
      head: ['', 'En una plataforma pública de video', 'En Gen.Live'],
      rows: [
        ['Dónde ocurre', 'Junto a anuncios y videos de otros', 'En un espacio con la marca de su asociación'],
        ['Capacidad', 'Depende de la plataforma', 'Preparado para 1.000 conexiones a la vez; el máximo de 2026 fue de 995'],
        ['Los datos', 'Quedan en la plataforma', 'Quedan con la asociación, con la autorización de cada médico'],
        ['Quién acompaña', 'Cada organizador se encarga', 'Un equipo, desde la invitación hasta el informe'],
      ],
    },
    stats: [
      { value: 61, label: 'eventos en vivo en 2026' },
      { value: 36109, label: 'asistencias en vivo' },
      { value: 12032, label: 'personas asistieron en vivo, y casi la mitad volvió para otro evento' },
      { value: 53453, label: 'inscripciones; una persona puede inscribirse a varios eventos' },
    ],
    statsTitle: 'La participación <span class="serif-em accent">en 2026</span>',
    statsSource: 'Balance 2026 de Gen.Live, 1 de enero al 18 de noviembre de 2026',
    industry: {
      title: 'Si usted apoya la educación médica',
      text: 'La asociación avala el evento y decide el contenido. Su apoyo se declara desde la invitación, y usted recibe un reporte general de participación, nunca datos personales de los médicos.',
    },
    faqs: [
      { q: '¿En qué se diferencia Gen.Live de un webinar en YouTube o Zoom?', a: 'El evento ocurre en un espacio con la marca de su asociación, los datos quedan con ella y hay un equipo que se encarga de la invitación, la producción y el informe.' },
      { q: '¿Cuántas personas pueden conectarse a la vez?', a: 'La configuración habitual está preparada para 1.000 conexiones simultáneas. Si espera más, preparamos una capacidad mayor para ese día.' },
      { q: '¿Quién es dueño de la base de datos de los médicos?', a: 'La asociación, siempre. Cada médico autoriza el uso de sus datos y la industria solo recibe reportes generales.' },
    ],
    keywords: ['webinars médicos', 'eventos científicos en vivo', 'transmisión de simposios médicos', 'simposios virtuales'],
    more: { label: 'Gen.Live', href: `${familia}/gen-live/` },
  },
  {
    slug: 'gen-campus',
    pillar: 'educacion-medica-continua',
    name: 'Gen.Campus',
    kicker: 'Cursos médicos en línea',
    title: 'La escuela de su especialidad, abierta todo el año',
    description:
      'Campus virtual con la marca de su asociación: cursos médicos certificables, casos clínicos, conferencias y un asistente que responde con las clases.',
    card: 'Conferencias, cursos y casos de su asociación, en un campus virtual con su marca.',
    lead:
      'Las conferencias, los cursos y los casos de su asociación en un solo lugar, con su marca. Cada médico avanza a su ritmo y la asociación ve cómo va el grupo.',
    status: 'Disponible',
    figure: 'spiral',
    escena: 'gen-campus',
    audiences: ['Asociaciones que quieren reunir sus cursos y conferencias', 'Médicos que estudian entre un turno y otro', 'Clínicas e IPS que forman a su equipo'],
    features: [
      { title: 'Estudiar a su ritmo', text: 'Cada médico avanza cuando tiene tiempo y, al volver, la clase continúa en el mismo punto.' },
      { title: 'Un asistente para resolver dudas', text: 'Responde a cualquier hora, a partir de lo que el profesor explicó en clase.' },
      { title: 'Práctica con casos clínicos', text: 'Además de ver las clases, el médico resuelve casos, simulacros y preguntas.' },
      { title: 'Información para el profesor', text: 'Quien enseña puede ver en qué parte del curso su grupo necesita más apoyo.' },
      { title: 'Nuevos ingresos para la asociación', text: 'Los cursos pueden ser un beneficio para los afiliados o abrirse a otros profesionales con inscripción.' },
      { title: 'Apoyo para terminar el curso', text: 'Cuando alguien deja de avanzar, Gen.On le escribe y le ayuda a retomarlo.' },
    ],
    stats: [
      { value: 23, label: 'cursos nuevos en 2026' },
      { value: 1480, label: 'inscripciones en esos cursos' },
      { value: 602, label: 'profesionales de 22 países usaron EndoCampus' },
      { value: 132, label: 'certificados en el curso de la ACE' },
    ],
    statsTitle: 'El año <span class="serif-em accent">en Gen.Campus</span>',
    statsSource: 'Informe de uso de Gen.Campus, 1 de enero al 1 de octubre de 2026, y portafolio Gen.Health 2027',
    gallery: [{ src: campus, alt: 'EndoCampus, la escuela en línea de la asociación de endocrinología, en tres pantallas', caption: 'EndoCampus, la escuela en línea de la ACE' }],
    faqs: [
      { q: '¿Gen.Campus sirve para cumplir la Resolución 1644 de 2026?', a: 'Ayuda a cumplir los requisitos de formación y de evidencia de asistencia (art. 6). Preparamos con su asociación cursos certificables de telemedicina, y cada asistente recibe su certificado.' },
      { q: '¿La plataforma lleva la marca de la asociación?', a: 'Sí. El campus tiene el nombre, la dirección web y los contenidos de su organización.' },
    ],
    keywords: ['plataforma de cursos médicos', 'cursos médicos certificables', 'campus virtual asociación médica', 'CME CPD Colombia'],
    more: { label: 'Gen.Campus', href: `${familia}/gen-campus/` },
  },
  {
    slug: 'gen-cert',
    pillar: 'educacion-medica-continua',
    name: 'Gen.Cert',
    kicker: 'Certificados digitales',
    title: 'Certificados disponibles al terminar el evento',
    description:
      'Certificados digitales para congresos, cursos y simposios médicos: cada profesional descarga el suyo y un código QR confirma que es auténtico.',
    card: 'Cada médico descarga su certificado cuando lo necesita, con un QR que confirma que es auténtico.',
    lead:
      'Cada médico descarga su certificado cuando lo necesita y la secretaría deja de enviarlos uno por uno. Un código QR confirma que es auténtico y el historial guarda todos los eventos.',
    status: 'Disponible',
    figure: 'flower',
    audiences: ['Asociaciones que hoy envían los certificados uno por uno', 'Médicos que necesitan consultar su historial', 'Comités que reconocen a sus ponentes y autores'],
    features: [
      { title: 'Para todos los participantes', text: 'Asistentes, ponentes, autores de pósters y miembros del comité reciben el suyo, con su nombre.' },
      { title: 'Consulta directa', text: 'El médico busca con su nombre, su correo o su documento y descarga los certificados de todos sus eventos.' },
      { title: 'Verificación con código QR', text: 'El código QR lleva a una página de la asociación que confirma que el certificado es real.' },
      { title: 'Integrado con las demás soluciones', text: 'Funciona con Gen.Live, Gen.Campus y Gen.Pósters, sin tener que pasar listas de una plataforma a otra.' },
    ],
    faqs: [
      { q: '¿Cómo se verifica que un certificado es auténtico?', a: 'Cada certificado tiene un código QR y un enlace único que llevan a la página de validación de la asociación.' },
    ],
    keywords: ['certificados digitales congresos', 'certificados con QR', 'certificados de educación médica continua'],
  },
  {
    slug: 'medinars-latam',
    pillar: 'educacion-medica-continua',
    name: 'Medinars LATAM',
    kicker: 'Simposios regionales',
    title: 'El conocimiento de su asociación, para colegas de toda Latinoamérica',
    description:
      'Simposios médicos regionales con el aval de su asociación y el apoyo declarado de la industria, abiertos a colegas de toda Latinoamérica.',
    card: 'Simposios con el aval de su asociación, abiertos a colegas de toda la región.',
    lead:
      'Simposios con el aval de su asociación y el apoyo declarado de la industria. La asociación define los temas y los ponentes; nosotros convocamos en la región y operamos cada sesión.',
    status: 'Nuevo modelo',
    figure: 'orbit',
    audiences: ['Asociaciones con expertos reconocidos en su especialidad', 'Especialistas de otros países de la región', 'Sociedades científicas que quieran sumarse'],
    features: [
      { title: 'El criterio de la asociación', text: 'La asociación escoge los temas, los ponentes y el contenido. Su aval y su trayectoria les dan confianza a los colegas de otros países.' },
      { title: 'Colegas de toda la región', text: 'Invitamos en varios países y tenemos en cuenta los horarios y las expresiones de cada lugar.' },
      { title: 'La transmisión', text: 'Se realiza en Gen.Live, con el mismo equipo que acompaña cada simposio.' },
      { title: 'Un ingreso para la asociación', text: 'El apoyo de la industria, siempre declarado, puede ayudar a financiar otros proyectos de la especialidad.' },
    ],
    industry: {
      title: 'Si su compañía trabaja en varios países',
      text: 'Un solo simposio puede acompañar a médicos de toda la región, con el aval de una asociación. Su apoyo se declara y usted recibe un reporte general de participación, nunca datos personales.',
    },
    faqs: [
      { q: '¿Quién es dueño del contenido de un Medinar?', a: 'La asociación. Ella avala y decide; la industria apoya de manera declarada y Gen.Health pone la tecnología y el equipo.' },
    ],
    keywords: ['simposios médicos Latinoamérica', 'webinars regionales médicos', 'patrocinio educación médica'],
  },

  // ───────────── 04 · Práctica clínica
  {
    slug: 'gen-careflow',
    pillar: 'practica-clinica',
    name: 'Gen.CareFlow',
    kicker: 'Consulta entre profesionales',
    title: 'El médico general puede consultar antes de decidir',
    description:
      'Consulta entre profesionales de la salud: el médico general comparte un caso con un especialista de la asociación y con sus guías antes de decidir.',
    card: 'El médico general comparte un caso con un especialista de la asociación y consulta sus guías.',
    lead:
      'Cuando un caso genera dudas, el médico general consulta a un especialista de la asociación y sus guías. Con ese apoyo puede orientar mejor al paciente y remitirlo cuando sea necesario.',
    status: 'En desarrollo',
    figure: 'vesica',
    audiences: ['Médicos generales que atienden lejos de un especialista', 'Especialistas que quieren apoyar a más colegas', 'Clínicas e IPS con listas de espera'],
    features: [
      { title: 'Consulta con un especialista', text: 'El médico general describe el caso y un especialista de la asociación le responde.' },
      { title: 'Las guías de la asociación', text: 'Gen.oma busca lo que la asociación ha publicado sobre ese tema y muestra de dónde sale cada respuesta.' },
      { title: 'Mejor orientación para el paciente', text: 'Algunos casos pueden resolverse cerca de casa. Cuando hace falta el especialista, el paciente llega mejor orientado.' },
      { title: 'El profesional decide', text: 'La inteligencia artificial ayuda a buscar. El criterio clínico es siempre del médico.' },
    ],
    faqs: [
      { q: '¿La inteligencia artificial toma decisiones clínicas?', a: 'No. Como pide la Resolución 1644 de 2026, la IA es solo un apoyo: consulta las guías de la asociación, y el profesional decide.' },
      { q: '¿Ya se puede usar?', a: 'Está en desarrollo. Si su asociación o su clínica quiere participar en su diseño, nos gustaría conversar.' },
    ],
    keywords: ['consulta entre médicos', 'apoyo al médico general', 'IA guías clínicas', 'listas de espera especialistas'],
  },
  {
    slug: 'gen-on-adherencia-pacientes',
    pillar: 'practica-clinica',
    name: 'Gen.On',
    kicker: 'Adherencia al tratamiento',
    title: 'Compañía para completar un tratamiento',
    description:
      'Adherencia al tratamiento: Gen.On acompaña al paciente entre una cita y otra con recordatorios, educación y seguimiento, en el canal que ya usa.',
    card: 'Acompaña al paciente entre una cita y otra, y al médico que está en un curso.',
    lead:
      'Seguir un tratamiento durante meses puede ser difícil, y el equipo de salud no siempre se entera cuando el paciente necesita apoyo. Gen.On pregunta cómo va la persona, le recuerda lo que acordó en la consulta y la anima a continuar. También acompaña a los médicos que están en un curso.',
    status: 'Listo para un piloto',
    figure: 'harmonograph',
    escena: 'gen-on',
    audiences: ['Pacientes con tratamientos de varios meses', 'Equipos de salud que hacen seguimiento', 'Médicos que están haciendo un curso'],
    features: [
      { title: 'Un seguimiento cercano', text: 'Gen.On pregunta cómo va la persona y continúa según lo que ella responde. Si avanza, la felicita. Si se detuvo, le pregunta qué se le ha dificultado.' },
      { title: 'En el canal que la persona ya usa', text: 'Puede ser WhatsApp, SMS o correo, o la plataforma de su institución por medio de un conector. El mensaje llega de parte de quien la persona conoce.' },
      { title: 'Educación en palabras sencillas', text: 'Contenidos con el aval de la asociación o de la clínica, que explican por qué es importante continuar.' },
      { title: 'Información para el equipo', text: 'El equipo de salud ve quién necesita apoyo y puede llamarlo antes de la siguiente cita.' },
      { title: 'También en cursos médicos', text: 'Gen.On le escribe al médico que dejó de avanzar y le ayuda a retomar el curso.' },
    ],
    stats: [
      { value: 28.7, decimals: 1, suffix: ' %', label: 'de quienes habían abandonado el curso y recibieron los mensajes volvió en seis días' },
      { value: 2.1, decimals: 1, suffix: ' %', label: 'volvió entre quienes no los recibieron' },
      { value: 15, label: 'personas terminaron el curso en esos seis días, frente a 10 en los 28 anteriores' },
    ],
    statsTitle: 'Resultados en un <span class="serif-em accent">curso médico</span>',
    statsSource: 'Informe del curso en línea de la Asociación Colombiana de Endocrinología, 18 al 23 de noviembre de 2026. Una parte de los inscritos, elegida al azar, quedó sin mensajes para poder comparar',
    faqs: [
      { q: '¿Gen.On reemplaza la consulta médica?', a: 'No. Gen.On acompaña con recordatorios, educación y seguimiento. La atención y las decisiones son del equipo que trata al paciente.' },
      { q: '¿Ya se usa con pacientes?', a: 'Hoy está en uso en un curso de la Asociación Colombiana de Endocrinología. Con pacientes está listo para un primer piloto: un grupo pequeño, tres meses y una comparación clara de cuántos siguieron.' },
      { q: '¿Qué pasa con los datos?', a: 'Cada persona autoriza su uso antes del primer mensaje, como lo pide la Ley 1581 de 2012.' },
    ],
    keywords: ['adherencia al tratamiento', 'programas de soporte a pacientes', 'acompañamiento de pacientes crónicos', 'seguimiento de cursos médicos'],
    more: { label: 'Gen.On', href: `${familia}/gen-on/` },
  },

  // ───────────── 05 · Comunicación y audiencia médica
  {
    slug: 'comunicacion-cientifica',
    pillar: 'comunicacion-y-audiencia-medica',
    name: 'Comunicación científica',
    kicker: 'Redes, web y prensa',
    title: 'Contenidos científicos claros para cada público',
    description:
      'Comunicación científica para asociaciones médicas: redes, página web, campañas para pacientes y prensa, escritas por profesionales de la salud.',
    card: 'El trabajo de su asociación, contado para que un residente o un paciente lo entienda.',
    lead:
      'Llevamos el trabajo de su asociación a contenidos que un médico, un residente o un paciente pueden entender y compartir.',
    status: 'Disponible',
    figure: 'wave',
    escena: 'comunicacion',
    audiences: ['Asociaciones que quieren dar a conocer su trabajo', 'Médicos y residentes de la especialidad', 'Pacientes que buscan información confiable'],
    features: [
      { title: 'Historias de la profesión', text: 'Los logros y el trabajo diario de sus afiliados, contados por comunicadoras que conocen el sector de la salud.' },
      { title: 'Una página web bien organizada', text: 'Organizamos la información para que un trámite, una guía o un curso aparezcan cuando alguien los busca en Google o le pregunta a un asistente de IA.' },
      { title: 'Campañas para pacientes', text: 'Explicaciones claras, con el aval de la asociación. El apoyo de la industria siempre se declara.' },
      { title: 'Presencia en medios', text: 'Acompañamos a sus voceros en radio, televisión y prensa, para que el trabajo de la asociación llegue a más personas.' },
    ],
    stats: [
      { value: 44916, label: 'reproducciones de la publicación por el Día Mundial de la Fisioterapia · COLFI' },
      { value: 105033, label: 'visualizaciones en Instagram en septiembre de 2026; un año antes fueron 35.041 · COLFI' },
      { value: 222564, label: 'visualizaciones en Instagram mientras preparaba y vivía su congreso · ASCOFAME' },
      { value: 2649, label: 'interacciones en junio de 2026; en mayo habían sido 110 · COLFI' },
    ],
    statsTitle: 'Resultados con <span class="serif-em accent">COLFI y ASCOFAME</span>',
    statsSource: 'Informes de comunicación digital de COLFI (2026) y ASCOFAME (febrero a abril de 2026)',
    gallery: [
      { src: colfi1, alt: 'Sistema de identidad visual digital del Colegio Colombiano de Fisioterapeutas', caption: 'Sistema visual digital · COLFI, 2026' },
      { src: colfi3, alt: 'Calendario de fechas de salud de COLFI', caption: 'Fechas de salud · COLFI' },
      { src: colfi4, alt: 'Convocatoria al II Concurso de Video Fisioterapia Colombia', caption: 'Concurso de video · COLFI' },
    ],
    faqs: [
      { q: '¿Por qué una asociación médica necesita aparecer en los asistentes de IA?', a: 'Porque muchos médicos y pacientes ya les preguntan primero a ellos. Una página bien organizada ayuda a que ChatGPT o Gemini citen a su institución. COLFI ya recibe visitas desde esos asistentes.' },
    ],
    keywords: ['comunicación científica', 'marketing digital asociaciones médicas', 'redes sociales salud', 'SEO salud'],
    more: { label: 'Comunicación en Geniality', href: `${familia}/comunicacion/` },
  },
  {
    slug: 'audiencia-medica',
    pillar: 'comunicacion-y-audiencia-medica',
    name: 'Audiencia médica',
    kicker: 'Convocatoria con autorización',
    title: 'Cada médico recibe la información que le interesa',
    description:
      'Convocatoria médica con autorización de cada profesional, como pide la Ley 1581. La base de datos es de su asociación y nunca se comparte.',
    card: 'Cada médico decide qué quiere recibir. La base de datos siempre es de la asociación.',
    lead:
      'Cada médico decide si quiere recibir información y sobre qué temas. Con esa autorización, su asociación lo invita a lo que corresponde con su especialidad. La base de datos siempre es de la asociación.',
    status: 'Disponible',
    figure: 'phyllotaxis',
    audiences: ['Asociaciones que convocan a sus afiliados', 'Comités que organizan un evento', 'Médicos que quieren elegir qué información reciben'],
    features: [
      { title: 'Autorización previa', text: 'Cada médico autoriza el uso de sus datos, como lo pide la Ley 1581 de 2012.' },
      { title: 'Una invitación clara', text: 'La redactan comunicadoras en salud y llega de parte de su asociación, por correo o por WhatsApp.' },
      { title: 'Según la especialidad', text: 'Cada médico recibe invitaciones relacionadas con su especialidad y con los temas que eligió.' },
      { title: 'Un informe para la junta', text: 'Distingue personas de visitas, para saber cuántos colegas respondieron a la convocatoria.' },
    ],
    stats: [
      { value: 96.1, decimals: 1, suffix: ' %', label: 'de los inscritos autorizó el uso de sus datos · CNQF' },
      { value: 75, suffix: ' %', label: 'de los residentes de neurología del país convocados · ACN' },
      { value: 12032, label: 'personas asistieron en vivo a eventos de Gen.Live en 2026' },
    ],
    statsTitle: 'Resultados de <span class="serif-em accent">las convocatorias</span>',
    statsSource: 'Informes de resultados de CNQF y ACN, y balance 2026 de Gen.Live al 18 de noviembre',
    faqs: [
      { q: '¿Gen.Health vende o comparte bases de datos médicas?', a: 'No. La base es de la asociación, cada médico autoriza su uso y la industria recibe reportes generales, nunca datos personales.' },
    ],
    keywords: ['base de datos médica autorizada', 'convocatoria médica', 'Ley 1581 de 2012 salud'],
  },
];

export const pillarBySlug = (slug: PillarSlug) => pillars.find((p) => p.slug === slug)!;
export const productsOf = (slug: PillarSlug) => products.filter((p) => p.pillar === slug);
export const productUrl = (p: Product) => `/${p.pillar}/${p.slug}/`;

/** Gen.oma tiene landing de pilar con su propio contenido. */
export const genoma = {
  modules: [
    { title: 'Consulta con fuente', text: 'El especialista pregunta y recibe la respuesta de su asociación, con la guía, el año y la página.', status: 'Lista para demostrar' as Status },
    { title: 'Biblioteca viva', text: 'Guías, consensos, revista, simposios y trabajos del congreso, con autor, fecha y aval.', status: 'Lista para demostrar' as Status },
    { title: 'Legado del experto', text: 'La experiencia de sus grandes maestros, preservada y citada con su nombre.', status: 'En desarrollo' as Status },
    { title: 'Qué se consulta', text: 'La junta ve qué temas buscan sus médicos y dónde hacen falta guías.', status: 'En desarrollo' as Status },
  ],
  access: [
    { title: 'Su comité académico', text: 'que lo revisa y lo valida primero.' },
    { title: 'Sus afiliados', text: 'como un beneficio que le da más valor a la membresía.' },
    { title: 'Residentes, médicos generales e instituciones', text: 'con acceso pago, cuando ustedes lo decidan.' },
  ],
  never: [
    'Inventar o responder con información general de internet.',
    'Reemplazar el criterio del médico.',
    'Compartir o mezclar su conocimiento con el de otras asociaciones.',
    'Exigir que ese conocimiento salga de la asociación: puede funcionar en su propio servidor.',
  ],
  steps: [
    { title: 'Revisar el material', text: 'Revisamos con su comité qué ha escrito la asociación y qué sigue vigente.' },
    { title: 'Probarlo con su comité', text: 'Su comité hace las preguntas, incluidas las más difíciles, y valida las respuestas.' },
    { title: 'Abrirlo a los afiliados', text: 'Primero lo usan sus afiliados y, cuando ustedes lo decidan, otros profesionales.' },
  ],
  faqs: [
    { q: '¿Se puede equivocar?', a: 'Sí, como cualquier herramienta. Por eso muestra la fuente, y por eso su comité lo prueba antes de abrirlo a los demás.' },
    { q: '¿Gen.oma reemplaza el criterio del médico?', a: 'No. Pone el conocimiento de la asociación al alcance del médico; la decisión clínica siempre es del profesional.' },
    { q: '¿Qué es RAG y por qué importa en medicina?', a: 'RAG (generación aumentada por recuperación) significa que la IA consulta las fuentes de la asociación en cada respuesta y las cita, en vez de responder de memoria. Así cada respuesta lleva la guía, el año y la página.' },
    { q: '¿Dónde se aloja el conocimiento de la asociación?', a: 'Puede funcionar en el propio servidor de la asociación. No se comparte ni se mezcla con el de otras.' },
    { q: '¿Hay referentes internacionales?', a: 'En Estados Unidos, el New England Journal of Medicine y JAMA ya licencian su contenido a herramientas de IA para médicos (Fierce Healthcare, 2025). Gen.oma lleva esa posibilidad a las sociedades científicas de la región, en español y con la sociedad como dueña.' },
  ],
};

export const telemedicina = {
  title: 'Cursos de telemedicina, creados con su asociación',
  lead: 'Las clínicas e IPS que atienden a distancia tienen que formar a su equipo. El conocimiento y el aval son de su asociación. Nosotros nos encargamos de los cursos en Gen.Campus, los certificados en Gen.Cert y el seguimiento con Gen.On.',
  points: [
    { title: 'Formación continua', text: 'del talento humano en el uso de las tecnologías (art. 6).' },
    { title: 'Evidencia de asistencia', text: 'que la institución debe conservar y actualizar (art. 6).' },
    { title: 'Hasta el 31 de julio de 2027', text: 'Son 12 meses de transición para los prestadores que ya tenían habilitada la telemedicina.' },
  ],
  source: 'Resolución 1644 del 31 de julio de 2026, Ministerio de Salud y Protección Social',
};

export const gallery = { desafiando, pepper, pinkPulse, esmoversePantalla, votando, totem, campus };
