import type { APIRoute } from 'astro';
import { icsContenido } from '../data/rumbo2027-calendario';

// Archivo de calendario estático: /wealth/rumbo-2027.ics
export const GET: APIRoute = () =>
  new Response(icsContenido(), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
