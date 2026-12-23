// Demo data and screen templates.
// Imported by build.mjs (to prerender the first screen) and bundled into app.js for the browser.
// Business names are never interpolated here: they are written later as text into [data-name].

const money = n => '$' + Math.round(n).toLocaleString('en-US');
export const tr = (v, lang) => (typeof v === 'string' ? v : v[lang]);
export const icon = id => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;

export const monthly = (price, down, months, apr = 0.079) => {
  const r = apr / 12;
  return ((price - down) * r) / (1 - (1 + r) ** -months);
};

/* ---------- Photos and paper ---------- */

// Photos hang after the first screen is painted (main.js), so they never slow it down.
const photo = (id, cls = ' on', late = '') => `<img class="ph${cls}" data-ph="${id}"${late} alt="" decoding="async" draggable="false">`;
// Three photos to pass with a finger. The second and the third wait until the phone is on screen.
const gallery = (id, l) => `<div class="a-reel">${photo(id)}${photo(`${id}-1`, ' on', ' data-late')}${photo(`${id}-2`, ' on', ' data-late')}</div><span class="a-cnt" aria-hidden="true">1 / 3</span><button type="button" class="a-next" data-next aria-label="${l === 'es' ? 'Siguiente foto' : 'Next photo'}">${icon('next')}</button><button type="button" class="a-fav" data-fav aria-pressed="false" aria-label="${l === 'es' ? 'Guardar' : 'Save'}">${icon('heart')}</button>`;

const INK = 'M10 47C17 26 30 5 37 9c6 4-9 31-18 39-6 5-8-1 1-11C31 25 45 21 46 27c1 6-10 16-6 19 5 3 12-13 19-16 5-2 0 12 4 14 6 2 10-12 17-14 5-1-1 12 4 13 8 1 13-18 21-30 4-6 9-3 5 8-4 12-11 23-5 26 8 3 17-13 26-15 6-1 1 11 7 11 10 0 19-13 40-15 17-1 31 2 44-3';
const sheet = l => `<div class="sheet" aria-hidden="true"><b>${{ en: 'Engagement letter', es: 'Carta de servicios' }[l]}</b>
  <p>${{ en: 'I accept the services and fees described in this letter.', es: 'Acepto los servicios y honorarios descritos en esta carta.' }[l]}</p>
  <div class="sig"><svg viewBox="0 0 224 58"><path class="ink" pathLength="1" d="${INK}"/></svg></div>
  <p class="sig-l"><span>${{ en: 'Client signature', es: 'Firma del cliente' }[l]}</span><span>${{ en: 'Today', es: 'Hoy' }[l]}</span></p></div>`;

