import { rumbo2027 as r } from './rumbo2027';

/**
 * Datos del evento para "Agregar a mi calendario":
 * - el archivo /wealth/rumbo-2027.ics (Apple Calendar, Outlook y casi cualquier calendario)
 * - la liga de Google Calendar.
 */
const titulo = `Rumbo 2027 · ${r.subtitulo}`;
const lugar = `${r.evento.lugar}, ${r.evento.direccion}, ${r.evento.ciudad}`;
const descripcion = `Evento privado de Revolution Wealth. ${r.evento.horarioCorto}.`;
const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export const googleCalendarUrl =
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: titulo,
    dates: `${utc(r.evento.inicioISO)}/${utc(r.evento.finISO)}`,
    details: descripcion,
    location: lugar,
    ctz: 'America/Mexico_City',
  }).toString();

const iso = (x: string) => new Date(x).toISOString().replace(/\.\d{3}Z$/, 'Z');
const outlook = (host: string) =>
  `https://${host}/calendar/0/deeplink/compose?` +
  new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: titulo,
    startdt: iso(r.evento.inicioISO),
    enddt: iso(r.evento.finISO),
    location: lugar,
    body: descripcion,
  }).toString();

/** Outlook en la web: cuentas personales (hotmail, outlook, live) y de trabajo (Microsoft 365). */
export const outlookPersonalUrl = outlook('outlook.live.com');
export const outlookTrabajoUrl = outlook('outlook.office.com');

const texto = (t: string) => t.replace(/[\\,;]/g, (c) => '\\' + c);

export const icsContenido = () =>
  [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Revolution Wealth//Rumbo 2027//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:rumbo-2027@revolution.inc',
    `DTSTAMP:${utc(new Date().toISOString())}`,
    `DTSTART:${utc(r.evento.inicioISO)}`,
    `DTEND:${utc(r.evento.finISO)}`,
    `SUMMARY:${texto(titulo)}`,
    `LOCATION:${texto(lugar)}`,
    `DESCRIPTION:${texto(descripcion)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${texto(titulo)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
