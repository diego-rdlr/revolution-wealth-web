// Rumbo 2027 · comportamiento del formulario de confirmación (src/components/rumbo/Confirmacion.astro).
// JavaScript simple a propósito (sin tipos): se puede probar fuera de Astro.
//
// - Prellenado desde el link de la invitación: ?email= (o ?correo=), ?nombre=, ?apellido= y ?canal=
//   (correo | whatsapp). Al leerlos se borran de la barra de direcciones para que el correo no se
//   quede a la vista ni se comparta por accidente. Ver docs/HUBSPOT-RUMBO-2027.md (pendiente de
//   seguridad: código por invitado en vez del correo).
// - Envía a HubSpot: estado, nombre, correo, teléfono (mobilephone, con la lada del país elegida), acompañante
//   (nombre, correo y teléfono),
//   canal y fecha de confirmación.
// - Si confirma con acompañante y le pone correo, manda un segundo envío (otro formulario de HubSpot)
//   que crea o actualiza el contacto del acompañante, con el correo de quien lo invitó en
//   rumbo_2027_acompanante_de. Su nombre va a rumbo_2027_nombre_registrado y
//   rumbo_2027_apellido_registrado, no a firstname/lastname. No cambia el estado del acompañante ni lleva la cookie de seguimiento.

const ZONA = 'America/Mexico_City';
const CANALES = { correo: 'Correo', email: 'Correo', mail: 'Correo', whatsapp: 'WhatsApp', wa: 'WhatsApp' };

// Celular de México: acepta "55 1234 5678", "+52 1 55...", "045 55..." y deja "+525512345678".
// Devuelve '' si no quedan 10 dígitos.
export const normalizaCelular = (valor) => {
  let d = String(valor || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.length === 13 && d.startsWith('521')) d = d.slice(3);
  else if (d.length === 12 && d.startsWith('52')) d = d.slice(2);
  else if (d.length === 13 && (d.startsWith('044') || d.startsWith('045'))) d = d.slice(3);
  else if (d.length === 11 && d.startsWith('1')) d = d.slice(1);
  return d.length === 10 ? `+52${d}` : '';
};

// Teléfono con lada del país. México se normaliza a +52 y 10 dígitos; el resto queda
// como +<lada><número> con 6 a 14 dígitos. Devuelve '' si no es válido.
export const normalizaTelefono = (valor, codigo = '52') => {
  if (codigo === '52') return normalizaCelular(valor);
  let d = String(valor || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith(codigo) && d.length - codigo.length >= 6) d = d.slice(codigo.length);
  return d.length >= 6 && d.length <= 14 ? `+${codigo}${d}` : '';
};

const root = document.querySelector('[data-rsvp]');
const form = root && root.querySelector('[data-rsvp-form]');

