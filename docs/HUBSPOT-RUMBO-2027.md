# Rumbo 2027 (/wealth/rumbo-2027) en HubSpot

Página de confirmación del evento **Rumbo 2027** (miércoles 20 de enero de 2027). Un solo link
para correo y WhatsApp: la persona confirma aquí y HubSpot actualiza su contacto por correo, así
que si confirma dos veces no se duplica (gana la última respuesta).

```
Invitación (correo o WhatsApp desde HubSpot)
  → revolution.inc/wealth/rumbo-2027?email={{correo}}&canal=correo|whatsapp
  → formulario de la página (diseño de la invitación de Marisol)
  → API pública de formularios de HubSpot (sin claves en la web)
  → contacto: grupo "Evento Rumbo 2027"
```

Plan completo: repo `revolution-aios` → `projects/evento-rumbo-2027/README.md`.

## Qué escribe la página

| Propiedad | Valor |
|---|---|
| `firstname`, `lastname`, `email` | lo que escribe la persona (el correo puede venir en el link) |
| `rumbo_2027_estado` | `Confirmado` o `No asistirá` |
| `rumbo_2027_acompanante` | `Sí` o `No` (si no asiste, `No`) |
| `rumbo_2027_nombre_acompanante` | solo si viene acompañado |
| `rumbo_2027_canal` | `Correo` o `WhatsApp`, según `?canal=` del link; sin `canal`, no se envía |
| `rumbo_2027_fecha_confirmacion` | el día del envío (hora de México) |

`rumbo_2027_personas` (cálculo) y `rumbo_2027_segmento` no los toca la página.
Los valores coinciden con las opciones creadas el 17-dic-2026 (revisadas por API).

## Estado

- [x] Propiedades del grupo "Evento Rumbo 2027" (17-dic)
- [x] Formulario "RW · Rumbo 2027 · Confirmación (web)" en HubSpot y su ID en `src/config/hubspot.ts` → `rumbo2027FormId` (17-dic)
- [ ] Prueba con un contacto interno: confirmar, volver a confirmar con otro acompañante, cancelar
- [ ] Decidir el link: correo en la URL o código por invitado (abajo)
- [ ] Datos por confirmar en `src/data/rumbo2027.ts`: horario y lugar (la invitación y el PDF de Hugo no coinciden), estacionamiento, código de vestimenta

## Paso 1 · Formulario en HubSpot

1. Marketing → **Formularios** → Crear formulario → **Formulario incrustado**.
2. Nombre: `RW · Rumbo 2027 · Confirmación (web)`.
3. Agrega estos campos (aunque la web sea la que pregunta): `firstname`, `lastname`, `email`,
   `rumbo_2027_estado`, `rumbo_2027_acompanante`, `rumbo_2027_nombre_acompanante`,
   `rumbo_2027_canal`, `rumbo_2027_fecha_confirmacion`. Ninguno obligatorio en HubSpot: la web valida.
4. Mensaje de agradecimiento: cualquiera (no se ve; la web muestra el suyo).
5. **Publicar** → Compartir → Insertar → copia `formId` y ponlo en `rumbo2027FormId`.

Mientras `rumbo2027FormId` esté vacío, la página se ve completa pero al enviar muestra el mensaje de error.

## El link de la invitación

En la plantilla de correo y de WhatsApp de HubSpot, el botón lleva al link con el correo del contacto:

```
https://revolution.inc/wealth/rumbo-2027?email={{ contact.email }}&canal=correo
https://revolution.inc/wealth/rumbo-2027?email={{ contact.email }}&canal=whatsapp
```

También acepta `nombre` y `apellido`. Al abrir la página, esos datos se pasan al formulario y se
borran de la barra de direcciones.

**Pendiente de seguridad:** aun así el correo viaja en el link (historial del navegador, reenvíos).
La alternativa es un código aleatorio por invitado (propiedad nueva en HubSpot) que un Worker de
Cloudflare traduce al contacto. Se puede agregar después sin cambiar el diseño de la página.

## Si al final se usa Luma

En `src/data/rumbo2027.ts` → `confirmacion`: `modo: 'luma'` y la liga del evento en `lumaUrl`.
La página cambia el formulario por un botón hacia Luma; lo demás queda igual.

## Imágenes

- La página no usa la invitación de Marisol, solo su branding: la portada (`src/components/rumbo/Portada.astro`)
  está hecha con HTML y CSS.
- `public/img/rumbo-2027-og.jpg`: tarjeta de 1200×630 con el mismo branding, para la vista previa del link
  en WhatsApp y correo.
