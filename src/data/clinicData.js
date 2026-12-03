export const CLINIC_INFO = {
  name: 'Baires Luján',
  tagline: 'Odontología Integral',
  instagramHandle: '@odontointegral_bl',
  instagramUrl: 'https://www.instagram.com/odontointegral_bl/',
  address: 'Dean Funes 908',
  city: 'Luján, Buenos Aires',
  postalCode: '6700',
  fullAddress: 'Dean Funes 908, Luján, Buenos Aires 6700',
  phoneDisplay: '2323-369801',
  phoneHref: 'tel:+542323369801',
  whatsappNumber: '5492323369801',
  waShortLink: 'https://wa.link/cnqs9o',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Dean+Funes+908,+Lujan,+Buenos+Aires',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Dean+Funes+908,+Lujan,+Buenos+Aires,+Argentina&output=embed',
};

export function buildWhatsAppUrl({ treatment = '', professional = '', audience = '' } = {}) {
  const parts = ['Hola Yasmín, quisiera consultar por un turno en Baires Luján'];
  if (audience) parts.push(`para ${audience.toLowerCase()}`);
  if (treatment) parts.push(`por *${treatment}*`);
  if (professional) parts.push(`con *${professional}*`);
  const message = `${parts.join(' ')}.`;
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ADULTS_TREATMENTS = [
  {
    name: 'Implantes dentales',
    detail: 'Reposición fija y biocompatible para recuperar estética y función masticatoria.',
  },
  {
    name: 'Ortodoncia y Ortopedia Maxilar',
    detail: 'Brackets y alineadores invisibles planificados por la Od. Florencia Guida (MP 44637).',
  },
  {
    name: 'Tratamiento de conducto (Endodoncia mecanizada)',
    detail: 'Instrumentación moderna de precisión a cargo de la Od. Florencia Pinilla Acuña (MP 51299).',
  },
  {
    name: 'Prótesis dentales',
    detail: 'Rehabilitación protésica fija y removible adaptada a cada paciente.',
  },
  {
    name: 'Blanqueamiento dental',
    detail: 'Aclaramiento clínico controlado con resultados naturales respetando el esmalte.',
  },
  {
    name: 'Limpieza dental, arreglos y extracciones',
    detail: 'Control anual preventivo, restauraciones estéticas y cirugía dentoalveolar.',
  },
];

export const PEDIATRIC_TREATMENTS = [
  {
    name: 'Odontología general orientada a niños',
    detail: 'Atención cálida, paciente y sin apuros a cargo de la Od. María Sol Cino (MP 51680).',
  },
  {
    name: 'Control anual y prevención infantil',
    detail: 'Seguimiento del recambio dentario y hábitos saludables desde las primeras consultas.',
  },
  {
    name: 'Limpieza y arreglos en piezas temporarias y permanentes',
    detail: 'Cuidado conservador adaptado a cada etapa del crecimiento.',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'maria-sol-cino',
    name: 'Od. María Sol Cino',
    license: 'MP 51680',
    badge: 'Odontopediatría',
    specialty: 'Odontología General Niños',
    image: '/images/equipo-maria-sol-cino.jpg',
    bio: 'Odontóloga (UK). Brinda atención cálida y eficiente orientada a los más pequeños.',
    presetTreatment: 'Odontología general orientada a niños',
  },
  {
    id: 'florencia-guida',
    name: 'Od. Florencia Guida',
    license: 'MP 44637',
    badge: 'Ortodoncia',
    specialty: 'Ortodoncia y Ortopedia Maxilar',
    image: '/images/equipo-florencia-guida.jpg',
    bio: 'Odontóloga general adultos (UBA) y Especialista en Ortodoncia y Ortopedia Maxilar (UBA). Brackets y alineadores invisibles.',
    presetTreatment: 'Ortodoncia y Ortopedia Maxilar',
  },
  {
    id: 'lucio-aguirrezabalaga',
    name: 'Od. Lucio Aguirrezabalaga',
    license: 'MP 44638',
    badge: 'Adultos e Implantes',
    specialty: 'Odontología General Adultos e Implantes',
    image: '/images/equipo-lucio-aguirrezabalaga.jpg',
    bio: 'Atención integral de adultos, rehabilitación oral, prótesis e implantes dentales.',
    presetTreatment: 'Implantes dentales',
  },
  {
    id: 'florencia-pinilla',
    name: 'Od. Florencia Pinilla Acuña',
    license: 'MP 51299',
    badge: 'Endodoncia',
    specialty: 'Endodoncia Mecanizada y Adultos',
    image: '/images/equipo-florencia-pinilla.jpg',
    bio: 'Odontóloga general adultos (UNLP), Especialista en Endodoncia (UMAI). Ex-residente CIC Sanguinetti (Moreno) y rotaciones en Hosp. Odontológico Dr. José Dueñas (CABA).',
    presetTreatment: 'Tratamiento de conducto (Endodoncia mecanizada)',
  },
  {
    id: 'yasmin',
    name: 'Yasmín',
    license: 'Recepción',
    badge: 'Atención y Turnos',
    specialty: 'Coordinación de Consultorios',
    image: '/images/equipo-yasmin.jpg',
    bio: 'Te recibe en Dean Funes 908 y te brinda toda la información necesaria por WhatsApp o teléfono al 2323-369801.',
    presetTreatment: '',
  },
];

export const CONSULTATION_GUIDES = [
  {
    step: '01',
    title: 'Control anual y limpieza',
    audience: 'Adultos y Niños',
    description:
      'Ideal si hace más de 6 a 12 meses que no realizás un chequeo. Revisamos el estado general, encías y realizamos profilaxis preventiva.',
    ctaLabel: 'Agendar control anual',
    treatmentQuery: 'Control anual y limpieza dental',
  },
  {
    step: '02',
    title: 'Molestias o urgencia de conducto',
    audience: 'Adultos',
    description:
      'Si sentís sensibilidad intensa al frío/calor o dolor al masticar, coordinamos evaluación prioritaria para endodoncia mecanizada.',
    ctaLabel: 'Consultar por dolor o conducto',
    treatmentQuery: 'Evaluación por dolor / Endodoncia',
  },
  {
    step: '03',
    title: 'Evaluación de ortodoncia o estética',
    audience: 'Jóvenes y Adultos',
    description:
      'Analizamos tu mordida y objetivos estéticos para definir entre brackets, alineadores invisibles, blanqueamiento o implantes.',
    ctaLabel: 'Pedir evaluación estética',
    treatmentQuery: 'Evaluación de ortodoncia / estética',
  },
];