if (root && form) {
  const $ = (sel) => form.querySelector(sel);
  // Cada teléfono (el del invitado y el del acompañante) tiene su propia lada.
  const codigoLada = (el) => {
    const lada = el && el.closest('.rb-tel') && el.closest('.rb-tel').querySelector('[data-lada]');
    return lada ? lada.selectedOptions[0].dataset.codigo : '52';
  };
  const telefono = (name) => {
    const input = $(`input[name="${name}"]`);
    return normalizaTelefono(input.value, codigoLada(input));
  };
  form.querySelectorAll('[data-lada]').forEach((lada) => {
    lada.addEventListener('change', () => {
      const tel = lada.closest('.rb-tel').querySelector('input[type="tel"]');
      tel.placeholder = lada.selectedOptions[0].dataset.placeholder;
      tel.focus();
    });
  });
  const boton = root.querySelector('[data-rsvp-boton]');
  const etiqueta = root.querySelector('[data-rsvp-etiqueta]');
  const fallo = root.querySelector('[data-rsvp-fallo]');
  const textoBoton = etiqueta.textContent;

  // ——— Prellenado desde el link ———
  const params = new URLSearchParams(location.search);
  const pon = (name, valor) => {
    const el = $(`input[name="${name}"]`);
    if (el && valor && !el.value) el.value = valor.trim();
  };
  // Un "+" sin codificar en la liga (dmagana+prueba@...) llega como espacio. Un correo nunca lleva
  // espacios, así que se regresan a "+".
  const correo = (params.get('email') || params.get('correo') || '').trim().replace(/ /g, '+');
  pon('email', correo);
  pon('firstname', params.get('nombre'));
  pon('lastname', params.get('apellido'));
  const canal = CANALES[(params.get('canal') || '').toLowerCase()] || '';
  if ([...params.keys()].some((k) => ['email', 'correo', 'nombre', 'apellido', 'canal'].includes(k))) {
    ['email', 'correo', 'nombre', 'apellido', 'canal'].forEach((k) => params.delete(k));
    const resto = params.toString();
    history.replaceState(null, '', location.pathname + (resto ? `?${resto}` : '') + location.hash);
  }

  // Código de seguimiento de HubSpot: se carga hasta aquí, cuando el correo y el nombre ya se borraron
  // de la barra de direcciones, para que no viajen en la URL que registra la analítica.
  if (root.dataset.hsPortal && !document.getElementById('hs-script-loader')) {
    const hs = document.createElement('script');
    hs.id = 'hs-script-loader';
    hs.async = true;
    hs.src = `https://js.hs-scripts.com/${root.dataset.hsPortal}.js`;
    document.head.appendChild(hs);
  }

  // ——— Campos que dependen de otra respuesta ———
  const marcado = (name) => (form.querySelector(`input[name="${name}"]:checked`) || {}).value || '';
  const sync = () => {
    const confirma = marcado('rumbo_2027_estado') === 'Confirmado';
    form.querySelectorAll('[data-si-confirma]').forEach((el) => (el.hidden = !confirma));
    const conAcompanante = confirma && marcado('rumbo_2027_acompanante') === 'Sí';
    form.querySelectorAll('[data-si-acompanante]').forEach((el) => (el.hidden = !conAcompanante));
  };
  form.addEventListener('change', sync);

  // ——— Validación ———
  const visible = (el) => !el.closest('[data-campo][hidden]');
  const setError = (campo, msg) => {
    const p = campo.querySelector('[data-error]');
    if (p) {
      p.textContent = msg;
      p.hidden = !msg;
    }
    campo.classList.toggle('is-error', Boolean(msg));
  };
  const valida = () => {
    let primero = null;
    form.querySelectorAll('[data-campo]').forEach((campo) => {
      if (!visible(campo)) return setError(campo, '');
      let msg = '';
      const radios = campo.querySelectorAll('input[type=radio]');
      const input = campo.querySelector('input:not([type=radio])');
      if (radios.length) {
        if (![...radios].some((r) => r.checked)) msg = 'Elige una opción.';
      } else if (input && input.type === 'checkbox') {
        if (!input.checked) msg = 'Necesitamos tu autorización para continuar.';
      } else if (input) {
        const v = input.value.trim();
        if (!v && input.hasAttribute('data-requerido')) msg = 'Este dato es necesario.';
        else if (v && input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Revisa tu correo.';
        else if (v && input.type === 'tel' && !normalizaTelefono(v, codigoLada(input)))
          msg = codigoLada(input) === '52' ? 'Escribe el teléfono a 10 dígitos.' : 'Revisa el teléfono.';
      }
      setError(campo, msg);
      if (msg && !primero) primero = campo;
    });
    if (primero) primero.querySelector('input').focus();
    return !primero;
  };
  const limpia = (e) => {
    const campo = e.target.closest('[data-campo]');
    if (campo && campo.classList.contains('is-error')) setError(campo, '');
  };
  form.addEventListener('input', limpia);
  form.addEventListener('change', limpia);

  // ——— Fecha de confirmación: el día de hoy en México, como medianoche UTC en milisegundos (formato de HubSpot) ———
  const hoyHubSpot = () => {
    const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: ZONA }).format(new Date()).split('-').map(Number);
    return String(Date.UTC(y, m - 1, d));
  };

  // ——— Envío a HubSpot ———
  const cookie = (n) => (document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')) || [])[1];
  const envia = async () => {
    const endpoint = root.dataset.endpoint;
    const estado = marcado('rumbo_2027_estado');
    const fields = [];
    const add = (name, value) => value && fields.push({ objectTypeId: '0-1', name, value: String(value).trim() });
    add('firstname', $('input[name="firstname"]').value);
    add('lastname', $('input[name="lastname"]').value);
    add('email', $('input[name="email"]').value);
    add('mobilephone', telefono('mobilephone'));
    add('rumbo_2027_estado', estado);
    if (estado === 'Confirmado') {
      const acompanante = marcado('rumbo_2027_acompanante');
      add('rumbo_2027_acompanante', acompanante);
      if (acompanante === 'Sí') {
        add('rumbo_2027_nombre_acompanante', $('input[name="rumbo_2027_nombre_acompanante"]').value);
        add('rumbo_2027_correo_acompanante', $('input[name="rumbo_2027_correo_acompanante"]').value);
        add('rumbo_2027_telefono_acompanante', telefono('rumbo_2027_telefono_acompanante'));
      }
    } else {
      add('rumbo_2027_acompanante', 'No');
    }
    add('rumbo_2027_canal', canal);
    add('rumbo_2027_fecha_confirmacion', hoyHubSpot());
    const body = {
      fields,
      context: { hutk: cookie('hubspotutk'), pageUri: location.origin + location.pathname, pageName: document.title },
      legalConsentOptions: {
        consent: { consentToProcess: true, text: form.querySelector('[data-consentimiento]').dataset.consentimiento },
      },
    };
    if (!endpoint) throw new Error('Formulario de HubSpot sin conectar (rumbo2027FormId vacío en src/config/hubspot.ts)');
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`HubSpot respondió ${r.status}: ${await r.text()}`);
    if (estado === 'Confirmado' && marcado('rumbo_2027_acompanante') === 'Sí') {
      // Si falla, el registro del invitado ya quedó: no se le muestra error.
      await enviaAcompanante().catch((err) => console.error(err));
    }
    return estado;
  };

  // Contacto del acompañante. Sin hutk a propósito: la cookie es de quien llena el formulario y,
  // si se mandara, HubSpot le pegaría su historial de visitas al contacto del acompañante.
  const enviaAcompanante = async () => {
    const endpoint = root.dataset.endpointAcompanante;
    const correoInvitado = $('input[name="email"]').value.trim().toLowerCase();
    const correo = $('input[name="rumbo_2027_correo_acompanante"]').value.trim().toLowerCase();
    if (!endpoint || !correo || correo === correoInvitado) return;
    const [nombre, ...apellidos] = $('input[name="rumbo_2027_nombre_acompanante"]').value.trim().split(/\s+/);
    const fields = [];
    const add = (name, value) => value && fields.push({ objectTypeId: '0-1', name, value: String(value).trim() });
    add('email', correo);
    // El nombre no va a firstname/lastname: si el acompañante ya existía en HubSpot, se le
    // sobrescribiría con lo que escribió el invitado. El workflow "Rumbo 2027 · Acompañantes"
    // lo copia a Nombre y Apellido solo si el contacto no tiene nombre.
    add('rumbo_2027_nombre_registrado', nombre);
    add('rumbo_2027_apellido_registrado', apellidos.join(' '));
    add('mobilephone', telefono('rumbo_2027_telefono_acompanante'));
    add('rumbo_2027_acompanante_de', correoInvitado);
    add('rumbo_2027_fecha_confirmacion', hoyHubSpot());
    const body = { fields, context: { pageUri: location.origin + location.pathname, pageName: document.title } };
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`HubSpot (acompañante) respondió ${r.status}: ${await r.text()}`);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!valida()) return;
    boton.disabled = true;
    etiqueta.textContent = 'Enviando…';
    fallo.hidden = true;
    try {
      const estado = await envia();
      form.hidden = true;
      const gracias = root.querySelector(`[data-rsvp-gracias="${estado === 'Confirmado' ? 'si' : 'no'}"]`);
      gracias.hidden = false;
      gracias.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
      gracias.focus();
      root.scrollIntoView({ block: 'nearest' });
    } catch (err) {
      console.error(err);
      fallo.hidden = false;
      etiqueta.textContent = textoBoton;
      boton.disabled = false;
    }
  });

  // ——— Agregar al calendario ———
  // Una página web no puede saber qué apps de calendario tiene la persona, así que se decide así:
  // 1) Correo personal: gmail → Google Calendar; hotmail/outlook/live → Outlook web;
  //    icloud/me/mac → archivo .ics (Calendario de Apple).
  // 2) Correo de empresa: se consulta el registro MX del dominio (DNS público de Cloudflare).
  //    Si la empresa usa Google Workspace → Google Calendar; si usa Microsoft 365 → Outlook web.
  //    La consulta se hace en cuanto escribe su correo, para que el clic abra al instante.
  // 3) Si no se sabe: Android → Google Calendar; iPhone, iPad, Mac, Windows → archivo .ics,
  //    que en iPhone abre directo "Agregar evento" y en compu el calendario de siempre.
  const cal = root.querySelector('[data-cal]');
  const correoInput = form.querySelector('input[name="email"]');
  const dominioCorreo = () => ((correoInput?.value || '').trim().toLowerCase().split('@')[1] || '');
  const PERSONALES = /^(gmail|googlemail|hotmail|outlook|live|msn|icloud|me|mac|yahoo|ymail|aol|protonmail|proton)\./;
  const proveedores = {};
  const consultaProveedor = async () => {
    const dominio = dominioCorreo();
    if (!dominio || PERSONALES.test(dominio) || dominio in proveedores) return;
    proveedores[dominio] = '';
    try {
      const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(dominio)}&type=MX`, {
        headers: { accept: 'application/dns-json' },
      });
      const mx = ((await res.json()).Answer || []).map((a) => String(a.data).toLowerCase()).join(' ');
      if (/google\.com|googlemail\.com/.test(mx)) proveedores[dominio] = 'google';
      else if (/outlook\.com|office365|microsoft/.test(mx)) proveedores[dominio] = 'outlook-trabajo';
    } catch {
      /* sin DNS: se usa el respaldo por equipo */
    }
  };
  correoInput?.addEventListener('change', consultaProveedor);
  form.addEventListener('submit', consultaProveedor);

  const destinoCalendario = () => {
    const dominio = dominioCorreo();
    if (/^(gmail|googlemail)\./.test(dominio)) return 'google';
    if (/^(hotmail|outlook|live|msn)\./.test(dominio)) return 'outlook';
    if (/^(icloud|me|mac)\.com$/.test(dominio)) return 'ics';
    if (proveedores[dominio]) return proveedores[dominio];
    return /android/i.test(navigator.userAgent) ? 'google' : 'ics';
  };
  const URLS = { google: 'calGoogle', outlook: 'calOutlook', 'outlook-trabajo': 'calOutlookTrabajo' };
  cal?.addEventListener('click', () => {
    const destino = destinoCalendario();
    if (destino === 'ics') window.location.href = cal.dataset.calIcs;
    else window.open(cal.dataset[URLS[destino]], '_blank', 'noopener');
  });

  sync();
}
