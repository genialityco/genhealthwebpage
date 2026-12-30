export const site = {
  name: 'Gen.Health',
  legalName: 'Geniality',
  tagline: 'El conocimiento médico de su asociación, vivo y al alcance de cada profesional.',
  /** La casa de la que hace parte. */
  parent: { name: 'Geniality', href: 'https://geniality.com.co/' },
  description:
    'Gen.Health es la solución de Geniality para la salud. Acompañamos a asociaciones médicas, colegios profesionales, clínicas e IPS para que el conocimiento de cada especialidad llegue a más médicos y, a través de ellos, a más pacientes.',
  locale: 'es_CO',
  lang: 'es-CO',
  country: 'Colombia',
  city: 'Bogotá',
  contact: {
    person: 'Lina Paola Bonilla Mahecha',
    role: 'Directora de Estrategia del Conocimiento',
    email: 'linapaola.bonilla@geniality.com.co',
    phone: '+57 310 276 7898',
    phoneHref: 'tel:+573102767898',
    whatsapp: 'https://wa.me/573102767898?text=Hola%2C%20quiero%20conocer%20Gen.Health',
  },
};

export const nav = [
  { label: 'Congresos', href: '/congresos-y-eventos/' },
  { label: 'Gen.oma', href: '/gen-oma/' },
  { label: 'Educación médica', href: '/educacion-medica-continua/' },
  { label: 'Práctica clínica', href: '/practica-clinica/' },
  { label: 'Comunicación', href: '/comunicacion-y-audiencia-medica/' },
  { label: 'Casos', href: '/casos/' },
  { label: 'Nosotros', href: '/nosotros/' },
];

/** Balance 2026 de las plataformas. Los cuatro sitios de Geniality usan estas mismas cifras. */
export const results2026 = {
  source: 'Balance 2026 de Geniality. Gen.Live, 1 de enero al 18 de noviembre; Gen.Campus, 1 de enero al 1 de octubre',
  stats: [
    { value: 61, label: 'eventos científicos en vivo' },
    { value: 36109, label: 'asistencias en vivo' },
    { value: 12032, label: 'personas asistieron en vivo; casi la mitad volvió para otro evento' },
    { value: 259, label: 'investigaciones en pósters digitales en el congreso de ACHO' },
    { value: 23, label: 'cursos nuevos en Gen.Campus' },
    { value: 1480, label: 'inscripciones en esos cursos' },
  ],
};

export const associations = [
  'ACE · Endocrinología',
  'ACHO · Hematología y Oncología',
  'ACN · Neurología',
  'COLFI · Fisioterapia',
  'ASCOFAME',
  'ASCOFI',
  'SOCOMEG',
  'Colegio Nacional de Químicos Farmacéuticos',
  'Universidad de Antioquia',
];

/** Laboratorios que han participado en proyectos y espacios educativos. Su participación no es un aval a Gen.Health. */
export const industry = [
  'AstraZeneca', 'Pfizer', 'Lilly', 'Sanofi', 'Novartis', 'Bayer',
  'Boehringer Ingelheim', 'Ipsen', 'Procaps', 'Amarey', 'Casa Científica', 'HumanX',
];

export const principles = [
  { title: 'Ustedes deciden', text: 'La asociación decide los temas, los ponentes y el contenido. Nosotros aportamos la tecnología y el equipo.' },
  { title: 'Patrocinio transparente', text: 'La industria apoya de forma declarada y recibe reportes generales, nunca datos personales.' },
  { title: 'Datos con autorización', text: 'Cada médico autoriza el uso de sus datos, como lo pide la Ley 1581 de 2012.' },
  { title: 'La IA como apoyo', text: 'Como pide la Resolución 1644 de 2026, la IA nunca sustituye el criterio clínico.' },
  { title: 'Su conocimiento es suyo', text: 'No se comparte ni se mezcla con el de otras asociaciones.' },
];

export const team = [
  'Comunicadoras que también son profesionales de la salud',
  'Creativos y productores de eventos y contenidos',
  'Analistas que estudian los resultados de cada proyecto',
  'Ingenieros que construyen la tecnología',
];

export const startHere = [
  { need: 'Ofrecer educación a sus afiliados durante todo el año', answer: 'Gen.Live, Gen.Campus y Gen.Cert', href: '/educacion-medica-continua/' },
  { need: 'Ayudar a que más médicos terminen los cursos que ya ofrece', answer: 'Gen.On', href: '/practica-clinica/gen-on-adherencia-pacientes/' },
  { need: 'Facilitar la consulta del conocimiento de su asociación, con su aval', answer: 'Gen.oma', href: '/gen-oma/' },
  { need: 'Reunir a sus médicos en vivo, con un patrocinio transparente', answer: 'Gen.Live y Medinars LATAM', href: '/educacion-medica-continua/gen-live/' },
  { need: 'Convocar asistentes y patrocinadores para su congreso', answer: 'Arquitectura de congresos y Gen.Pósters', href: '/congresos-y-eventos/arquitectura-y-comercializacion/' },
  { need: 'Facilitar que médicos y pacientes encuentren a su institución', answer: 'Comunicación científica', href: '/comunicacion-y-audiencia-medica/comunicacion-cientifica/' },
  { need: 'Apoyar la educación médica de manera transparente, con el aval de una asociación', answer: 'Medinars LATAM', href: '/educacion-medica-continua/medinars-latam/' },
  { need: 'Apoyar al médico general y formar a su equipo en telemedicina', answer: 'Gen.CareFlow y Gen.Campus', href: '/practica-clinica/gen-careflow/' },
];