// The route on the map: what is left, what is done and the truck, all on the same streets
const WAY = 'M248 678L489 640Q504 638 502 622L474 446Q472 430 487 428L841 372Q857 369 854 354L826 178Q824 162 840 159L946 142.6';
const route = `<svg class="way" viewBox="0 0 1200 804" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${['way-c', 'way-l', 'way-d'].map(c => `<path class="${c}" pathLength="1" d="${WAY}"/>`).join('')}${[[499, 603], [761, 385], [946, 143]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20"/>`).join('')}<path class="way-h" pathLength="1" d="${WAY}"/><path class="way-t" pathLength="1" d="${WAY}"/></svg>`;

/* ---------- Small UI pieces ---------- */

const pick = (group, items, on) => `<div class="a-pick" data-group="${group}">${items.map((x, i) => `<button type="button" data-pick="${i}" aria-pressed="${i === on}">${x}</button>`).join('')}</div>`;
const stepper = (i, q, lang, what) => `<span class="a-step"><button type="button" data-step="-1" data-row="${i}" aria-label="${lang === 'es' ? 'Quitar' : 'Remove'} ${what}">${icon('minus')}</button><b data-qty="${i}">${q}</b><button type="button" data-step="1" data-row="${i}" aria-label="${lang === 'es' ? 'Agregar' : 'Add'} ${what}">${icon('plus')}</button></span>`;

/* ---------- Industries ---------- */

const DAYS = { en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], es: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'] };
const TIMES = ['10:00', '1:30', '4:00'];
const ROOFS = [[{ en: 'Asphalt', es: 'Asfalto' }, 6.5], [{ en: 'Metal', es: 'Metal' }, 13], [{ en: 'Tile', es: 'Teja' }, 16]];
const HOME = { price: 1295000, rate: 0.065, months: 360 };
const TERMS = [48, 60, 72];
const CAR = { price: 32900, down: 4000 };
const DISHES = [[{ en: 'House bowl', es: 'Bowl fresco' }, 14], [{ en: 'Grilled fish', es: 'Pescado' }, 19], [{ en: 'Lemon tart', es: 'Tarta' }, 8]];
const STOPS = [['North Deli', '9:20'], ['Café Luna', '10:05'], ['Oak Dental', '10:45']];
const ALONG = [0.02, 0.247, 0.642, 0.999]; // how far the truck is after each delivery
const PAPERS = [{ en: 'Photo ID', es: 'Identificación' }, { en: 'Last tax return', es: 'Declaración' }, { en: 'Bank statements', es: 'Estados de cuenta' }];
const left = (n, l) => (n === 0 ? { en: 'Ready to sign', es: 'Todo listo para firmar' } : n === 1 ? { en: 'One document left', es: 'Te falta un documento' } : { en: `${n} documents left`, es: `Te faltan ${n} documentos` })[l];

export const INDUSTRIES = [
  {
    id: 'broker',
    label: { en: 'Broker or real estate', es: 'Broker o real estate' },
    short: { en: 'Real estate', es: 'Real estate' }, // for the row of the cover, where more of them have to be seen at once
    sample: { en: 'Harbor Realty Group', es: 'Harbor Realty Group' },
    kind: { en: 'Homes and commercial', es: 'Residencial y comercial' },
    photo: 'broker',
    art: l => gallery('broker', l),
    app: l => ({
      title: '142 Maple Ave',
      side: money(HOME.price),
      spec: { en: ['5 bd', '4 ba', '3,850\u00a0sq\u00a0ft'], es: ['5 hab', '4 baños', '3,850\u00a0sq\u00a0ft'] }[l],
      body: `<label class="a-range"><span>${{ en: 'Down payment', es: 'Pago inicial' }[l]}<b data-out="down">20%, $259,000</b></span><input type="range" min="5" max="40" step="1" value="20" data-range></label>
        <div class="a-total"><span>${{ en: 'Monthly payment', es: 'Pago mensual' }[l]}<small>${{ en: '30 years at 6.5%', es: '30 años al 6.5%' }[l]}</small></span><b data-out="total">${money(monthly(HOME.price, HOME.price * 0.2, HOME.months, HOME.rate))}</b></div>`,
      cta: { en: 'Schedule a showing', es: 'Agendar visita' }[l],
      done: { en: 'Showing scheduled', es: 'Visita agendada' }[l],
    }),
    site: {
      h: { en: 'The right property, without the runaround.', es: 'La propiedad correcta, sin tantas vueltas.' },
      p: { en: 'Search listings, schedule showings and sign offers online, with one agent.', es: 'Busca propiedades, agenda visitas y firma ofertas en línea, con un solo agente.' },
      cta: { en: 'See listings', es: 'Ver propiedades' },
      done: { en: '28 near you', es: '28 cerca de ti' },
      nav: { en: ['Buy', 'Sell', 'Commercial'], es: ['Comprar', 'Vender', 'Comercial'] },
    },
    runs: { en: 'Listings, showings, offers and commissions', es: 'Propiedades, visitas, ofertas y comisiones' },
    peers: 'Realty Properties Homes Estates Realty Homes',
    desk: {
      kpi: { en: [['Under contract', '$2.5M'], ['Showings today', '14'], ['Open offers', '6']], es: [['En contrato', '$2.5M'], ['Visitas hoy', '14'], ['Ofertas abiertas', '6']] },
      bars: [34, 48, 42, 66, 90, 58, 30], all: 2500, unit: 5, say: n => `$${n}K`,
      rows: [
        ['142 Maple Ave', 'The Parkers, $1,295,000', { en: 'Offer accepted', es: 'Oferta aceptada' }, 'ok'],
        [{ en: 'Office, suite 300', es: 'Oficina, suite 300' }, 'Ruiz LLC, $1.2M', { en: 'Contract signed', es: 'Contrato firmado' }, 'ok'],
        ['38 Oak Court', 'Aisha N., $540,000', { en: 'Showing, 4 PM', es: 'Visita, 4 PM' }, 'new'],
        ['17 Mill Street', 'Omar L., $515,000', { en: 'Closing Friday', es: 'Cierra el viernes' }, 'ok'],
      ],
    },
  },
  {
    id: 'dealer',
    label: { en: 'Car dealer', es: 'Dealer de carros' },
    short: { en: 'Car dealer', es: 'Dealer' },
    sample: { en: 'Norte Motors', es: 'Norte Motors' },
    kind: { en: 'Used and certified cars', es: 'Carros usados y certificados' },
    photo: 'dealer',
    art: l => gallery('dealer', l),
    app: l => ({
      title: { en: 'Sport sedan 2023', es: 'Sedán Sport 2023' }[l],
      side: money(CAR.price),
      spec: { en: ['18,400 mi', 'AWD', 'Clean title'], es: ['18,400 mi', 'AWD', 'Título limpio'] }[l],
      body: `${pick('term', TERMS.map(m => `${m} ${l === 'es' ? 'meses' : 'mo'}`), 1)}
        <div class="a-total"><span>${{ en: 'Monthly payment', es: 'Pago mensual' }[l]}<small>${{ en: '$4,000 down, estimated', es: 'Estimado, $4,000 inicial' }[l]}</small></span><b data-out="total">${money(monthly(CAR.price, CAR.down, 60))}</b></div>`,
      cta: { en: 'Book a test drive', es: 'Agendar prueba' }[l],
      done: { en: 'Test drive booked', es: 'Prueba agendada' }[l],
    }),
    site: {
      h: { en: 'Find it tonight. Drive it tomorrow.', es: 'Encuéntralo hoy. Manéjalo mañana.' },
      p: { en: 'Live inventory, real payments and test drives in one tap.', es: 'Inventario al día, pagos claros y prueba de manejo en un toque.' },
      cta: { en: 'See inventory', es: 'Ver inventario' },
      done: { en: '62 in stock', es: '62 disponibles' },
      nav: { en: ['Inventory', 'Financing', 'Trade-in'], es: ['Inventario', 'Financiamiento', 'Tu usado'] },
    },
    runs: { en: 'Inventory, test drives, financing and deliveries', es: 'Inventario, pruebas de manejo, financiamiento y entregas' },
    peers: 'Motors Auto Cars Motors Auto Cars',
    desk: {
      kpi: { en: [['New leads this week', '68'], ['Test drives today', '9'], ['In stock', '62']], es: [['Interesados nuevos', '68'], ['Pruebas hoy', '9'], ['En inventario', '62']] },
      bars: [45, 40, 58, 66, 96, 84, 50], all: 68,
      rows: [
        [{ en: 'Sport sedan 2023', es: 'Sedán Sport 2023' }, 'Marcus B., $32,900', { en: 'Test drive, 4 PM', es: 'Prueba, 4 PM' }, 'ok'],
        [{ en: 'Family SUV 2022', es: 'SUV familiar 2022' }, 'Elena R., $28,400', { en: 'Pre-approved', es: 'Preaprobado' }, 'ok'],
        ['Pickup 2021', 'Joe P., $30,700', { en: 'New lead', es: 'Cliente nuevo' }, 'new'],
        [{ en: 'Hybrid 2024', es: 'Híbrido 2024' }, 'Karen T., $27,900', { en: 'Delivered', es: 'Entregado' }, 'ok'],
      ],
    },
  },
  {
    id: 'contractor',
    label: { en: 'Contractor', es: 'Contratista' },
    sample: { en: 'Rivera Roofing', es: 'Rivera Roofing' },
    kind: { en: 'Roofing and remodeling', es: 'Techos y remodelación' },
    photo: 'roof-0',
    art: () => ROOFS.map((_, i) => photo(`roof-${i}`, i ? '' : ' on')).join(''),
    app: l => ({
      title: { en: 'Get your roof estimate', es: 'Calcula tu techo' }[l],
      body: `${pick('roof', ROOFS.map(r => r[0][l]), 0)}
        <label class="a-range"><span>${{ en: 'Roof size', es: 'Tamaño del techo' }[l]}<b data-out="size">2,200 sq ft</b></span><input type="range" min="1000" max="4000" step="50" value="2200" data-range></label>
        <div class="a-total"><span>${{ en: 'Your estimate', es: 'Tu estimado' }[l]}<small>${{ en: 'Materials and labor', es: 'Con mano de obra' }[l]}</small></span><b data-out="total">$14,300</b></div>`,
      cta: { en: 'Request inspection', es: 'Pedir inspección' }[l],
      done: { en: 'Inspection requested', es: 'Inspección solicitada' }[l],
    }),
    site: {
      h: { en: 'A new roof, with the price up front.', es: 'Techo nuevo, con el precio claro.' },
      p: { en: 'Get your estimate in a minute and pick your inspection day.', es: 'Calcula tu estimado en un minuto y elige el día de inspección.' },
      cta: { en: 'Get my estimate', es: 'Calcular mi techo' },
      done: { en: 'About $14,300', es: 'Unos $14,300' },
      nav: { en: ['Projects', 'Services', 'Reviews'], es: ['Proyectos', 'Servicios', 'Reseñas'] },
    },
    runs: { en: 'Estimates, crews, job photos and payments', es: 'Estimados, cuadrillas, fotos de obra y cobros' },
    peers: 'Roofing Builders Exteriors Masonry Roofing Homes',
    desk: {
      kpi: { en: [['Signed this week', '$41,300'], ['Crews out today', '4'], ['To collect', '$18,600']], es: [['Firmado esta semana', '$41,300'], ['Cuadrillas hoy', '4'], ['Por cobrar', '$18,600']] },
      bars: [38, 52, 44, 70, 88, 61, 30], all: 41300, unit: 50, say: money,
      rows: [
        [{ en: 'Full roof, 3,200\u00a0sq\u00a0ft', es: 'Techo de 3,200\u00a0sq\u00a0ft' }, 'Karen T., $20,800', { en: 'Deposit paid', es: 'Depósito pagado' }, 'ok'],
        [{ en: 'Kitchen remodel', es: 'Remodelación de cocina' }, 'Luis M., $18,900', { en: 'Signed', es: 'Firmado' }, 'ok'],
        [{ en: 'Gutter repair', es: 'Reparación de canales' }, 'Dana W., $950', { en: 'Quote sent', es: 'Cotizado' }, 'new'],
        [{ en: 'Two windows', es: 'Dos ventanas' }, 'Ana G., $1,600', { en: 'Signed', es: 'Firmado' }, 'ok'],
      ],
    },
  },
  {
    id: 'clinic',
    label: { en: 'Clinic or MedSpa', es: 'Clínica o MedSpa' },
    sample: { en: 'Alma MedSpa', es: 'Alma MedSpa' },
    kind: { en: 'Skin and wellness', es: 'Piel y bienestar' },
    photo: 'clinic',
    art: () => photo('clinic'),
    app: l => ({
      title: { en: 'Book your visit', es: 'Agenda tu visita' }[l],
      body: `<div class="a-line"><span>${{ en: 'Facial consultation', es: 'Consulta facial' }[l]}<small>${{ en: '45 min with a specialist', es: '45 min con especialista' }[l]}</small></span><b>$120</b></div>
        ${pick('day', DAYS[l].map((d, i) => `<small>${d}</small>${11 + i}`), 1)}${pick('time', TIMES, 1)}`,
      cta: `${{ en: 'Confirm', es: 'Confirmar' }[l]} <span data-out="slot">${DAYS[l][1]} 12, 1:30</span>`,
      done: { en: 'Booked, reminder scheduled', es: 'Lista, con recordatorio' }[l],
    }),
    site: {
      h: { en: 'Feel good in your own skin.', es: 'Siéntete bien en tu piel.' },
      p: { en: 'See treatments, choose your specialist and book day or night.', es: 'Mira los tratamientos, elige especialista y agenda a cualquier hora.' },
      cta: { en: 'Book a consultation', es: 'Agendar consulta' },
      done: { en: 'Next: Tue 1:30', es: 'Próxima: mar 1:30' },
      nav: { en: ['Treatments', 'Team', 'Prices'], es: ['Tratamientos', 'Equipo', 'Precios'] },
    },
    runs: { en: 'Bookings, client records, reminders and payments', es: 'Citas, fichas de clientes, recordatorios y pagos' },
    peers: 'Aesthetics Skin MedSpa Dental Clinic Skin',
    desk: {
      kpi: { en: [['Visits this week', '64'], ['Visits today', '12'], ['Collected today', '$2,860']], es: [['Citas esta semana', '64'], ['Citas hoy', '12'], ['Cobrado hoy', '$2,860']] },
      bars: [60, 72, 55, 80, 92, 40, 18], all: 64,
      rows: [
        [{ en: 'Laser session', es: 'Sesión láser' }, 'Rachel T., 10:00', { en: 'Checked in', es: 'En recepción' }, 'ok'],
        [{ en: 'Facial consultation', es: 'Consulta facial' }, 'Sofía M., 1:30', { en: 'Form complete', es: 'Ficha lista' }, 'ok'],
        [{ en: 'Follow-up', es: 'Seguimiento' }, 'Carlos D., 4:00', { en: 'Reminder sent', es: 'Aviso enviado' }, 'new'],
        [{ en: 'Skin peel', es: 'Peeling' }, 'Dana W., 5:15', { en: 'Paid', es: 'Pagado' }, 'ok'],
      ],
    },
  },
  {
    id: 'legal',
    label: { en: 'Law or tax', es: 'Legal o taxes' },
    sample: { en: 'Vega Tax & Law', es: 'Vega Legal y Taxes' },
    kind: { en: 'Client portal', es: 'Portal de clientes' },
    photo: 'legal',
    art: sheet,
    app: l => ({
      title: `<span data-out="left">${left(1, l)}</span>`,
      body: `<div class="a-checks">${PAPERS.map((n, i) => `<button type="button" data-check aria-pressed="${i < 2}"><i>${icon('check')}</i><b>${n[l]}</b><small class="y">${{ en: 'Received', es: 'Recibido' }[l]}</small><small class="n">${{ en: 'Upload', es: 'Subir' }[l]}</small></button>`).join('')}</div>`,
      cta: { en: 'Sign and send', es: 'Firmar y enviar' }[l],
      done: { en: 'Signed and received', es: 'Firmado y recibido' }[l],
    }),
    site: {
      h: { en: 'Your case, organized from day one.', es: 'Tu caso, en orden desde el primer día.' },
      p: { en: 'Upload documents, sign and book your paid consultation online.', es: 'Sube documentos, firma y agenda tu consulta pagada en línea.' },
      cta: { en: 'Book a consultation', es: 'Agendar consulta' },
      done: { en: 'Next: Thu 11 AM', es: 'Próxima: jue 11 AM' },
      nav: { en: ['Services', 'Team', 'Client login'], es: ['Servicios', 'Equipo', 'Mi portal'] },
    },
    runs: { en: 'Cases, documents, signatures and invoices', es: 'Casos, documentos, firmas y facturas' },
    peers: 'Law Tax Legal Law Tax Legal',
    desk: {
      kpi: { en: [['Paid consultations', '19'], ['Open cases', '37'], ['To sign', '5']], es: [['Consultas pagadas', '19'], ['Casos activos', '37'], ['Por firmar', '5']] },
      bars: [66, 58, 74, 70, 82, 24, 12], all: 19,
      rows: [
        [{ en: 'Business tax filing', es: 'Taxes de empresa' }, 'Ruiz LLC, $1,450', { en: 'Ready to file', es: 'Documentos listos' }, 'ok'],
        [{ en: 'Business contract', es: 'Contrato de negocio' }, 'The Parkers, $900', { en: 'Signed', es: 'Firmado' }, 'ok'],
        [{ en: 'First consultation', es: 'Primera consulta' }, 'Aisha N., $150', { en: 'Tomorrow, 11 AM', es: 'Mañana, 11 AM' }, 'new'],
        [{ en: 'Personal return', es: 'Declaración personal' }, 'Luis M., $320', { en: 'Filed', es: 'Presentada' }, 'ok'],
      ],
    },
  },
  {
    id: 'logistics',
    label: { en: 'Logistics or wholesale', es: 'Logística o distribución' },
    short: { en: 'Logistics', es: 'Logística' },
    sample: { en: 'Costa Logistics', es: 'Costa Logistics' },
    kind: { en: 'Dispatch and deliveries', es: 'Despacho y entregas' },
    photo: 'logistics',
    art: () => `${photo('map')}${route}`,
    app: l => ({
      title: { en: 'Route 4, truck 12', es: 'Ruta 4, camión 12' }[l],
      side: '<span data-out="count">2 / 3</span>',
      spec: { en: ['18 miles', 'On time', 'Marco D.'], es: ['18 millas', 'A tiempo', 'Marco D.'] }[l],
      body: `<div class="a-checks">${STOPS.map(([n, h], i) => `<button type="button" data-check aria-pressed="${i < 2}"><i>${icon('check')}</i><b>${n}</b><small class="y">${{ en: 'Delivered', es: 'Entregado' }[l]}</small><small class="n">${h}</small></button>`).join('')}</div>`,
      cta: { en: 'Confirm delivery', es: 'Confirmar entrega' }[l],
      done: { en: 'Customer notified', es: 'Cliente avisado' }[l],
    }),
    site: {
      h: { en: 'Every order tracked, from dock to door.', es: 'Cada pedido, a la vista de principio a fin.' },
      p: { en: 'Your customers reorder, see their prices and follow the truck without calling.', es: 'Tus clientes repiten pedidos, ven sus precios y siguen el camión sin llamar.' },
      cta: { en: 'Track an order', es: 'Rastrear pedido' },
      done: { en: 'Arrives 10:45', es: 'Llega 10:45' },
      nav: { en: ['Services', 'Coverage', 'Client login'], es: ['Servicios', 'Cobertura', 'Mi cuenta'] },
    },
    runs: { en: 'Orders, routes, drivers and invoices', es: 'Pedidos, rutas, choferes y facturas' },
    peers: 'Freight Transport Logistics Supply Freight Transport',
    desk: {
      kpi: { en: [['Deliveries today', '42 / 48'], ['Trucks out', '11'], ['To invoice', '$9,240']], es: [['Entregas hoy', '42 / 48'], ['Camiones en ruta', '11'], ['Por facturar', '$9,240']] },
      bars: [72, 64, 80, 76, 94, 40, 12], top: 48,
      rows: [
        [{ en: 'Route 4, truck 12', es: 'Ruta 4, camión 12' }, { en: 'Marco D., 18 miles', es: 'Marco D., 18 millas' }, { en: 'On time', es: 'A tiempo' }, 'ok'],
        [{ en: 'Weekly order, 40 boxes', es: 'Pedido semanal, 40 cajas' }, 'North Deli, $1,180', { en: 'Invoiced', es: 'Facturado' }, 'ok'],
        [{ en: 'Route 7, truck 3', es: 'Ruta 7, camión 3' }, { en: 'Elena R., 26 miles', es: 'Elena R., 26 millas' }, { en: '15 min late', es: '15 min tarde' }, 'new'],
        [{ en: 'Pickup, 12 pallets', es: 'Recogida, 12 pallets' }, 'Café Luna, $2,400', { en: 'Scheduled', es: 'Programada' }, 'ok'],
      ],
    },
  },
  {
    id: 'restaurant',
    label: { en: 'Restaurant', es: 'Restaurante' },
    sample: { en: 'Olivo Kitchen', es: 'Cocina Olivo' },
    kind: { en: 'Pickup and catering', es: 'Para llevar y catering' },
    photo: 'restaurant',
    art: () => photo('restaurant'),
    app: l => ({
      title: { en: 'Order for pickup', es: 'Pide para llevar' }[l],
      side: '20 min',
      body: `<div class="a-items">${DISHES.map(([n, p], i) => `<div class="a-item"><i class="a-th">${photo(`dish-${i}`)}</i><span>${n[l]}<small>$${p}</small></span>${stepper(i, i === 0 ? 1 : 0, l, n[l])}</div>`).join('')}</div>`,
      cta: `${{ en: 'Order', es: 'Pedir' }[l]} <span data-out="total">$14</span>`,
      done: { en: 'Sent to the kitchen', es: 'Enviado a la cocina' }[l],
    }),
    site: {
      h: { en: 'Order straight from our kitchen.', es: 'Pide directo a nuestra cocina.' },
      p: { en: 'Pickup in 20 minutes, or let us cook for your next event.', es: 'Recoge en 20 minutos, o cocinamos para tu próximo evento.' },
      cta: { en: 'Order now', es: 'Pedir ahora' },
      done: { en: '20 minutes', es: '20 minutos' },
      nav: { en: ['Menu', 'Catering', 'Reserve'], es: ['Menú', 'Catering', 'Reservar'] },
    },
    runs: { en: 'Orders, catering, stock and payments', es: 'Pedidos, catering, inventario y cobros' },
    peers: 'Kitchen Grill Bistro Pizza Kitchen Café',
    desk: {
      kpi: { en: [['Direct orders today', '87'], ['Sales today', '$2,940'], ['Bookings today', '26']], es: [['Pedidos directos hoy', '87'], ['Ventas hoy', '$2,940'], ['Reservas hoy', '26']] },
      bars: [42, 38, 50, 62, 98, 90, 76], top: 87,
      rows: [
        [{ en: '2 bowls, 1 tart', es: '2 bowls, 1 tarta' }, 'Nina S., $36', { en: 'Ready', es: 'Listo' }, 'ok'],
        [{ en: 'Catering for 40', es: 'Catering para 40' }, 'Oak Dental, $760', { en: 'Quote approved', es: 'Cotización aprobada' }, 'ok'],
        [{ en: 'Grilled fish', es: 'Pescado a la plancha' }, 'Omar L., $19', { en: 'Cooking', es: 'En cocina' }, 'new'],
        [{ en: '3 fish, 1 bowl', es: '3 pescados, 1 bowl' }, 'Ana G., $71', { en: 'On the way', es: 'En camino' }, 'ok'],
      ],
    },
  },
  {
    id: 'other', // whoever is not on the list: a simple example with their name, and its button asks for a quote
    label: { en: 'Another business', es: 'Otro negocio' },
    sample: { en: 'Your business', es: 'Tu negocio' },
    kind: { en: 'Bookings and orders', es: 'Citas y pedidos' },
    photo: 'other',
    art: () => `${photo('other')}<b class="a-sign" data-name aria-hidden="true"></b>`,
    app: l => ({
      title: { en: 'Book online', es: 'Reserva en línea' }[l],
      side: { en: 'Open now', es: 'Abierto' }[l],
      body: `${pick('what', { en: ['Visit', 'Order', 'Quote'], es: ['Cita', 'Pedido', 'Precio'] }[l], 0)}${pick('day', DAYS[l].map((d, i) => `<small>${d}</small>${11 + i}`), 1)}
        <p class="a-note">${{ en: 'Yours does what you need.<br>Tell us and we quote it.', es: 'La tuya hace lo que necesites.<br>Cuéntanos y la cotizamos.' }[l]}</p>`,
      quote: { en: 'Get my quote', es: 'Pedir mi cotización' }[l],
    }),
    site: {
      h: { en: 'What you need, when you need it.', es: 'Lo que necesitas, cuando lo necesitas.' },
      p: { en: 'See our services, book online and pay without calling.', es: 'Mira nuestros servicios, reserva en línea y paga sin llamar.' },
      cta: { en: 'Book now', es: 'Reservar' },
      done: { en: 'Tue 10 AM', es: 'Mar 10 AM' },
      nav: { en: ['Services', 'About', 'Contact'], es: ['Servicios', 'Nosotros', 'Contacto'] },
    },
    runs: { en: 'Bookings, customers, messages and payments', es: 'Citas, clientes, mensajes y cobros' },
    peers: 'Studio Services Group Works Supply Co',
    desk: {
      kpi: { en: [['Requests this week', '46'], ['Visits today', '9'], ['To collect', '$3,480']], es: [['Solicitudes nuevas', '46'], ['Citas hoy', '9'], ['Por cobrar', '$3,480']] },
      bars: [52, 60, 48, 74, 92, 44, 20], all: 46,
      rows: [
        [{ en: 'New request', es: 'Solicitud nueva' }, 'Elena R., 9:10 AM', { en: 'To answer', es: 'Por responder' }, 'new'],
        [{ en: 'First visit', es: 'Primera cita' }, 'Marcus B., 11:00 AM', { en: 'Confirmed', es: 'Confirmada' }, 'ok'],
        [{ en: 'Invoice 1042', es: 'Factura 1042' }, 'Dana W., $480', { en: 'Paid', es: 'Pagada' }, 'ok'],
        [{ en: 'Quote', es: 'Cotización' }, 'Luis M., $1,250', { en: 'Approved', es: 'Aprobada' }, 'ok'],
      ],
    },
  },
];

/* ---------- Screens ---------- */

const TABS = [['home', { en: 'Home', es: 'Inicio' }], ['cal', { en: 'Calendar', es: 'Agenda' }], ['chat', { en: 'Messages', es: 'Mensajes' }], ['user', { en: 'Account', es: 'Cuenta' }]];

export function appScreen(ind, l) {
  const a = ind.app(l);
  return `<div class="scr t-${ind.id}" data-ind="${ind.id}">
    <div class="a-status" aria-hidden="true"><b>9:41</b><span>${icon('signal')}${icon('battery')}</span></div>
    <div class="a-top"><span class="a-ico" data-ini aria-hidden="true"></span><span class="a-id"><b data-name></b><small data-kind>${tr(ind.kind, l)}</small></span></div>
    <div class="a-art">${ind.art(l)}</div>
    <div class="a-head"><p class="a-title">${a.title}</p>${a.side ? `<b>${a.side}</b>` : ''}</div>${a.spec ? `
    <p class="a-spec">${a.spec.map(x => `<span>${x}</span>`).join('')}</p>` : ''}
    <div class="a-body">${a.body}</div>
    ${a.quote ? `<a class="a-cta" data-wa href="https://wa.me/18624405126" target="_blank" rel="noopener">${icon('wa')}${a.quote}</a>` : `<button type="button" class="a-cta" data-go><span class="go">${a.cta}</span><span class="ok">${icon('check')}${a.done}</span></button>`}
    <div class="a-view"></div>
    <div class="a-tabs">${TABS.map(([id, name], i) => `<button type="button" data-tab="${i}"${i ? '' : ' aria-current="true"'}${i === 2 ? ' class="dot"' : ''} aria-label="${name[l]}">${icon(id)}</button>`).join('')}</div>
  </div>`;
}

export function siteScreen(ind, l) {
  const s = ind.site;
  return `<div class="web t-${ind.id}">
    <div class="w-nav"><b data-name></b><span>${s.nav[l].map(x => `<i>${x}</i>`).join('')}</span></div>
    <div class="w-hero">${photo(ind.photo)}<div><p class="w-h">${s.h[l]}</p><p class="w-p">${s.p[l]}</p><button type="button" class="w-cta" data-cta aria-pressed="false"><span class="go">${s.cta[l]}</span><span class="ok">${icon('check')}${s.done[l]}</span></button></div></div>
  </div>`;
}

// Side menu of the software on a computer, in the colour of each business
const kpis = list => list.map(([k, v]) => `<p class="kpi"><span>${k}</span><b>${v}</b></p>`).join('');

// What one day of the chart is worth. The seven days always add up to the week.
export const dayFigure = (d, i) => {
  if (d.top) return String(Math.round((d.bars[i] / d.bars[4]) * d.top));
  const upTo = n => Math.round((d.bars.slice(0, n).reduce((a, b) => a + b, 0) / d.bars.reduce((a, b) => a + b)) * (d.all / (d.unit || 1)));
  return (d.say || String)((upTo(i + 1) - upTo(i)) * (d.unit || 1));
};
export const ownRows = (ind, l) => ind.desk.rows.map(([what, who, st, tone]) => [tr(what, l), tr(who, l), tr(st, l), tone]);
const SIDE = { en: ['Today', 'Calendar', 'Messages', 'Customers'], es: ['Hoy', 'Agenda', 'Mensajes', 'Clientes'] };

export function deskScreen(ind, l, rows = ownRows(ind, l), { at = 0, told = {}, day = -1 } = {}) {
  const d = ind.desk, es = l === 'es';
  const week = es ? 'LMMJVSD' : 'MTWTFSS';
  const n = Object.keys(told).length;
  const names = [...'0123456'].map(i => new Date(2027, 0, 11 + +i).toLocaleDateString(l, { weekday: 'long' }).replace(/^./, c => c.toUpperCase()));
  const top = day < 0 ? d.kpi[l] : [[names[day], dayFigure(d, day)], ...d.kpi[l].slice(1)];
  return `<div class="ops t-${ind.id}"><div class="o-nav"><i data-ini aria-hidden="true"></i>${['home', 'cal', 'chat', 'user'].map((x, i) => `<button type="button" data-at="${i}" aria-pressed="${i === at}" aria-label="${SIDE[l][i]}">${icon(x)}</button>`).join('')}</div>
    <div class="o-top"><b data-name></b><span>${n ? (es ? `${n} ${n > 1 ? 'avisos enviados' : 'aviso enviado'}` : `${n} ${n > 1 ? 'notices' : 'notice'} sent`) : SIDE[l][at]}</span></div>
    ${kpis(top)}
    <div class="o-week"><span>${es ? 'Por día' : 'By day'}</span><div class="o-bars">${d.bars.map((h, i) => `<button type="button" data-bar="${i}" style="--h:${h}%"${i === (day < 0 ? 4 : day) ? ' class="hi"' : ''} aria-pressed="${i === day}" aria-label="${names[i]}: ${dayFigure(d, i)}"><s aria-hidden="true">${week[i]}</s></button>`).join('')}</div></div>
    <ul class="o-rows">${rows.map(([what, who, st, tone]) => `<li><button type="button" data-tell="${what}" aria-pressed="${what in told}"><span><b>${what}</b><small>${who}</small></span><em class="${what in told ? 'told' : tone}">${what in told ? icon('check') + (es ? 'Avisado' : 'Notified') : st}</em></button></li>`).join('')}</ul>
  </div>`;
}

// The product they could sell: the accounts are other companies of their own industry
const STEMS = ['Maple', 'Summit', 'Oakview', 'Crown', 'Lakeside', 'Bluebird', 'Granite', 'Willow', 'Sterling'];
const PLANS = [[{ en: 'Basic', es: 'Básico' }, 99], ['Pro', 299], [{ en: 'Business', es: 'Empresa' }, 599]];
const TAKEN = [[1, 12], [1, 8], [2, 24], [0, 6], [1, 15], [0, 4]]; // plan and users of the accounts on show
export const openBooks = ind => {
  const kinds = ind.peers.split(' ');
  return { n: 48, sum: 14352, fresh: 5, just: -1, list: INDUSTRIES.filter(x => x !== ind && x.id !== 'other').slice(0, 6).map((x, i) => ({ c: x.id, name: `${STEMS[i]} ${kinds[i]}`, plan: TAKEN[i][0], users: TAKEN[i][1] })) };
};
export function addAccount(b, ind) {
  const k = b.n++ - 48, kinds = ind.peers.split(' ');
  b.fresh++; b.sum += PLANS[1][1]; b.just = 0;
  b.list = [{ c: b.list.at(-1).c, name: `${STEMS[6 + (k % 3)]} ${kinds[k % 6]}`, plan: 1, users: 3 }, ...b.list.slice(0, 5)];
}
export function changePlan(b, i) {
  const a = b.list[i], was = PLANS[a.plan][1];
  a.plan = (a.plan + 1) % 3; b.sum += PLANS[a.plan][1] - was; b.just = i;
}

export function platformScreen(ind, l, b = openBooks(ind)) {
  const es = l === 'es';
  return `<div class="plat t-${ind.id}">
    <div class="o-top"><b data-name></b><button type="button" data-new>${icon('plus')}${es ? 'Nueva cuenta' : 'New account'}</button></div>
    <div class="p-kpi">${kpis(es ? [['Cuentas', b.n], ['Ingresos al mes', money(b.sum)], ['Nuevas', b.fresh]] : [['Accounts', b.n], ['Monthly revenue', money(b.sum)], ['New', b.fresh]])}</div>
    <div class="p-grid">${b.list.map((x, i) => `<button type="button" data-acc="${i}" class="t-${x.c}${i === b.just ? ' just' : ''}"><i>${x.name.replace(/(\w)\w* (.).*/, '$1$2')}</i><span><b>${x.name}</b><small>${tr(PLANS[x.plan][0], l)}, ${x.users} ${es ? 'usuarios' : 'users'}</small></span></button>`).join('')}</div>
  </div>`;
}

/* ---------- Live behaviour: read the controls, write the outputs ---------- */

export function updateApp(scr, lang) {
  const out = (k, v) => { const e = scr.querySelector(`[data-out="${k}"]`); if (e) e.textContent = v; };
  const on = g => [...scr.querySelectorAll(`[data-group="${g}"] [data-pick]`)].findIndex(b => b.getAttribute('aria-pressed') === 'true');
  const qty = () => [...scr.querySelectorAll('[data-qty]')].map(b => +b.textContent);
  const range = scr.querySelector('[data-range]');
  if (range) scr.style.setProperty('--fill', `${((range.value - range.min) / (range.max - range.min)) * 100}%`);
  switch (scr.dataset.ind) {
    case 'contractor': {
      const kind = on('roof');
      out('size', `${(+range.value).toLocaleString('en-US')}\u00a0sq\u00a0ft`);
      out('total', money(range.value * ROOFS[kind][1]));
      scr.querySelectorAll('.a-art .ph').forEach((p, i) => p.classList.toggle('on', i === kind));
      break;
    }
    case 'broker': {
      const down = (HOME.price * range.value) / 100;
      out('down', `${range.value}%, ${money(down)}`);
      out('total', money(monthly(HOME.price, down, HOME.months, HOME.rate)));
      break;
    }
    case 'dealer': out('total', money(monthly(CAR.price, CAR.down, TERMS[on('term')]))); break;
    case 'clinic': out('slot', `${DAYS[lang][on('day')]} ${11 + on('day')}, ${TIMES[on('time')]}`); break;
    case 'restaurant': {
      const sum = qty().reduce((s, q, i) => s + q * DISHES[i][1], 0);
      out('total', money(sum));
      scr.querySelector('.a-cta').disabled = !sum;
      break;
    }
    case 'legal': out('left', left(scr.querySelectorAll('[data-check][aria-pressed="false"]').length, lang)); break;
    case 'logistics': {
      const n = scr.querySelectorAll('[data-check][aria-pressed="true"]').length;
      out('count', `${n} / ${STOPS.length}`);
      scr.style.setProperty('--go', ALONG[n]);
      break;
    }
  }
}
