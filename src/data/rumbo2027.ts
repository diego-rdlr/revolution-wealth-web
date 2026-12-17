import { u } from '../config/base';

/**
 * Rumbo 2027 · página de registro (/wealth/rumbo-2027).
 *
 * Todo el texto y los datos del evento viven aquí: cámbialo aquí y la página se actualiza sola.
 * Diseño: landing de Marisol Gudiño en Figma (RevolutionWealth_organico, frame 553:2
 * "Rumbo 2027 · Landing de registro (desktop 1440)").
 * Plan: revolution-aios → projects/evento-rumbo-2027/README.md.
 */
export const rumbo2027 = {
  meta: {
    title: 'Rumbo 2027 · Visión de mercado · Revolution Wealth',
    description: 'Invitación privada de Revolution Wealth. Confirma tu asistencia a Rumbo 2027, miércoles 20 de enero de 2027.',
    /** Vista previa del link en WhatsApp y correo (tarjeta con el branding de Rumbo 2027). */
    image: u('/img/rumbo-2027-og.jpg'),
  },

  etiqueta: 'Evento privado · Por invitación',
  title: ['Rumbo', '2027'] as [string, string],
  subtitulo: 'Visión de mercado · Desayuno privado',
  lede: 'Un encuentro presencial y reducido para platicar qué esperamos de los mercados este año y cómo nos preparamos para cuidar y hacer crecer tu patrimonio.',

  evento: {
    fecha: 'Miércoles 20 de enero, 2027',
    registro: 'Registro 8:00 a. m.',
    apertura: 'Apertura 8:30 a. m.',
    horarioCorto: 'Registro 8:00 · Apertura 8:30 a. m.',
    lugar: 'Hotel Live Aqua, Bosques',
    ciudad: 'Ciudad de México',
    direccion: 'P.º de los Tamarindos 98, Bosques de las Lomas, Cuajimalpa de Morelos',
    /** Para el archivo de calendario (hora del centro de México). */
    inicioISO: '2027-01-20T08:00:00-06:00',
    finISO: '2027-01-20T10:30:00-06:00',
  },

  intro: {
    titulo: ['Un momento para', 'mirar 2027', 'con rumbo claro.'],
    lead: 'Reunimos a nuestros clientes para compartir nuestra visión de mercado para el año que empieza.',
    texto:
      'El comité de inversión, Revolution Capital y los fundadores de Revolution Inc. te contarán qué esperamos de los mercados y cómo nos estamos preparando para cuidar y hacer crecer tu patrimonio.',
    detalles: [
      { label: 'Presenta', valor: 'Revolution Wealth' },
      { label: 'Formato', valor: 'Presencial, con desayuno' },
      { label: 'Acompañante', valor: 'Tu invitación incluye un acompañante', nota: 'Registra su nombre en el formulario' },
      { label: 'Estacionamiento', valor: 'Hotel Live Aqua o Centro Comercial Arcos Bosques' },
      { label: 'Vestimenta', valor: 'Sin código de vestimenta' },
    ] as { label: string; valor: string; nota?: string }[],
  },

  programa: {
    titulo: ['Programa', 'del 20 de enero'],
    texto: ['Registro y desayuno desde las 8:00 a. m.', 'Hotel Live Aqua, Bosques'],
    bloques: [
      { hora: '8:30', titulo: 'Apertura', ponentes: ['Vinicius Ramos', 'Javier Morodo'] },
      { hora: '8:40', titulo: 'Perspectivas de Mercado', ponentes: ['Gabriel Pinedo', 'Jesús Paz'] },
      { hora: '9:20', titulo: 'Estrategias de Inversión', ponentes: ['Jesús Paz', 'Andrés Olea'] },
      { hora: '10:00', titulo: 'Revolution Capital', ponentes: ['David Rodríguez', 'Javier Morodo'] },
      { hora: '10:15', titulo: 'Cierre', ponentes: ['Pablo Sánchez Serrano'] },
    ],
  },

  ponentes: {
    titulo: ['Quiénes', 'te acompañan'],
    texto: 'El equipo que dirige la estrategia de inversión de Revolution Wealth y Revolution Capital.',
    lista: [
      { nombre: 'Pablo Sánchez Serrano', cargo: 'Co Fundador de Revolution Inc.', foto: 'pablo-sanchez' },
      { nombre: 'Javier Morodo', cargo: 'Fundador de Revolution Inc.', foto: 'javier-morodo' },
      { nombre: 'Vinicius Ramos', cargo: 'CEO de Revolution Wealth', foto: 'vinicius-ramos' },
      { nombre: 'Gabriel Pinedo', cargo: 'Chief Investment Officer', foto: 'gabriel-pinedo' },
      { nombre: 'Jesús Paz', cargo: 'CFA, CAIA · Director de Estrategia de Inversión', foto: 'jesus-paz' },
      { nombre: 'David Rodríguez', cargo: 'CEO de Revolution Capital', foto: 'david-rodriguez' },
    ],
  },

  confirma: {
    titulo: ['Confirma', 'tu asistencia'],
    texto: 'Es un encuentro reducido con nuestros clientes. Confirma tu lugar y, si vienes con alguien, cuéntanos quién te acompaña.',
  },

  legal:
    'Revolution Wealth Management es un asesor en inversiones independiente que opera a través de la plataforma de GBM. Evento privado, informativo y educativo; no constituye asesoría de inversión personalizada.',
  pie: 'Rumbo 2027 · Visión de mercado',

  /**
   * Cómo se confirma.
   * - 'hubspot': el formulario de esta página escribe en HubSpot (grupo "Evento Rumbo 2027").
   * - 'luma': si al final se usa Luma, poner modo 'luma' y la liga del evento en lumaUrl.
   */
  confirmacion: {
    modo: 'hubspot' as 'hubspot' | 'luma',
    lumaUrl: '',
  },

  form: {
    titulo: 'Confirma tu asistencia',
    nota: '¿Cambió algo? Vuelve a enviarlo con el mismo correo: tomamos tu última respuesta.',
    asistencia: { label: '¿Asistirás?', si: 'Sí, ahí estaré', no: 'No podré asistir' },
    celular: {
      label: 'Celular / WhatsApp',
      placeholder: '10 dígitos',
      ayuda: 'Por aquí te mandamos la confirmación y el recordatorio.',
    },
    acompanante: { label: '¿Vienes con acompañante?', nombre: 'Nombre de tu acompañante', placeholder: 'Nombre y apellido' },
    privacidad: {
      texto: 'Acepto el aviso de privacidad y autorizo a Revolution Wealth Management a usar mis datos para organizar el evento.',
      href: 'https://revoluciondelariqueza.com/aviso-de-privacidad/',
    },
    boton: 'Enviar respuesta',
    error: 'No pudimos enviar tu respuesta. Intenta de nuevo en un momento; si sigue fallando, avísale a tu asesor.',
    luma: { texto: 'La confirmación se hace en la página del evento.', boton: 'Confirmar mi lugar' },
  },

  gracias: {
    si: {
      title: 'Gracias, te esperamos.',
      texto: 'Tu lugar quedó confirmado. Te llegará la confirmación por WhatsApp y un recordatorio antes del evento.',
    },
    no: {
      title: 'Gracias por avisarnos.',
      texto: 'Te vamos a extrañar. Tu asesor te compartirá el material del evento y te buscará para revisar tu plan 2027.',
    },
    calendario: 'Agregar a mi calendario',
  },
};
