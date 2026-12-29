import type { ImageMetadata } from 'astro';
import desafiando from '@/assets/img/desafiando-el-cancer.jpg';
import colfi from '@/assets/img/colfi-campana-1.jpg';
import votando from '@/assets/img/acho-2026-votando-de-espaldas.jpg';
import campus from '@/assets/img/gen-campus-plataforma.jpg';

export interface Case {
  slug: string;
  client: string;
  field: string;
  title: string;
  headline: { value: string; label: string };
  points: { value: string; label: string }[];
  story: string;
  services: string[];
  image?: { src: ImageMetadata; alt: string; note?: string };
}

export const cases: Case[] = [
  {
    slug: 'acho-congreso-2026',
    client: 'ACHO',
    field: 'VII Congreso, Asociación Colombiana de Hematología y Oncología · 2026',
    title: '259 investigaciones que alguien se detuvo a leer',
    headline: { value: '518', label: 'votos de 427 médicos para los trabajos que más los sorprendieron' },
    points: [
      { value: '259', label: 'investigaciones en nueve pantallas táctiles' },
      { value: '93 %', label: 'de los trabajos lo abrió por lo menos una persona' },
    ],
    story: 'Durante tres días, los pósters dejaron de estar colgados en un pasillo. Los médicos los buscaron por tema, los ampliaron con los dedos y votaron por sus favoritos, en la pantalla o en el celular.',
    services: ['Gen.Pósters'],
    image: { src: votando, alt: 'Dos asistentes, de espaldas, leen un póster en una pantalla táctil' },
  },
  {
    slug: 'ascofame',
    client: 'ASCOFAME',
    field: 'III Congreso Mundial de Educación Médica',
    title: 'Un congreso del que habló el país',
    headline: { value: '222.564', label: 'visualizaciones en Instagram mientras preparaba y vivía su congreso' },
    points: [
      { value: '+3.258 %', label: 'en cuentas alcanzadas' },
      { value: '11', label: 'apariciones en medios como La FM, Caracol Radio, Red+ TV y Pulzo' },
    ],
    story: 'Las facultades de medicina tenían mucho que decir sobre cómo se forman los médicos. Acompañamos a sus voceros en radio, televisión y prensa digital, y contamos el congreso en redes desde los meses anteriores.',
    services: ['Comunicación científica', 'Prensa'],
  },
  {
    slug: 'cnqf',
    client: 'CNQF',
    field: 'Congreso Nacional de Ciencias Farmacéuticas',
    title: 'Colegas que llegaron desde 70 ciudades',
    headline: { value: '534', label: 'profesionales de 70 ciudades asistieron al congreso' },
    points: [
      { value: '96,1 %', label: 'de los inscritos autorizó el uso de sus datos' },
      { value: '+167 %', label: 'de crecimiento en LinkedIn' },
    ],
    story: 'Cada invitación se escribió pensando en quién la iba a recibir: su especialidad, su ciudad y lo que le interesaba. Y a cada persona se le pidió su autorización, como lo pide la Ley 1581 de 2012.',
    services: ['Audiencia médica', 'Arquitectura de congresos'],
  },
  {
    slug: 'acn-neurologia',
    client: 'ACN',
    field: 'Asociación Colombiana de Neurología',
    title: 'Una especialidad que volvió a encontrarse',
    headline: { value: '75 %', label: 'de los residentes de neurología del país fueron convocados' },
    points: [
      { value: '+223 %', label: 'de asistencia a los simposios nacionales' },
      { value: '+889 %', label: 'de alcance en Facebook en las campañas para pacientes sobre espasticidad y migraña' },
    ],
    story: 'Convocamos a los médicos, preparamos campañas para pacientes con el aval de la asociación y le ayudamos a conversar con la industria. Se superó la meta comercial que el equipo se había puesto.',
    services: ['Arquitectura de congresos', 'Audiencia médica', 'Comunicación científica'],
  },
  {
    slug: 'colfi',
    client: 'COLFI',
    field: 'Colegio Colombiano de Fisioterapeutas',
    title: 'El día en que una profesión se sintió orgullosa',
    headline: { value: '44.916', label: 'reproducciones de la publicación por el Día Mundial de la Fisioterapia, en septiembre de 2026' },
    points: [
      { value: '105.033', label: 'visualizaciones en Instagram en septiembre de 2026; un año antes fueron 35.041' },
      { value: '2.649', label: 'interacciones en junio de 2026; en mayo habían sido 110' },
      { value: '46', label: 'visitas al portal desde asistentes de IA como ChatGPT y Gemini' },
    ],
    story: 'Un portal nuevo, historias con los rostros de la profesión y respuestas claras para quien busca un trámite. Los fisioterapeutas empezaron a verse, y a compartirlo.',
    services: ['Comunicación científica', 'Portal web'],
    image: { src: colfi, alt: 'Sistema de identidad visual digital de COLFI' },
  },
  {
    slug: 'acho-desafiando-el-cancer',
    client: 'ACHO',
    field: '8.º Simposio de Actualización en Cáncer de Pulmón · 2024',
    title: 'Desafiando el Cáncer',
    headline: { value: '1 pulmón', label: 'virtual en el escenario, resuelto en equipo desde los celulares de la sala' },
    points: [
      { value: 'ASCO', label: 'Lanzamiento del programa con Conquer Cancer, la fundación de ASCO' },
    ],
    story: 'Los asistentes se conectaron desde su celular y, con cada respuesta, el cáncer de pulmón de células pequeñas se fue deshaciendo en la pantalla mientras aparecían sus nombres.',
    services: ['Experiencias interactivas'],
    image: { src: desafiando, alt: 'Un pulmón virtual con celulares y código QR', note: 'Imagen de referencia · Pieza gráfica de la experiencia' },
  },
  {
    slug: 'ace-endocrinologia',
    client: 'ACE',
    field: 'Asociación Colombiana de Endocrinología, Diabetes y Metabolismo',
    title: 'Una noche con 1.543 colegas',
    headline: { value: '1.543', label: 'asistentes a una sola sesión, en vivo y en diferido: «Juntos, es posible alcanzar las metas»' },
    points: [
      { value: '602', label: 'profesionales de 22 países usaron EndoCampus' },
      { value: '132', label: 'certificados en el curso de la ACE' },
      { value: '28,7 %', label: 'de quienes habían dejado un curso y recibieron los mensajes de Gen.On volvió en seis días; sin mensajes volvió el 2,1 %' },
    ],
    story: 'Los simposios se transmiten en Gen.Live, las clases quedan en EndoCampus y, desde noviembre, Gen.On les escribe a quienes se estaban quedando atrás.',
    services: ['Gen.Live', 'Gen.Campus', 'Gen.Cert', 'Gen.On'],
    image: { src: campus, alt: 'EndoCampus, la escuela en línea de la ACE' },
  },
];
