import { u } from '../config/base';
import type { Title } from './wealth';

/**
 * Rumbo 2027 · página de confirmación (/wealth/rumbo-2027).
 *
 * Todo el texto y los datos del evento viven aquí. Lo que dice POR CONFIRMAR todavía
 * no está decidido: cámbialo aquí y la página se actualiza sola.
 * Diseño: página de evento tipo Luma (una sola pantalla en compu), con el branding de la
 * invitación de Marisol Gudiño (Rumbo 2027 · Visión de mercado), sin la invitación en sí.
 * Plan: revolution-aios → projects/evento-rumbo-2027/README.md.
 */
export const rumbo2027 = {
  meta: {
    title: 'Rumbo 2027 · Visión de mercado · Revolution Wealth',
    description: 'Invitación privada de Revolution Wealth. Confirma tu asistencia a Rumbo 2027, miércoles 20 de enero de 2027.',
    /** Vista previa del link en WhatsApp y correo (tarjeta con el branding de Rumbo 2027). */
    image: u('/img/rumbo-2027-og.jpg'),
  },

  kicker: 'Invitación · Evento privado',
  /** Píldora arriba del título. */
  etiqueta: 'Evento privado · Por invitación',
  presenta: 'Revolution Wealth',
  title: ['Rumbo', '2027'] as Title,
  subtitulo: 'Visión de mercado',
  lede: 'Un encuentro presencial y reducido con nuestros clientes para platicar qué esperamos de los mercados este año y cómo nos estamos preparando para cuidar y hacer crecer tu patrimonio.',

  /**
   * Datos del evento. Ojo: la invitación de Marisol dice "Hotel Live Aqua, Bosques · Registro 8:15 ·
   * Programa 9:00", y el PDF de Hugo (16-dic) dice "8:00 a 10:30, lugar por confirmar".
   * Aquí va lo de la invitación; corregir cuando Vini lo confirme.
   */
  evento: {
    fecha: 'Miércoles 20 de enero, 2027',
    lugar: 'Hotel Live Aqua, Bosques',
    horario: 'Registro 8:15 a. m. · Programa 9:00 a. m.',
    /** Mosaico de calendario junto a la fecha. */
    mes: 'Ene',
    dia: '20',
    /** Segunda línea junto al lugar. */
    lugarDetalle: 'Te enviamos la dirección y la llegada unos días antes',
    /** Para el archivo de calendario y datos internos (hora del centro de México). */
    inicioISO: '2027-01-20T08:15:00-06:00',
    /** El PDF de Hugo dice que termina a las 10:30. */
    finISO: '2027-01-20T10:30:00-06:00',
  },

  /** Detalles de la columna izquierda. Lo que no está definido dice "Por confirmar". */
  detalles: [
    { label: 'Formato', valor: 'Presencial, con desayuno' },
    { label: 'Acompañante', valor: 'Puedes venir con una persona' },
    { label: 'Estacionamiento', valor: 'Por confirmar' },
    { label: 'Vestimenta', valor: 'Por confirmar' },
  ],
  legal: 'Revolution Wealth Management es un asesor en inversiones independiente que opera a través de la plataforma de GBM.',

  /**
   * Cómo se confirma.
   * - 'hubspot': el formulario de esta página escribe en HubSpot (grupo "Evento Rumbo 2027").
   * - 'luma': si al final se usa Luma, poner modo 'luma' y la liga del evento en lumaUrl;
   *   la página cambia el formulario por un botón hacia Luma.
   */
  confirmacion: {
    modo: 'hubspot' as 'hubspot' | 'luma',
    lumaUrl: '',
  },

  form: {
    titulo: 'Confirma tu asistencia',
    nota: '¿Cambió algo? Vuelve a enviarlo con el mismo correo: tomamos tu última respuesta.',
    asistencia: {
      label: '¿Asistirás?',
      si: 'Sí, ahí estaré',
      no: 'No podré asistir',
    },
    acompanante: {
      label: '¿Vienes con acompañante?',
      nombre: 'Nombre de tu acompañante',
    },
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
      texto: 'Tu lugar quedó confirmado. Unos días antes te enviaremos la dirección y los detalles de llegada.',
    },
    no: {
      title: 'Gracias por avisarnos.',
      texto: 'Te vamos a extrañar. Tu asesor te compartirá el material del evento y te buscará para revisar tu plan 2027.',
    },
    calendario: 'Agregar a mi calendario',
  },
};
