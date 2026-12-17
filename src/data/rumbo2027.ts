import { u } from '../config/base';
import type { Title } from './wealth';

/**
 * Rumbo 2027 · página de confirmación (/wealth/rumbo-2027).
 *
 * Todo el texto y los datos del evento viven aquí. Lo que dice POR CONFIRMAR todavía
 * no está decidido: cámbialo aquí y la página se actualiza sola.
 * Diseño: la invitación de Marisol Gudiño (velero + brújula, 9-dic-2026).
 * Plan: revolution-aios → projects/evento-rumbo-2027/README.md.
 */
export const rumbo2027 = {
  meta: {
    title: 'Rumbo 2027 · Visión de mercado · Revolution Wealth',
    description: 'Invitación privada de Revolution Wealth. Confirma tu asistencia a Rumbo 2027, miércoles 20 de enero de 2027.',
    /** Vista previa del link en WhatsApp y correo (la invitación de Marisol). */
    image: u('/img/rumbo-2027-invitacion.jpg'),
  },

  kicker: 'Invitación · Evento privado',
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
    /** Para el archivo de calendario y datos internos (hora del centro de México). */
    inicioISO: '2027-01-20T08:15:00-06:00',
    /** El PDF de Hugo dice que termina a las 10:30. */
    finISO: '2027-01-20T10:30:00-06:00',
  },

  /** Logística: lo que todavía no está definido se muestra como "Por confirmar". */
  logistica: [
    { label: 'Fecha', valor: 'Miércoles 20 de enero de 2027' },
    { label: 'Horario', valor: 'Registro 8:15 a. m. · Programa 9:00 a. m.' },
    { label: 'Lugar', valor: 'Hotel Live Aqua, Bosques' },
    { label: 'Formato', valor: 'Presencial, con desayuno' },
    { label: 'Acompañante', valor: 'Puedes venir con una persona' },
    { label: 'Estacionamiento', valor: 'Por confirmar' },
    { label: 'Código de vestimenta', valor: 'Por confirmar' },
  ],
  notaLogistica: 'Unos días antes del evento te enviaremos la dirección y los detalles de llegada.',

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
    kicker: 'Confirma tu asistencia',
    titulo: ['¿Nos', 'acompañas?'] as Title,
    nota: 'Si ya confirmaste y algo cambió, vuelve a llenar este formulario con el mismo correo: tomamos tu última respuesta.',
    asistencia: {
      label: '¿Asistirás a Rumbo 2027?',
      si: 'Sí, ahí estaré',
      no: 'No podré asistir',
    },
    acompanante: {
      label: '¿Vienes con un acompañante?',
      nombre: 'Nombre completo de tu acompañante',
    },
    privacidad: {
      texto: 'Acepto el aviso de privacidad y autorizo a Revolution Wealth Management a tratar mis datos para organizar el evento.',
      href: 'https://revoluciondelariqueza.com/aviso-de-privacidad/',
    },
    boton: 'Enviar mi respuesta',
    error: 'No pudimos enviar tu respuesta. Intenta de nuevo en un momento; si sigue fallando, avísale a tu asesor.',
    luma: { texto: 'La confirmación se hace en la página del evento.', boton: 'Confirmar mi lugar' },
  },

  gracias: {
    si: {
      title: ['Gracias.', 'Te esperamos.'] as Title,
      texto: 'Tu lugar quedó confirmado. Unos días antes te enviaremos la dirección y los detalles de llegada.',
    },
    no: {
      title: ['Gracias', 'por avisarnos.'] as Title,
      texto: 'Te vamos a extrañar. Tu asesor te compartirá el material del evento y te buscará para revisar tu plan 2027.',
    },
    calendario: 'Agregar a mi calendario',
  },
};
