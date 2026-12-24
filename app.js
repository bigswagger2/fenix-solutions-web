(()=>{'use strict';
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const tr = (v, lang) => (typeof v === 'string' ? v : v[lang]);
const icon = id => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
const monthly = (price, down, months, apr = 0.079) => {
const r = apr / 12;
return ((price - down) * r) / (1 - (1 + r) ** -months);
};
const photo = (id, cls = ' on', late = '') => `<img class="ph${cls}" data-ph="${id}"${late} alt="" decoding="async" draggable="false">`;
const gallery = (id, l) => `<div class="a-reel">${photo(id)}${photo(`${id}-1`, ' on', ' data-late')}${photo(`${id}-2`, ' on', ' data-late')}</div><span class="a-cnt" aria-hidden="true">1 / 3</span><button type="button" class="a-next" data-next aria-label="${l === 'es' ? 'Siguiente foto' : 'Next photo'}">${icon('next')}</button><button type="button" class="a-fav" data-fav aria-pressed="false" aria-label="${l === 'es' ? 'Guardar' : 'Save'}">${icon('heart')}</button>`;
const INK = 'M10 47C17 26 30 5 37 9c6 4-9 31-18 39-6 5-8-1 1-11C31 25 45 21 46 27c1 6-10 16-6 19 5 3 12-13 19-16 5-2 0 12 4 14 6 2 10-12 17-14 5-1-1 12 4 13 8 1 13-18 21-30 4-6 9-3 5 8-4 12-11 23-5 26 8 3 17-13 26-15 6-1 1 11 7 11 10 0 19-13 40-15 17-1 31 2 44-3';
const sheet = l => `<div class="sheet" aria-hidden="true"><b>${{ en: 'Engagement letter', es: 'Carta de servicios' }[l]}</b>
<p>${{ en: 'I accept the services and fees described in this letter.', es: 'Acepto los servicios y honorarios descritos en esta carta.' }[l]}</p>
<div class="sig"><svg viewBox="0 0 224 58"><path class="ink" pathLength="1" d="${INK}"/></svg></div>
<p class="sig-l"><span>${{ en: 'Client signature', es: 'Firma del cliente' }[l]}</span><span>${{ en: 'Today', es: 'Hoy' }[l]}</span></p></div>`;
const WAY = 'M248 678L489 640Q504 638 502 622L474 446Q472 430 487 428L841 372Q857 369 854 354L826 178Q824 162 840 159L946 142.6';
const route = `<svg class="way" viewBox="0 0 1200 804" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${['way-c', 'way-l', 'way-d'].map(c => `<path class="${c}" pathLength="1" d="${WAY}"/>`).join('')}${[[499, 603], [761, 385], [946, 143]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20"/>`).join('')}<path class="way-h" pathLength="1" d="${WAY}"/><path class="way-t" pathLength="1" d="${WAY}"/></svg>`;
const pick = (group, items, on) => `<div class="a-pick" data-group="${group}">${items.map((x, i) => `<button type="button" data-pick="${i}" aria-pressed="${i === on}">${x}</button>`).join('')}</div>`;
const stepper = (i, q, lang, what) => `<span class="a-step"><button type="button" data-step="-1" data-row="${i}" aria-label="${lang === 'es' ? 'Quitar' : 'Remove'} ${what}">${icon('minus')}</button><b data-qty="${i}">${q}</b><button type="button" data-step="1" data-row="${i}" aria-label="${lang === 'es' ? 'Agregar' : 'Add'} ${what}">${icon('plus')}</button></span>`;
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
const INDUSTRIES = [
{
id: 'broker',
label: { en: 'Broker or real estate', es: 'Broker o real estate' },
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
const TABS = [['home', { en: 'Home', es: 'Inicio' }], ['cal', { en: 'Calendar', es: 'Agenda' }], ['chat', { en: 'Messages', es: 'Mensajes' }], ['user', { en: 'Account', es: 'Cuenta' }]];
function appScreen(ind, l) {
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
function siteScreen(ind, l) {
const s = ind.site;
return `<div class="web t-${ind.id}">
<div class="w-nav"><b data-name></b><span>${s.nav[l].map(x => `<i>${x}</i>`).join('')}</span></div>
<div class="w-hero">${photo(ind.photo)}<div><p class="w-h">${s.h[l]}</p><p class="w-p">${s.p[l]}</p><button type="button" class="w-cta" data-cta aria-pressed="false"><span class="go">${s.cta[l]}</span><span class="ok">${icon('check')}${s.done[l]}</span></button></div></div>
</div>`;
}
const kpis = list => list.map(([k, v]) => `<p class="kpi"><span>${k}</span><b>${v}</b></p>`).join('');
const dayFigure = (d, i) => {
if (d.top) return String(Math.round((d.bars[i] / d.bars[4]) * d.top));
const upTo = n => Math.round((d.bars.slice(0, n).reduce((a, b) => a + b, 0) / d.bars.reduce((a, b) => a + b)) * (d.all / (d.unit || 1)));
return (d.say || String)((upTo(i + 1) - upTo(i)) * (d.unit || 1));
};
const ownRows = (ind, l) => ind.desk.rows.map(([what, who, st, tone]) => [tr(what, l), tr(who, l), tr(st, l), tone]);
const SIDE = { en: ['Today', 'Calendar', 'Messages', 'Customers'], es: ['Hoy', 'Agenda', 'Mensajes', 'Clientes'] };
function deskScreen(ind, l, rows = ownRows(ind, l), { at = 0, told = {}, day = -1 } = {}) {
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
const STEMS = ['Maple', 'Summit', 'Oakview', 'Crown', 'Lakeside', 'Bluebird', 'Granite', 'Willow', 'Sterling'];
const PLANS = [[{ en: 'Basic', es: 'Básico' }, 99], ['Pro', 299], [{ en: 'Business', es: 'Empresa' }, 599]];
const TAKEN = [[1, 12], [1, 8], [2, 24], [0, 6], [1, 15], [0, 4]]; // plan and users of the accounts on show
const openBooks = ind => {
const kinds = ind.peers.split(' ');
return { n: 48, sum: 14352, fresh: 5, just: -1, list: INDUSTRIES.filter(x => x !== ind && x.id !== 'other').slice(0, 6).map((x, i) => ({ c: x.id, name: `${STEMS[i]} ${kinds[i]}`, plan: TAKEN[i][0], users: TAKEN[i][1] })) };
};
function addAccount(b, ind) {
const k = b.n++ - 48, kinds = ind.peers.split(' ');
b.fresh++; b.sum += PLANS[1][1]; b.just = 0;
b.list = [{ c: b.list.at(-1).c, name: `${STEMS[6 + (k % 3)]} ${kinds[k % 6]}`, plan: 1, users: 3 }, ...b.list.slice(0, 5)];
}
function changePlan(b, i) {
const a = b.list[i], was = PLANS[a.plan][1];
a.plan = (a.plan + 1) % 3; b.sum += PLANS[a.plan][1] - was; b.just = i;
}
function platformScreen(ind, l, b = openBooks(ind)) {
const es = l === 'es';
return `<div class="plat t-${ind.id}">
<div class="o-top"><b data-name></b><button type="button" data-new>${icon('plus')}${es ? 'Nueva cuenta' : 'New account'}</button></div>
<div class="p-kpi">${kpis(es ? [['Cuentas', b.n], ['Ingresos al mes', money(b.sum)], ['Nuevas', b.fresh]] : [['Accounts', b.n], ['Monthly revenue', money(b.sum)], ['New', b.fresh]])}</div>
<div class="p-grid">${b.list.map((x, i) => `<button type="button" data-acc="${i}" class="t-${x.c}${i === b.just ? ' just' : ''}"><i>${x.name.replace(/(\w)\w* (.).*/, '$1$2')}</i><span><b>${x.name}</b><small>${tr(PLANS[x.plan][0], l)}, ${x.users} ${es ? 'usuarios' : 'users'}</small></span></button>`).join('')}</div>
</div>`;
}
function updateApp(scr, lang) {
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
const NOW = -1, PICKED = -2; // days of the new entry: today, or the day chosen on the first screen
const LIFE = {
broker: {
cal: [['Your showings', 'Tus visitas'], [NOW, 0, '142 Maple Ave', ['4:30 PM, your agent', '4:30 PM, con agente']],
[2, 13, '38 Oak Court', ['4:00 PM, 3 bd', '4:00 PM, 3 hab'], 1], [4, 15, '17 Mill Street', ['11:00 AM, 4 bd', '11:00 AM, 4 hab']],
[0, 18, ['Sign the offer', 'Firmar la oferta'], ['9:30 AM, online', '9:30 AM, en línea']], [2, 20, ['Home inspection', 'Inspección'], '10:00 AM, 38 Oak Court']],
chat: [['Your agent', 'Tu agente'], ['Hi. Would you like to see 142 Maple Ave this week?', 'Hola. ¿Quieres ver 142 Maple Ave esta semana?'],
[['Is it still available?', '¿Sigue disponible?'], ['Yes. It already has two showings, so I would go this week.', 'Sí. Ya tiene dos visitas, yo iría esta semana.']],
[['What would I pay a month?', '¿Cuánto pagaría al mes?'], ['With {cash} down, {total} a month.', 'Con {cash} de inicial, {total} al mes.']],
[['I want to make an offer', 'Quiero hacer una oferta'], ['Great. I will prepare it and you can sign it right here.', 'Perfecto. La preparo y la firmas aquí mismo.']]],
me: [[['Pre-approval', 'Preaprobado'], '$1.1M'], [['Saved homes', 'Guardadas'], '{saved}'],
[['Price drops', 'Bajas de precio'], 1], [['New homes nearby', 'Casas nuevas cerca'], 1], [['Showing reminders', 'Recordar mis visitas']], [['Share with family', 'Compartir en familia']]],
},
dealer: {
cal: [['Your appointments', 'Tus citas'], [NOW, 0, ['Test drive', 'Prueba de manejo'], ['5:30 PM, sport sedan', '5:30 PM, sedán Sport']],
[2, 13, ['Trade-in value', 'Avalúo del usado'], '10:00 AM, 20 min', 1], [3, 14, ['Paperwork', 'Firma de papeles'], ['2:30 PM, online', '2:30 PM, en línea']],
[5, 16, ['Pick up your car', 'Entrega del carro'], ['11:00 AM, all set', '11:00 AM, todo listo']], [1, 19, ['First service', 'Primer servicio'], ['9:00 AM, included', '9:00 AM, incluido']]],
chat: [['Sales', 'Ventas'], ['Hi. The sport sedan is here. What would you like to know?', 'Hola. El sedán Sport está aquí. ¿Qué quieres saber?'],
[['Do you take my car?', '¿Reciben mi carro?'], ['Yes. Send three photos and you get a value today.', 'Sí. Mándame tres fotos y hoy te doy un valor.']],
[['How much a month?', '¿Cuánto queda al mes?'], ['{total} a month for {term} months, with $4,000 down.', '{total} al mes a {term} meses, con $4,000 de inicial.']],
[['Can I see its history?', '¿Puedo ver su historial?'], ['Yes. One owner, no accidents and a clean title.', 'Sí. Un solo dueño, sin accidentes y título limpio.']]],
me: [[['Your trade-in', 'Tu usado'], '$14,200'], [['Saved cars', 'Guardados'], '{saved}'],
[['Price drops', 'Bajas de precio'], 1], [['New arrivals', 'Recién llegados'], 1], [['Service reminders', 'Avisos de servicio']], [['Offers by text', 'Ofertas por mensaje']]],
},
contractor: {
cal: [['Your project', 'Tu obra'], [3, 14, ['Roof inspection', 'Inspección'], '{roof}, {size}'],
[0, 18, ['Materials arrive', 'Llega el material'], ['8:00 AM, driveway', '8:00 AM, a tu casa']], [1, 19, ['Installation', 'Instalación'], ['7:30 AM, crew of 5', '7:30 AM, 5 personas']],
[2, 20, ['Final walkthrough', 'Revisión final'], ['3:00 PM, with you', '3:00 PM, contigo']], [4, 22, ['Your warranty', 'Tu garantía'], ['Signed, by email', 'Firmada, a tu correo']]],
chat: [['Your crew', 'Tu equipo de obra'], ['Hi. What would you like to know about your roof?', 'Hola. ¿Qué quieres saber de tu techo?'],
[['How long does it take?', '¿Cuánto tarda?'], ['About two days, and we clean up every evening.', 'Unos dos días, y limpiamos cada tarde.']],
[['How much is this one?', '¿Cuánto cuesta este?'], ['{roof}, {size}: {total} with labor.', '{roof}, {size}: {total} con mano de obra.']],
[['Is there a warranty?', '¿Tiene garantía?'], ['Yes, in writing. Ten years on labor.', 'Sí, por escrito. Diez años en mano de obra.']]],
me: [[['Estimate', 'Tu estimado'], '{total}'], [['Job photos', 'Fotos'], '12'],
[['Daily photos', 'Fotos cada día'], 1], [['Arrival alerts', 'Avisar al llegar'], 1], [['Pay in stages', 'Pagar por etapas']], [['Weather delays', 'Retrasos por clima'], 1]],
},
clinic: {
cal: [['Your appointments', 'Tus citas'], [PICKED, 0, ['Facial consult', 'Consulta facial'], '{time}, 45 min'],
[2, 20, ['Laser session', 'Sesión láser'], '10:00 AM, 30 min', 1], [2, 27, ['Follow-up', 'Seguimiento'], '4:00 PM, 15 min'], [4, 29, ['Skin peel', 'Peeling'], '1:30 PM, 45 min'], [2, 3, ['Skin check', 'Revisión de piel'], '11:00 AM, 20 min']],
chat: [['Front desk', 'Recepción'], ['Hi. Any questions before your visit?', 'Hola. ¿Alguna duda antes de tu cita?'],
[['How do I prepare?', '¿Cómo me preparo?'], ['Come without makeup and arrive ten minutes early.', 'Ven sin maquillaje y llega diez minutos antes.']],
[['Can I change the time?', '¿Puedo cambiar la hora?'], ['Of course. It is set for {slot}, and you can change it in Home.', 'Claro. Está para {slot} y la cambias en Inicio.']],
[['Where do I park?', '¿Dónde me estaciono?'], ['Behind the building, free for patients.', 'Detrás del edificio, gratis para pacientes.']]],
me: [[['Health form', 'Ficha médica'], ['Done', 'Lista']], [['Visits', 'Visitas'], '6'],
[['Day-before reminder', 'Avisar un día antes'], 1], [['Care tips', 'Consejos de cuidado'], 1], [['Special offers', 'Promociones']], [['Save my card', 'Guardar mi tarjeta'], 1]],
},
legal: {
cal: [['Key dates', 'Fechas clave'], [NOW, 0, ['Engagement letter', 'Carta de servicios'], ['Signed by you', 'Firmada por ti']],
[3, 14, ['Video call', 'Videollamada'], '11:00 AM, 30 min', 1], [0, 18, ['Your documents', 'Tus documentos'], ['{papers} received', '{papers} recibidos']],
[4, 29, ['Final review', 'Revisión final'], ['Before 5:00 PM', 'Antes de las 5 PM']], [0, 1, ['Case filed', 'Caso presentado'], ['Proof in your portal', 'Comprobante aquí']]],
chat: [['Your legal team', 'Tu equipo legal'], ['Hi. Your case is open. How can we help?', 'Hola. Tu caso está abierto. ¿En qué te ayudo?'],
[['What am I missing?', '¿Qué me falta?'], ['I checked your case: {left}.', 'Revisé tu caso: {left}.']],
[['When will it be ready?', '¿Cuándo estará listo?'], ['Five business days after you sign.', 'Cinco días hábiles después de tu firma.']],
[['Can I pay in two parts?', '¿Puedo pagar en dos partes?'], ['Yes. Half today and half when it is filed.', 'Sí. La mitad hoy y la mitad al presentarla.']]],
me: [[['Documents', 'Documentos'], '{papers}'], [['Balance', 'Saldo'], '$600'],
[['Case updates', 'Avances del caso'], 1], [['Deadline reminders', 'Fechas límite'], 1], [['Copy my accountant', 'Copia a mi contador']], [['Open with Face ID', 'Entrar con Face ID'], 1]],
},
logistics: {
cal: [['Next loads', 'Próximas cargas'], [NOW, 0, '{stop}', ['Delivered', 'Entregado']],
[2, 13, ['Pickup', 'Recogida'], '7:00 AM, 12 pallets', 1], [3, 14, ['Route 7', 'Ruta 7'], ['8:15 AM, 6 stops', '8:15 AM, 6 paradas']],
[4, 15, ['Oil change', 'Cambio de aceite'], ['4:00 PM, truck 12', '4:00 PM, camión 12']], [0, 18, ['Route 2', 'Ruta 2'], ['7:45 AM, 9 stops', '7:45 AM, 9 paradas']]],
chat: [['Dispatch', 'Despacho'], ['How is route 4 going?', '¿Cómo va la ruta 4?'],
[['Running ten minutes late', 'Voy diez minutos tarde'], ['Got it. The customer already has the new time.', 'Recibido. El cliente ya tiene la hora nueva.']],
[['What is my next stop?', '¿Qué parada sigue?'], '{next}'],
[['Nobody is at the door', 'No hay nadie en la puerta'], ['Take a photo of the delivery and continue.', 'Toma una foto de la entrega y sigue.']]],
me: [[['Deliveries', 'Entregas'], '38'], [['On time', 'A tiempo'], '97%'],
[['Live location', 'Ubicación en vivo'], 1], [['Photo on delivery', 'Foto en cada entrega'], 1], [['Avoid tolls', 'Evitar peajes']], [['Break reminders', 'Avisos de descanso'], 1]],
},
restaurant: {
cal: [['Your orders', 'Tus pedidos'], [NOW, 0, ['Pickup order', 'Para llevar'], ['{total}, in 20 min', '{total}, en 20 min']],
[4, 15, ['Table for 4', 'Mesa para 4'], ['7:30 PM, patio', '7:30 PM, terraza'], 1], [5, 16, ['Catering for 40', 'Catering para 40'], ['1:00 PM, delivered', '1:00 PM, a domicilio']],
[0, 18, ['Lunch for 12', 'Almuerzo para 12'], ['12:30 PM, weekly', '12:30 PM, cada lunes']], [2, 20, ['Birthday table', 'Mesa de cumpleaños'], ['8:00 PM, 10 people', '8:00 PM, 10 personas']]],
chat: [['The kitchen', 'La cocina'], ['Hi. What can we make for you?', 'Hola. ¿Qué te preparamos?'],
[['Anything gluten free?', '¿Tienen algo sin gluten?'], ['Yes, the house bowl and the grilled fish.', 'Sí, el bowl fresco y el pescado.']],
[['Do you cater events?', '¿Hacen catering?'], ['Yes, from ten people. Send us the date.', 'Sí, desde diez personas. Mándanos la fecha.']],
[['How long will my order take?', '¿Cuánto tarda mi pedido?'], ['Twenty minutes. We let you know when it is ready.', 'Veinte minutos. Te avisamos cuando esté listo.']]],
me: [[['Points', 'Puntos'], '240'], [['Orders', 'Pedidos'], '12'],
[['Order alerts', 'Avisos del pedido'], 1], [['No cutlery', 'Sin cubiertos'], 1], [['Repeat on Fridays', 'Repetir los viernes']], [['Save my card', 'Guardar mi tarjeta'], 1]],
},
other: {
cal: [['Your bookings', 'Tus reservas'], [PICKED, 0, '{what}', ['10:00 AM, 30 min', '10:00 AM, 30 min']],
[2, 13, ['First visit', 'Primera cita'], '11:00 AM, 45 min', 1], [4, 15, ['Follow-up', 'Seguimiento'], '3:00 PM, 20 min'], [0, 18, ['Delivery', 'Entrega'], ['9:00 AM, all set', '9:00 AM, todo listo']], [2, 20, ['Short call', 'Llamada corta'], '10:30 AM, 10 min']],
chat: [['Our team', 'Nuestro equipo'], ['Hi. How can we help?', 'Hola. ¿En qué te ayudamos?'],
[['Are you open today?', '¿Abren hoy?'], ['Yes, until 6 PM. You can book right here.', 'Sí, hasta las 6 PM. Puedes reservar aquí mismo.']],
[['How much is it?', '¿Cuánto cuesta?'], ['Tell us what you need and you get a price today.', 'Dinos qué necesitas y hoy te damos el precio.']],
[['Can I pay online?', '¿Puedo pagar en línea?'], ['Yes, by card, right from the app.', 'Sí, con tarjeta, desde la app.']]],
me: [[['Visits', 'Visitas'], '4'], [['Points', 'Puntos'], '120'],
[['Reminders', 'Recordatorios'], 1], [['News', 'Novedades'], 1], [['Special offers', 'Promociones']], [['Save my card', 'Guardar mi tarjeta'], 1]],
},
};
const WEEK = [['Mon', 'Lun'], ['Tue', 'Mar'], ['Wed', 'Mié'], ['Thu', 'Jue'], ['Fri', 'Vie'], ['Sat', 'Sáb']];
const say = (x, l, read) => (typeof x === 'string' ? x : x[l === 'es' ? 1 : 0]).replace(/\{(\w+)\}/g, (_, k) => read(k));
const tick = `<i class="tick">${icon('check')}</i>`;
function reader(scr, l) {
const out = k => scr.querySelector(`[data-out="${k}"]`)?.textContent || '';
const chosen = g => scr.querySelector(`[data-group="${g}"] [aria-pressed="true"]`);
const checks = [...scr.querySelectorAll('[data-check]')];
const done = checks.filter(c => c.getAttribute('aria-pressed') === 'true').length;
const next = checks.find(c => c.getAttribute('aria-pressed') !== 'true');
const last = checks.filter(c => c !== next && c.getAttribute('aria-pressed') === 'true').pop();
const extra = {
go: () => scr.querySelector('.a-cta .go')?.textContent || { en: 'New booking', es: 'Nueva reserva' }[l],
what: () => chosen('what').textContent,
cash: () => out('down').split(', ')[1],
term: () => chosen('term').textContent.split(' ')[0],
roof: () => chosen('roof').textContent,
time: () => { const t = chosen('time').textContent; return `${t} ${t[4] ? 'AM' : 'PM'}`; },
left: () => out('left').replace(/^./, c => c.toLowerCase()),
papers: () => `${done} / ${checks.length}`,
stop: () => last.querySelector('b').textContent,
next: () => (next ? `${next.querySelector('b').textContent}, ${next.querySelector('.n').textContent}. ${l === 'es' ? 'El cliente ya sabe que vas.' : 'The customer knows you are coming.'}` : { en: 'None. Route 4 is complete.', es: 'Ninguna. La ruta 4 está completa.' }[l]),
saved: () => String(2 + (scr.querySelector('[data-fav]')?.getAttribute('aria-pressed') === 'true')),
day: () => chosen('day').childNodes[0].textContent,
date: () => chosen('day').childNodes[1].textContent,
};
return k => (extra[k] ? extra[k]() : out(k));
}
const block = (d, n, l, read) => {
const day = d === NOW ? { en: 'Today', es: 'Hoy' }[l] : d === PICKED ? read('day') : say(WEEK[d], l);
return `<span class="v-day"><small>${day}</small>${d === NOW ? icon('clock') : d === PICKED ? read('date') : n}</span>`;
};
const entry = ([d, n, what, when, on], i, l, read, cls = '') => `<button type="button" class="v-row${cls}" ${cls ? 'data-go' : `data-set="${i}"`} aria-pressed="${!!on}">${block(d, n, l, read)}<span class="v-what"><b>${say(what, l, read)}</b><small>${say(when, l, read)}</small></span>${tick}</button>`;
function agenda(id, l, memo, read) {
const [title, fresh, ...rows] = LIFE[id].cal;
return `<p class="v-h">${say(title, l)}</p>${memo.did ? entry([...fresh, 1], 0, l, read, ' v-new')
: `<button type="button" class="v-row v-add" data-go><span class="v-day">${icon('plus')}</span><span class="v-what"><b>${read('go')}</b></span></button>`}
${rows.map((r, i) => entry(i in memo.set ? [...r.slice(0, 4), memo.set[i]] : r, i, l, read)).join('')}`;
}
function messages(id, l, memo, read) {
const [who, hello, ...pairs] = LIFE[id].chat;
const talk = memo.said.map(i => `<p class="me">${say(pairs[i][0], l)}</p><p>${say(pairs[i][1], l, read)}</p>`).join('');
return `<p class="v-h">${say(who, l)}<small>${l === 'es' ? 'Responde al instante, día y noche' : 'Answers right away, day and night'}</small></p>
<div class="v-talk" aria-live="polite"><p>${say(hello, l)}</p>${talk}</div>
<div class="v-ask">${pairs.map(([q], i) => (memo.said.includes(i) ? '' : `<button type="button" data-ask="${i}">${say(q, l)}</button>`)).join('')}</div>`;
}
const answer = (id, i, l, read) => LIFE[id].chat[i + 2].map(x => say(x, l, read));
function account(id, l, memo, read) {
const me = LIFE[id].me;
return `<p class="v-h">${l === 'es' ? 'Tu cuenta' : 'Your account'}</p>
<div class="v-figs">${me.slice(0, 2).map(([k, v]) => `<p><small>${say(k, l)}</small><b>${say(v, l, read)}</b></p>`).join('')}</div>
${me.slice(2).map(([k, on], i) => `<button type="button" class="v-sw" role="switch" data-flip="${i}" aria-checked="${!!(i in memo.flip ? memo.flip[i] : on)}"><b>${say(k, l)}</b><i></i></button>`).join('')}`;
}
const standing = (on, l) => (on ? [{ en: 'Confirmed', es: 'Listo' }[l], 'ok'] : [{ en: 'To confirm', es: 'Por confirmar' }[l], 'new']);
function teamRows(ind, l, memo, read) {
const { at } = memo;
const { cal, chat } = LIFE[ind.id];
const own = ownRows(ind, l);
const fresh = memo.did ? [[say(cal[1][2], l, read), { en: 'From the phone', es: 'Desde el teléfono' }[l], { en: 'Just in', es: 'Acaba de llegar' }[l], 'new']] : [];
const people = own.map(r => r[1].split(', '));
if (at === 1) return [...fresh, ...cal.slice(2).map(([d, n, what, when, on], i) => [say(what, l), `${say(WEEK[d], l)} ${n}, ${say(when, l, read)}`, ...standing(i in memo.set ? memo.set[i] : on, l)])].slice(0, 4);
if (at === 2) return chat.slice(2).map(([q], i) => [say(q, l), people[i][0], ...(i < 2 ? [{ en: 'Answered', es: 'Respondido' }[l], 'ok'] : [{ en: 'New', es: 'Nuevo' }[l], 'new'])]);
if (at === 3) return own.map((r, i) => [people[i][0], r[0], people[i][1], 'ok']);
return [...fresh, ...own].slice(0, 4);
}
const BOX = [340, 620];                       // half the canvas
const ACROSS = 261.12, DOWN = 535.9, ROUND = 94.72, METAL = 21; // half the phone, its corner and how thick the frame is
const BEND = ROUND - METAL / 2, FOOT = ACROSS - ROUND, ARC = BEND * Math.PI / 2, FLANK = 2 * (DOWN - ROUND);
const HALF = 2 * (FOOT + ARC) + FLANK;        // along the metal, from the middle of the foot to the middle of the top
function point(u) {
const y = DOWN - ROUND;
if (u < FOOT) return [u, y + BEND, 0, 1];
if (u < FOOT + ARC) { const f = (u - FOOT) / BEND; return [FOOT + BEND * Math.sin(f), y + BEND * Math.cos(f), Math.sin(f), Math.cos(f)]; }
if (u < FOOT + ARC + FLANK) return [FOOT + BEND, y - (u - FOOT - ARC), 1, 0];
if (u < HALF - FOOT) { const f = (HALF - FOOT - u) / BEND; return [FOOT + BEND * Math.sin(f), -y - BEND * Math.cos(f), Math.sin(f), -Math.cos(f)]; }
return [Math.max(0, HALF - u), -y - BEND, 0, -1];
}
const SPAN = 256, SEED = 64;
const GRAIN_F = `precision highp float;
uniform sampler2D seed;
float at(vec2 c,float n,vec2 o){return texture2D(seed,(mod(c,n)+o+.5)/${SEED}.).r;}
float cloud(vec2 q,float n,vec2 o){vec2 c=floor(q*n),f=fract(q*n);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(at(c,n,o),at(c+vec2(1,0),n,o),f.x),mix(at(c+vec2(0,1),n,o),at(c+vec2(1,1),n,o),f.x),f.y);}
float sum(vec2 q,vec2 o){return cloud(q,8.,o)*.53+cloud(q,16.,o+vec2(9,3))*.28+cloud(q,32.,o+vec2(21,17))*.19;}
float push(vec2 q){return cloud(q,8.,vec2(31,5))*.70+cloud(q,16.,vec2(12,40))*.30;}
void main(){
vec2 q=gl_FragCoord.xy/${SPAN}.;const float e=1./${SPAN}.;
float x=(push(q+vec2(0,e))-push(q-vec2(0,e)))*8.,y=(push(q-vec2(e,0))-push(q+vec2(e,0)))*8.;
gl_FragColor=vec4(clamp((vec2(sum(q,vec2(0)),sum(q,vec2(37,23)))-.5)*1.7+.5,0.,1.),clamp(vec2(x,y)+.5,0.,1.));
}`;
const FLAT = 'attribute vec3 a;void main(){gl_Position=vec4(a.xy,0.,1.);}';
const METAL_W = 14, LIGHT = [78, 420, 88];           // half the ribbon of the metal, and how far the light goes: to each side, behind the head and ahead of it
const RIBBON = `attribute vec3 a;uniform vec4 lens;void main(){gl_Position=vec4(a.x*lens.x+lens.y,a.y*lens.z+lens.w,0.,1.);}`;
const BOXED = `attribute vec3 a;uniform vec4 lens,box;void main(){vec2 p=mix(box.xy,box.zw,a.xy);gl_Position=vec4(a.z*p.x*lens.x+lens.y,p.y*lens.z+lens.w,0.,1.);}`;
const PLACE = `precision highp float;
uniform float h,on,time;uniform vec3 at,size;uniform sampler2D grain;
const float R=${ROUND.toFixed(3)},B=${BEND.toFixed(3)},W=${(METAL / 2).toFixed(3)},A=${ARC.toFixed(3)};
float d,u,s,back,w,way;                              // way: the same as u, but it grows from the left side to the right one, so that nothing jumps in the middle
vec2 here(){return vec2(gl_FragCoord.x-at.x,at.y-gl_FragCoord.y)/at.z;}
void find(vec2 p){
vec2 q=abs(p)-size.xy+R;float F=size.x-R,V=size.y-R,H=2.*(F+A+V),x=sqrt(p.x*p.x+30.),low=step(0.,p.y);
if(min(q.x,q.y)>0.){d=length(q)-B;u=F+B*atan(q.x,q.y);u=mix(H-u,u,low);}
else if(q.x>q.y){d=q.x-B;u=F+A+V-p.y;}
else{d=q.y-B;u=mix(H-x,x,low);}
s=h-u;back=max(s,0.);w=W*(1.-exp(-(back+3.4)/46.))*step(0.,s);
way=(x>abs(p.x)&&q.y>=q.x&&min(q.x,q.y)<=0.?mix(H-abs(p.x),abs(p.x),low):u)*sign(p.x)/(2.*H);
}`;
const FINE = 1.4, SIM = [Math.round(2 * BOX[0] / FINE), Math.round(2 * BOX[1] / FINE)], STEP = 1 / 60;
const AIR_F = `${PLACE}
uniform sampler2D fire;uniform float beat,gust;
void main(){
vec2 p=here();find(p);
vec4 a=texture2D(grain,vec2(p.x*.0021,p.y*.0012+time*.29)),b=texture2D(grain,vec2(p.x*.0050+.37,p.y*.0021+time*.66));
float up=step(abs(p.y),size.y-R)*step(size.x-R,abs(p.x));
vec2 v=vec2((a.z-.5)*(205.+110.*gust)+(b.z-.5)*(110.+40.*gust)+(a.x-.5)*210.*(1.-up)-sign(p.x)*clamp(d,-46.,46.)*(3.4-1.1*gust)*up,(a.w-.5)*150.+(b.w-.5)*150.-380.);
vec2 q=p-v*beat;
vec2 c=vec2(q.x/${2 * BOX[0]}.+.5,.5-q.y/${2 * BOX[1]}.),e=vec2(.9/${SIM[0]}.,.5/${SIM[1]}.);
float t=.5*(texture2D(fire,c+e).r+texture2D(fire,c-e).r); // it spreads a little, so a thread too thin to be a flame goes out by itself
t-=beat*(1.2+2.2*b.x+3.6*(1.-t)*(1.-t)*(1.-t)+7.*smoothstep(110.,300.,back)); // and what is left behind dies soon
float lick=texture2D(grain,vec2(way*15.,time*.27)).y,fast=texture2D(grain,vec2(way*50.,time*.62+.3)).x;
float wide=2.6+w*.46,feed=exp(-back/130.)*smoothstep(.22,.74,lick*.7+fast*.3+.22*exp(-back/46.))*smoothstep(-6.,10.,s)*exp(-d*d/(2.*wide*wide));
t=max(t,0.)+on*beat*(27.*feed+30.*exp(-(s*s+d*d)/62.));
gl_FragColor=vec4(min(t,1.),0.,0.,1.);
}`;
const FLAME_F = `${PLACE}
uniform sampler2D fire;uniform float roof;
void main(){
vec2 p=here();
vec4 g=texture2D(grain,vec2(p.x*.0078,p.y*.0023+time*.76));
vec2 q=p+vec2(g.z-.5,g.w*.7)*vec2(8.,9.);
float t=texture2D(fire,vec2(q.x/${2 * BOX[0]}.+.5,.5-q.y/${2 * BOX[1]}.)).r;
if(t<.012)discard;
t*=.66+.52*g.x;
float a=smoothstep(.03,.36,t)*smoothstep(roof,roof+26.,p.y);
vec3 c=mix(vec3(.880,.270,.080),vec3(.930,.345,.095),smoothstep(.04,.24,t));
c=mix(c,vec3(.985,.520,.130),smoothstep(.22,.46,t));c=mix(c,vec3(1.,.715,.255),smoothstep(.44,.70,t));c=mix(c,vec3(1.,.850,.455),smoothstep(.72,1.02,t));
gl_FragColor=vec4(c*a,a);
}`;
const HEAT = `vec3 heat(float t){
vec3 c=mix(vec3(.0196,.0196,.0275),vec3(.25,.040,.024),smoothstep(.01,.13,t));
c=mix(c,vec3(.60,.105,.038),smoothstep(.10,.27,t));
c=mix(c,vec3(.910,.271,.118),smoothstep(.24,.44,t));
c=mix(c,vec3(.980,.540,.150),smoothstep(.42,.62,t));
return mix(c,vec3(1.,.800,.380),smoothstep(.60,.92,t));
}`;
const GLOW = `${PLACE}
uniform float roof;
vec4 light(vec2 p){
float e=length(vec2(max(abs(d)-w,0.),max(-s,0.))),e2=e*e,k=max(1.-back*${(1 / LIGHT[1]).toFixed(6)},0.),n=max(1.-e2*.000173,0.),m=max(1.-e2*.00074,0.);
float g=on*k*k*k*(.10*m*m*m+.07*n*n)*smoothstep(roof,roof+24.,p.y);
float dust=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.0039*step(.002,g);
return vec4(vec3(.98,.50,.18)*g+dust,g+dust);
}`;
const LIGHT_F = `${GLOW}
void main(){vec2 p=here();find(p);gl_FragColor=max(light(p),0.);}`;
const METAL_F = `${GLOW}
${HEAT}
void main(){
vec2 p=here();find(p);
vec4 g=texture2D(grain,vec2(way*11.,d*.006+time*.022)),k=texture2D(grain,vec2(way*40.+(g.z-.5)*.16,d*.020-time*.035+(g.w-.5)*.22));
float age=back*mix(.62,1.45,g.x),coal=smoothstep(.40,.95,k.y*.7+g.y*.3);
float edge=w*(1.+.30*(k.x-.5)*exp(-back/90.)),in_=edge*1.09;
float body=clamp(min(edge-d,in_+d)*at.z+.5,0.,1.)*min(1.,2.*edge*at.z);
float line=W-size.z,rim=clamp((d-line)*at.z+.5,0.,1.);
float t=on*(exp(-age/60.)*.80+exp(-age/118.)*(.12+.40*coal))*(1.-.18*rim);
vec3 c=heat(min(t,1.));
float g2=.5+dot(p,vec2(.4695,.8829))/(2.*dot(size.xy,vec2(.4695,.8829)));
vec3 cold=mix(vec3(.725,.706,.675),vec3(.357,.349,.337),clamp(g2/.14,0.,1.));
cold=mix(cold,vec3(.227,.224,.231),clamp((g2-.14)/.24,0.,1.));cold=mix(cold,vec3(.188,.184,.192),clamp((g2-.38)/.24,0.,1.));
cold=mix(cold,vec3(.333,.322,.310),clamp((g2-.62)/.24,0.,1.));cold=mix(cold,vec3(.604,.584,.553),clamp((g2-.86)/.14,0.,1.));
c=mix(c,cold,rim*max(smoothstep(300.,520.,back),1.-on)*(1.-smoothstep(.01,.10,t)));
gl_FragColor=max(vec4(c*body,body)+light(p)*(1.-body),0.);
}`;
const SPARK_V = `attribute vec4 a;attribute vec2 b;uniform vec4 at;varying float turn,size,hot,wide;
void main(){gl_Position=vec4((at.x+a.x*at.z)/at.w*2.-1.,(at.y-a.y*at.z)/(at.w*${(BOX[1] / BOX[0]).toFixed(6)})*2.-1.,0.,1.);turn=a.z;hot=b.x;wide=b.y*at.z;size=a.w*at.z+wide*2.+3.;gl_PointSize=size;}`;
const SPARK_F = `precision highp float;
${HEAT}
varying float turn,size,hot,wide;
void main(){
vec2 v=(gl_PointCoord-.5)*size;float c=cos(turn),s=sin(turn);v=vec2(c*v.x+s*v.y,c*v.y-s*v.x);
float far=size*.5-1.5-wide,k=clamp(v.x/max(far,.5)*.5+.5,0.,1.);
float d=length(vec2(max(abs(v.x)-far,0.),v.y))-wide*mix(.55,1.,k);
float a=clamp(.5-d,0.,1.)*mix(.12,1.,k*k)*smoothstep(0.,.30,hot);
gl_FragColor=vec4(heat(.47+.24*hot)*a,a);
}`;
function openLine(canvas) {
const gl = canvas.getContext('webgl', { antialias: false, depth: false });
if (!gl) return plainLine(canvas);
const N = 48, data = new Float32Array(N * 6), sparks = [];
let metal, shine, air, flame, dots, ribbons, squares, cloud, grain, fields, stops, place = null, last = 0, was = null, tail = 0, debt = 0, owed = 0, gust = 0, lost = false;
const make = (v, f, names) => {
const p = gl.createProgram();
for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); }
gl.bindAttribLocation(p, 0, 'a'); gl.bindAttribLocation(p, 1, 'b'); gl.linkProgram(p);
return Object.assign({ p }, ...names.map(n => ({ [n]: gl.getUniformLocation(p, n) })));
};
const store = (what, use) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, what, use); return b; };
const sheet = (w, h, what, wrap, small, big = gl.LINEAR) => {
const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, what);
for (const [k, v] of [[gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap], [gl.TEXTURE_MIN_FILTER, small], [gl.TEXTURE_MAG_FILTER, big]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
return x;
};
const table = x => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return f; };
const wipe = () => { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); };
const quiet = () => { for (const f of fields) { gl.bindFramebuffer(gl.FRAMEBUFFER, f.table); wipe(); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); };
function begin() {
const names = ['h', 'on', 'time', 'roof', 'at', 'size', 'grain', 'fire', 'beat', 'gust', 'lens', 'box'];
metal = make(RIBBON, METAL_F, names); shine = make(RIBBON, LIGHT_F, names); air = make(BOXED, AIR_F, names); flame = make(BOXED, FLAME_F, names); dots = make(SPARK_V, SPARK_F, ['at']);
stops = [0]; for (const [long, n] of [[FOOT, 8], [ARC, 10], [FLANK, 42], [ARC, 10], [FOOT, 8]]) for (let i = 0, from = stops.at(-1); i < n; i++) stops.push(from + long * (i + 1) / n);
const mesh = [];
for (const [a, b] of [[-LIGHT[0], -METAL_W], [METAL_W, LIGHT[0]], [-METAL_W, METAL_W]]) for (const side of [1, -1]) for (const u of stops) {
const [x, y, nx, ny] = point(u); for (const o of [a, b]) mesh.push(side * (x + nx * o), y + ny * o, u);
}
ribbons = store(new Float32Array(mesh), gl.STATIC_DRAW);
squares = store(new Float32Array([1, -1].flatMap(side => [0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1].flatMap((v, i, q) => i % 2 ? [] : [v, q[i + 1], side]))), gl.STATIC_DRAW);
cloud = store(data, gl.DYNAMIC_DRAW);
gl.enableVertexAttribArray(0); gl.disable(gl.BLEND);
const seed = sheet(SEED, SEED, Uint8Array.from({ length: SEED * SEED * 4 }, () => Math.random() * 256), gl.REPEAT, gl.NEAREST, gl.NEAREST);
grain = sheet(SPAN, SPAN, null, gl.REPEAT, gl.LINEAR);
const press = make(FLAT, GRAIN_F, ['seed']), f = table(grain);
gl.viewport(0, 0, SPAN, SPAN); gl.useProgram(press.p); gl.bindTexture(gl.TEXTURE_2D, seed); gl.uniform1i(press.seed, 0);
gl.bindBuffer(gl.ARRAY_BUFFER, store(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), gl.STATIC_DRAW)); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
gl.deleteFramebuffer(f); gl.deleteTexture(seed);
fields = [0, 1].map(() => { const x = sheet(...SIM, null, gl.CLAMP_TO_EDGE, gl.LINEAR); return { x, table: table(x) }; });
quiet(); owed = 0;
}
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
canvas.addEventListener('webglcontextrestored', () => { lost = false; begin(); });
begin();
function fly(h, dt, on) {
const run = was === null ? 0 : h - was; was = h;
if (on && h > 0 && h < HALF + 20) debt = Math.min(4, debt + dt * 6.5 + Math.abs(run) * .012);
for (; debt >= 1; debt--) for (const side of [1, -1]) if (sparks.length < N) {
const [x, y, nx, ny] = point(Math.max(0, Math.min(h, HALF) - 110 * Math.random() ** 1.6)), out = (Math.random() - .5) * 16;
sparks.push({ x: side * (x + nx * out), y: y + ny * out, vx: (Math.random() - .5) * 90, vy: -90 - 150 * Math.random(), age: 0, life: .25 + .5 * Math.random() ** 1.5, size: .55 + .75 * Math.random() ** 2.2, turn: Math.random() * 6.3 });
}
let n = 0;
for (let i = sparks.length - 1; i >= 0; i--) {
const s = sparks[i], q = (s.age += dt) / s.life;
if (q >= 1) { sparks.splice(i, 1); continue; }
const drag = Math.exp(-1.6 * dt); s.vx = s.vx * drag + 420 * Math.sin(s.turn + s.age * 9) * dt; s.vy = s.vy * drag - 150 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
const room = Math.min(1, Math.max(0, Math.min(BOX[0] - Math.abs(s.x), BOX[1] - Math.abs(s.y), s.y - (place?.[6] ?? -BOX[1])) / 24));
data.set([s.x, s.y, Math.atan2(s.vy, s.vx), Math.min(6, 1 + Math.hypot(s.vx, s.vy) * .012), (1 - q) * room, s.size], n++ * 6);
}
return n;
}
function take(w, small, h, on, t) {
const [x, y, k, across, down, edge, roof] = place, W = small ? SIM[0] : canvas.width, H = small ? SIM[1] : canvas.height, z = small ? 1 / FINE : k, cx = small ? W / 2 : x, cy = small ? H / 2 : H - y;
gl.useProgram(w.p); gl.uniform1f(w.h, h); gl.uniform1f(w.on, on); gl.uniform1f(w.time, t / 1000 % 600); gl.uniform1f(w.roof, roof); gl.uniform3f(w.at, cx, cy, z); gl.uniform3f(w.size, across, down, edge);
gl.uniform4f(w.lens, 2 * z / W, 2 * cx / W - 1, -2 * z / H, 2 * cy / H - 1); gl.uniform1i(w.grain, 0); gl.uniform1i(w.fire, 1);
}
function follow(which, from, to) {
let i = 0, j = stops.length - 1; while (stops[i + 1] <= from) i++; while (stops[j - 1] >= to) j--;
if (from < HALF && j > i) for (const n of which) gl.drawArrays(gl.TRIANGLE_STRIP, 2 * (n * stops.length + i), 2 * (j - i + 1));
}
function room(h) {
const from = Math.max(0, Math.min(HALF, tail - 330)), to = Math.min(HALF, h), box = [BOX[0], BOX[1], 0, -BOX[1]];
for (const u of [from, to, ...stops.filter(u => u > from && u < to)]) { const [x, y] = point(u); box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); }
return [Math.max(0, box[0] - 100), Math.max(-BOX[1], box[1] - 190), Math.min(BOX[0], box[2] + 78), Math.min(BOX[1], box[3] + 40)];
}
return {
seat(...now) { place = now; },
paint(h, cool, t) {
if (lost || !place) return;
const dt = Math.min(.05, Math.max(0, (t - last) / 1000)), on = 1 - cool, [x, y, k] = place; last = t;
gust += (Math.min(1, dt && was !== null ? Math.abs(h - was) / dt / 1100 : 0) - gust) * (1 - Math.exp(-dt / .11));
tail += (h - tail) * (1 - Math.exp(-dt / .22)); if (h < tail) tail = h;
const n = fly(h, dt, cool < .5), box = room(h);
gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, grain); gl.activeTexture(gl.TEXTURE1);
gl.bindBuffer(gl.ARRAY_BUFFER, squares); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
gl.viewport(0, 0, ...SIM); gl.disable(gl.BLEND);
owed = Math.min(owed + dt / STEP, 3.5);
for (; owed > .999; owed--) {
const [old, now] = fields; fields = [now, old];
gl.bindTexture(gl.TEXTURE_2D, old.x); gl.bindFramebuffer(gl.FRAMEBUFFER, now.table); wipe();
take(air, true, h, on, t - (owed - 1) * STEP * 1000); gl.uniform1f(air.beat, STEP); gl.uniform1f(air.gust, gust); gl.uniform4f(air.box, ...box); gl.drawArrays(gl.TRIANGLES, 0, 12);
}
gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, fields[0].x);
gl.viewport(0, 0, canvas.width, canvas.height); wipe(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
gl.bindBuffer(gl.ARRAY_BUFFER, ribbons); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
take(shine, false, h, on, t); follow([0, 1, 2, 3], Math.max(0, h - LIGHT[1]), h + LIGHT[2]);
take(metal, false, h, on, t); follow([4, 5], 0, h + LIGHT[2]);
gl.bindBuffer(gl.ARRAY_BUFFER, squares); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
take(flame, false, h, on, t); gl.uniform4f(flame.box, ...box); gl.drawArrays(gl.TRIANGLES, 0, 12);
if (!n) return;
gl.useProgram(dots.p); gl.bindBuffer(gl.ARRAY_BUFFER, cloud); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
gl.uniform4f(dots.at, x, canvas.height - y, k, canvas.width); gl.drawArrays(gl.POINTS, 0, n); gl.disableVertexAttribArray(1);
},
clear() { if (!lost) { quiet(); wipe(); } sparks.length = 0; was = null; tail = 0; },
lost: () => lost,
};
}
function plainLine(canvas) {
const cx = canvas.getContext('2d'), HOT = [[0, 5, 5, 7], [.12, 64, 10, 6], [.26, 153, 27, 10], [.44, 232, 69, 30], [.62, 250, 138, 38], [.80, 255, 201, 92], [1, 255, 244, 207]];
const tone = t => { const i = Math.max(1, HOT.findIndex(c => c[0] >= t)), [a, b] = [HOT[i - 1], HOT[i]], f = (t - a[0]) / (b[0] - a[0]); return `rgb(${[1, 2, 3].map(n => Math.round(a[n] + (b[n] - a[n]) * f))})`; };
let place = [0, 0, 1];
const clear = () => { cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, canvas.width, canvas.height); };
return {
seat(...now) { place = now; },
paint(h, cool) {
const [x0, y0, k] = place, run = Math.min(h, HALF), wide = u => METAL / 2 * (1 - Math.exp(-(h - u + 3) / 46));
clear(); cx.setTransform(k, 0, 0, k, x0, y0);
for (let u = 0; u < run; u += 7) {
const ends = [Math.max(0, u - 1.5), Math.min(run, u + 7)].map(v => { const [x, y, nx, ny] = point(v), w = wide(v); return [x + nx * w, y + ny * w, x - nx * w, y - ny * w]; });
cx.fillStyle = tone(Math.min(1, Math.exp(-(h - u) / 104)) * (1 - cool)); cx.beginPath();
for (const side of [1, -1]) { const [[a, b, c, d], [e, f, g, i]] = ends; cx.moveTo(side * a, b); cx.lineTo(side * e, f); cx.lineTo(side * g, i); cx.lineTo(side * c, d); cx.closePath(); }
cx.fill();
}
},
clear, lost: () => false,
};
}
const LOOP = 24;
const BREATH = 4600;
const FLIGHT = [[2.0,31,27,55,65,40,64],[4.0,31,26,55,66,40,66],[6.0,31,25,56,68,42,68],[8.0,30,24,57,70,43,70],[10.0,29,23,59,72,43,72],[12.0,29,22,59,74,43,74],[14.0,29,21,59,77,43,76],[15.0,28,20,61,78,44,78],[16.0,28,19,61,80,45,79],[17.0,28,19,61,81,45,80],[18.0,28,18,60,83,46,81],[19.0,28,18,60,83,46,82],[20.0,27,17,61,85,47,83],[21.0,27,16,61,87,48,84],[23.0,27,15,61,90,47,87],[25.0,26,14,62,92,50,88],[26.8,25,13,62,95,55,89],[28.4,24,12,63,96,51,91],[29.9,24,11,63,97,52,92],[32.0,25,11,57,97,52,91],[33.5,25,12,57,96,51,89],[34.2,25,13,57,90,50,88],[34.9,25,14,59,90,47,87],[35.6,23,15,65,87,47,84],[36.4,22,17,69,85,46,82],[37.1,19,19,75,83,44,79],[38.0,16,22,82,80,43,76],[38.7,14,25,87,77,40,73],[39.4,13,27,90,76,39,70],[40.3,11,30,94,71,37,67],[41.2,10,33,98,67,34,64],[42.3,9,35,100,65,33,62],[43.5,7,35,104,65,34,62],[44.8,6.95,34,106,65,35,62],[46.0,6.8,34,107,65,36,62],[47.3,6.57,33,107,66,38,64],[48.5,6.27,33,107,67,40,64],[49.8,6.93,32,106,67,42,65],[51.0,7.56,32,106,67,44,65],[52.3,8.17,31,104,68,46,66],[53.5,9.78,31,101,68,48,67],[54.8,10.4,30,100,69,51,68],[56.0,11.06,30,98,69,52,68],[57.3,12.77,29,95,70,54,69],[58.5,13.54,29,93,71,55,69],[59.8,14.39,29,91,71,56,69],[61.0,16.33,28,87,72,59,71],[62.3,17.33,28,85,72,60,71],[63.5,19.33,28,82,72,61,71],[66.0,21.33,27,77,74,63,72]];
const LAST = 66;                        // the last moment
const [WIDE, TALL] = [1668, 1516];       // the canvas, in px of the still: the part of the film where the bird moves
const CELL = 15.1515, EDGE = [-78.09, -151.76]; // how large a square of the grid is there, and where the first one starts
const STILL = [275, -220, 1080, 1920];  // where the still goes,
const BAND = [275, 126, 1080, 1228];    // and where the loop goes
const MID = 693.6;                      // the row of the film that the heights below speak of,
const WINGS = 1268;                     // and how wide the open wings are in it
const BIRD = FLIGHT.length + 1;         // picture 0 is the still
const FLY = .64;                        // the part of the scroll that the flight takes
function openFilm({ onLayout, onLand, onFirst, onFull }) {
const root = document.documentElement;
const [hero, track, stage, box, copy, phone, veil, rim] = ['#top', '#track', '#stage', '#film', '.hero-copy', '.phone', '.veil', '.rim'].map(s => document.querySelector(s));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const soft = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const still = box.querySelector('img');
const sheet = alpha => { const c = document.createElement('canvas'); return [c, c.getContext('2d', { alpha })]; };
const [cv, cx] = sheet(true); // the bird
const ev = document.createElement('canvas'); // the line
cv.width = WIDE; cv.height = TALL;
ev.className = 'edge'; ev.setAttribute('aria-hidden', 'true');
const bird = [], loop = [], waiting = new Set();
let geo = {}, cur = 0, goal = 0, frozen = null, held = 0, ride = 0;
let LIT = .24; // when the fire starts
let ask = 0, aside = 0, tight = 1; // the question comes up under the bird, which draws back as much as it needs to
let alive = false, raf = 0, last = 0, drew = 0, mix = 0, trace = 0, born = 0, shown = -1, lit = false, gone = 0;
/* Pictures: a coarse flight, the photo of the example, the loop and then the rest. A visitor who is already scrolling gets the flight first.
Sharp screens and computers take the 1080 px set; the others one that weighs a third less and looks the same on them.
They come in the format of the photo that is already on the screen: AVIF, or WebP on phones that do not know it. */
let kind = 'avif', set = innerWidth >= 500 || devicePixelRatio > 2.7 ? 'b/' : 's/';
const two = i => String(i).padStart(2, '0');
const fetchPic = name => new Promise(done => {
const m = new Image();
m.fetchPriority = 'low';
m.onload = () => done(m);
m.onerror = () => done(null);
m.src = `${box.dataset.dir}${name}.${kind}?v=${box.dataset.v}`;
});
const flight = [], beats = Array.from({ length: LOOP }, (_, i) => i), again = new Set();
for (const step of [5, 2, 1]) for (let i = step; i < BIRD; i += step) if (!flight.includes(i)) flight.push(i);
const ROUGH = flight.length - Math.floor(FLIGHT.length / 5); // what is left once one picture of every five is on its way
let first = false, busy = 0;
async function worker() {
busy++;
while (flight.length || beats.length) {
if (!first && flight.length <= ROUGH) { first = true; onFirst(); }
const breathing = beats.length && (!flight.length || (flight.length <= ROUGH && goal === 0));
const i = (breathing ? beats : flight).shift(), name = breathing ? `i${two(i)}` : set + two(i);
const m = await fetchPic(name);
if (!m) { if (!again.has(name)) { again.add(name); (breathing ? beats : flight).push(i); } continue; } // one more try on a shaky connection
if (breathing) { loop[i] = m; if (loop.filter(Boolean).length === LOOP) { alive = true; wake(); } } else { bird[i] = m; shown = -1; if (i < 4) ahead(i); wake(); }
}
if (!--busy) onFull();
}
function ahead(i) {
if (!i || !bird[i]?.decode || waiting.has(i)) return;
waiting.add(i);
bird[i].decode().catch(() => {}).then(() => { waiting.delete(i); wake(); });
}
const frame = i => (i ? FLIGHT[i - 1][0] : 0);
function paintBird(t) {
const f = clamp(cur / FLY) * LAST;
let i = 0;
for (let n = 1; n < BIRD; n++) if (bird[n] && !waiting.has(n) && Math.abs(frame(n) - f) < Math.abs(frame(i) - f)) i = n;
if (i === shown && !mix && !trace) return;
trace = mix; // once the breathing has faded, one last clean picture, or a trace of it would stay
if (i !== shown) for (const n of [2, 3]) ahead(i + n * Math.sign(goal - cur || 1));
draw(i, 1 - mix);
shown = i;
if (mix) paintLoop(cx, t - born, mix, ...BAND);
}
function draw(i, alpha = 1) {
cx.clearRect(0, 0, WIDE, TALL);
if (alpha <= 0) return;
cx.globalAlpha = alpha;
if (!i) cx.drawImage(still, ...STILL);
else { const [, x, y, w, h] = FLIGHT[i - 1]; cx.drawImage(bird[i], EDGE[0] + x * CELL, EDGE[1] + y * CELL, w * CELL, h * CELL); }
cx.globalAlpha = 1;
}
function paintLoop(ctx, t, alpha, x, y, w, h) {
if (!alive) return;
const p = (Math.max(0, t) / BREATH * LOOP) % LOOP, i = p | 0;
ctx.globalCompositeOperation = 'lighter'; // each picture gives its part and together they add up to one, so no edge is seen twice
ctx.globalAlpha = alpha * (1 - p + i); ctx.drawImage(loop[i], x, y, w, h);
ctx.globalAlpha = alpha * (p - i); ctx.drawImage(loop[(i + 1) % LOOP], x, y, w, h);
ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}
let line = null;
const lightLine = () => { if (!line) { line = openLine(ev); seatLine(); } };
function paintLine(t) {
lightLine();
if (cur <= LIT || cur >= .97) line.clear(); else line.paint(reach(cur), soft((cur - CLOSED) / (.97 - CLOSED)), t);
}
const CLOSED = .76;
const glass = h => clamp((h - 235) / 1383); // how much of the glass has lit up: it follows the heads, and its top waits until they meet
const reach = c => (c < CLOSED ? HALF * clamp((c - LIT) / (CLOSED - LIT)) ** 1.3 : HALF + (c - CLOSED) * 2900);
function measure() {
hero.classList.toggle('play', innerHeight >= 480 || innerWidth >= 1000);
geo = fit();
geo.at = hero.offsetTop;
geo.len = Math.max(1, track.offsetHeight - stage.offsetHeight);
geo.on = hero.classList.contains('play');
geo.unit = geo.pw / 512;
climb();
seatLine();
onLayout(geo);
}
function seatLine() {
const dpr = Math.min(3, devicePixelRatio), k = geo.unit * dpr, seat = stage.getBoundingClientRect(), css = getComputedStyle(phone), w = Math.ceil(2 * BOX[0] * k), h = Math.ceil(w * BOX[1] / BOX[0]);
const mid = [seat.width / 2, geo.vh / 2 + geo.cy], left = Math.round((seat.left + mid[0]) * dpr - w / 2) / dpr - seat.left, top = Math.round(mid[1] * dpr - h / 2) / dpr;
if (ev.width !== w || ev.height !== h) { ev.width = w; ev.height = h; }
ev.style.cssText = `width:${w / dpr}px;height:${h / dpr}px;left:${left}px;top:${top}px;transform-origin:${mid[0] - left}px ${mid[1] - top}px`;
line?.seat((mid[0] - left) * dpr, (mid[1] - top) * dpr, k, parseFloat(css.width) / 2 / geo.unit, parseFloat(css.height) / 2 / geo.unit, parseFloat(getComputedStyle(rim).borderTopWidth) / geo.unit, -mid[1] / geo.unit);
}
function climb() {
const px = .82188 * geo.unit, seat = stage.getBoundingClientRect(), mid = seat.left + seat.width / 2;
const room = geo.wide ? Math.min(2 * (innerWidth - mid) - 16, seat.width * 1.36) : innerWidth * 1.04;
geo.far = Math.min(geo.s, room / (WINGS * px)); geo.tuck = 1;
const from = geo.vh / 2 + geo.cy + geo.y - 10.4 * geo.unit * geo.s, room4 = ([f, , y]) => from - (from - (MID - 12 * y) * px * size(f / LAST) - 24) / rise(f / LAST);
const high = Math.min(from - 6, Math.max(...FLIGHT.filter(([f]) => f <= 40).map(room4))), open = Math.min(high - 6, geo.wide ? 352 * px * geo.far + 40 : HEAD * px * geo.far + 18);
geo.path = [from, from - high, high - open, geo.wide ? open + 510 * px * geo.far * .85 + 12 : HEAD * px * geo.far];
geo.tuck = Math.min(1, ...FLIGHT.filter(([f]) => f > 22 && f < 36).map(([f, , y]) => (height(f / LAST) - 12) / ((MID - 12 * y) * px * size(f / LAST))));
const down = v => geo.vh / 2 + geo.cy + v * geo.unit;
for (LIT = .24; LIT < .4; LIT += .02) if (FLIGHT.every(([f, , y, , , t, e]) => {
const q = f / LAST, run = reach(q * FLY), low = rows => height(q) + ((y + rows) * 12 - MID) * px * size(q);
return run <= 0 || (low(t) < down(point(Math.min(run, HALF))[1] - 60) && ((!geo.wide && q > .74) || low(e) < down(706 - 1357 * glass(run))));
})) break;
}
const HEAD = 395; // from the centre of the film to the top of the head, with the wings open
const near = q => 1 / (1 + 3 * clamp((q - .86) / .234) ** 1.5);
const size = q => (geo.s + (geo.far - geo.s) * soft(q / .76)) * (geo.wide ? 1 - .15 * soft((q - .76) / .24) : near(q)) * (1 - (1 - geo.tuck) * soft(q / .34) * (1 - soft((q - .54) / .22)));
const rise = q => { const x = clamp(q / .606); return .6 * x + .4 * soft(x); };
const height = q => { const [y, a, b, c] = geo.path; return y - a * rise(q) - b * soft((q - .56) / .24) - c * (geo.wide ? clamp((q - .72) / .28) ** 1.8 : 1 - near(q)); };
const read = () => frozen ?? (geo.on ? clamp((scrollY - geo.at) / geo.len) : 0);
const kept = new Map();
const put = (el, name, value) => { const own = kept.get(el) || kept.set(el, {}).get(el); if (own[name] !== value) { own[name] = value; el.style.setProperty(name, value); } };
function lay() {
const back = aside * (1 - tight), q = cur / FLY, big = size(q) * (1 - back), h = reach(cur), words = geo.wide ? 1 : 1 - soft(read() / .10);
put(box, '--fs', big.toFixed(4));
put(box, '--fy', `${(height(q) - geo.vh / 2 - geo.cy + 10.4 * geo.unit * size(q) - back * geo.tall / 2).toFixed(1)}px`);
put(box, 'visibility', (geo.wide ? q < 1 : gone < 1) ? 'visible' : 'hidden');
put(box, 'opacity', geo.wide ? '1' : (1 - soft(gone)).toFixed(3));
put(veil, 'transform', `translate3d(0, ${(-101 * glass(h)).toFixed(2)}%, 0)`);
put(phone, 'visibility', !geo.on || cur > LIT ? 'visible' : 'hidden'); // on a phone lying down there is no flight, and the example is there from the start
put(phone, 'opacity', geo.on ? soft((cur - LIT - .01) / .11).toFixed(3) : '1'); // little by little: the first flame keeps its whole glow
put(rim, 'opacity', geo.on && !line?.lost() ? soft((cur - CLOSED - .01) / .06).toFixed(3) : '1'); // the frame of the page takes the place of the drawn one, which is the same
put(stage, '--lit', soft((cur - .80) / .12).toFixed(3));
put(stage, '--vis', cur > .80 ? 'visible' : 'hidden');
put(copy, '--copy', words.toFixed(3)); put(copy, '--touch', words < .3 ? 'none' : 'auto'); put(copy, '--words', words < .01 ? 'hidden' : 'visible');
if (stage.classList.contains('on') !== cur > .88) onLand(stage.classList.toggle('on'));
root.classList.toggle('rest', geo.on && cur < .85);
root.classList.toggle('past', scrollY > geo.at + geo.len + 8); // the opening starts to leave: the header goes first, so nothing passes under it
}
function beat(t) {
raf = 0;
const dt = clamp(t - last, 0, 50); last = Math.max(last, t); // on a busy phone the time of a frame can be earlier than the last one
goal = clamp((read() - .01) / .88);
const d = goal - cur, before = cur;
cur = Math.abs(d) < .0006 ? goal : cur + d * (1 - Math.exp(-dt / 75));
const away = scrollY > innerHeight * 3, resting = alive && cur < .002 && !away, burning = cur > LIT && cur < .97 && !away;
if (resting && !mix) born = t;
mix = resting ? 1 : Math.max(0, mix - dt / 130);
const was = gone; gone = clamp(gone + (!geo.wide && cur > FLY * .985 ? dt : -dt) / 190); // on a phone the far bird goes in its own time: a thumb that stops never leaves it half erased
const stood = aside; aside = Math.abs(ask - aside) < .002 ? ask : aside + (ask - aside) * (1 - Math.exp(-dt / 110));
if (before !== cur || was !== gone || stood !== aside || t - drew > 28 || shown < 0) {
drew = t;
if (cur < FLY * 1.1 + .03) try { paintBird(t); } catch { cv.remove(); still.style.visibility = ''; } // never a hole: if a drawing fails, the still comes back
if (burning || lit) { paintLine(t); lit = burning; }
lay();
}
if (cur !== goal || resting || mix || burning || was !== gone || aside !== ask) wake();
}
function wake() { if (!raf) { if (performance.now() - last > 60) last = performance.now() - 16; raf = requestAnimationFrame(beat); } }
const glide = p => (p < .12 ? p * p / .24 : p < .7 ? p - .06 : .79 - (1 - p) ** 2 / .6) / .79;
function play() {
if (!geo.on) return phone.scrollIntoView({ block: 'start', behavior: 'smooth' }); // lying down, the phone of the example is taller than the screen: it is shown from its top
if (leaving) { next = play; return; } // first the keyboard goes: nobody should miss how it takes off
const from = scrollY, to = geo.at + geo.len * .94, t0 = performance.now(), id = ++ride;
const go = t => {
if (id !== ride) return;
const p = clamp((t - t0) / 3600);
scrollTo(0, from + (to - from) * glide(p));
if (p < 1) requestAnimationFrame(go);
};
requestAnimationFrame(go);
}
const screen = document.createElement('i');
screen.style.cssText = 'position:absolute;top:0;left:0;width:0;height:var(--vh);visibility:hidden;pointer-events:none';
stage.append(screen);
let width = innerWidth, tall = screen.offsetHeight, quiet = 0;
const resize = () => { width = innerWidth; tall = screen.offsetHeight; measure(); shown = -1; lit = true; wake(); };
addEventListener('resize', () => { if (innerWidth !== width || innerWidth >= 1000) resize(); else wake(); }, { passive: true });
const settle = () => { if (performance.now() >= quiet && Math.abs(screen.offsetHeight - tall) > 2) resize(); };
new ResizeObserver(settle).observe(screen);
addEventListener('scroll', wake, { passive: true });
for (const e of ['wheel', 'touchstart']) addEventListener(e, () => ride++, { passive: true });
const start = () => {
if (!/\.avif/.test(still.currentSrc)) { kind = 'webp'; set = 's/'; }
bird[0] = still;
still.decode().catch(() => {}).then(() => { shown = -1; paintBird(performance.now()); box.append(cv); still.style.visibility = 'hidden'; });
setTimeout(lightLine, 700); // ready before it is needed, and after the cover is on the screen
for (let i = 0; i < 6; i++) worker();
wake();
};
stage.prepend(ev);
measure(); lay();
if (still.complete && still.naturalWidth) start(); else still.addEventListener('load', start, { once: true });
document.fonts?.ready.then(() => { measure(); lay(); wake(); });
const view = window.visualViewport, pinned = !!view && CSS.supports('-webkit-touch-callout', 'none'), body = document.body.style;
let leaving = 0, next = null, full = 0;
const arrive = () => { if (leaving && view.height > full - 60) release(); };
view?.addEventListener('resize', arrive);
function release() {
clearTimeout(leaving); leaving = 0;
body.height = body.overflow = '';
frozen = null; quiet = performance.now() + 700; setTimeout(settle, 750);
if (Math.abs(scrollY - held) > 2) scrollTo(0, held);
wake();
const then = next; next = null; then?.();
}
return {
play,
draw(edge) {
if (edge && geo.on) tight = clamp((edge - 14 - (geo.vh / 2 + geo.cy + geo.y - geo.tall / 2)) / geo.tall, .5, 1);
ask = edge && geo.on ? 1 : 0; wake();
},
refit: resize,
at: () => (frozen === null ? scrollY : held),
freeze(on) {
if (on && leaving) { clearTimeout(leaving); leaving = 0; next = null; } // back to the field before the keyboard had gone
else if (on) {
held = scrollY; frozen = read(); quiet = Infinity;
if (pinned && geo.on) { full = view.height; body.height = `${Math.ceil(held + innerHeight)}px`; body.overflow = 'clip'; }
} else if (body.height && view.height < full - 60) leaving = setTimeout(release, 900);
else release();
wake();
},
};
}
const WA = '18624405126';
const TITLES = {
en: 'Fenix Solutions | Custom apps, websites and business software',
es: 'Fenix Solutions | Apps, sitios web y software a la medida',
};
const NEEDS = { en: ['App', 'Website', 'Internal tool or CRM', 'SaaS platform', 'AI and automation'], es: ['App', 'Sitio web', 'Herramienta interna o CRM', 'Plataforma SaaS', 'IA y automatización'] };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData;
const query = new URLSearchParams(location.search);
const state = { lang: root.lang === 'es' ? 'es' : 'en', ind: 0, name: '', trade: '', touched: false }; // touched: they have said what they do
const GENERAL = INDUSTRIES.length - 1; // the example for whoever is not on the list
const app = $('#app');
const biz = $('#biz');
const trade = $('#trade'); // what they do, when their business is not on the list
const stage = $('#stage');
let opening = null; // the film; it stays null with reduced motion or when saving data
const initials = n => {
const w = n.split(/[\s&]+/).filter(x => /[\p{L}\p{N}]/u.test(x));
return ((w[0]?.[0] || '') + (w[1]?.[0] || '')).toUpperCase();
};
const shown = () => state.name || INDUSTRIES[state.ind].sample[state.lang];
const targets = $$('[data-target]').map(el => [el, el.innerHTML]);
function paintName() {
const n = shown();
$$('[data-name]').forEach(e => { e.textContent = n; });
$$('[data-ini]').forEach(e => { e.dataset.ini = initials(n); });
targets.forEach(([el, html]) => { if (state.name) el.textContent = state.name; else el.innerHTML = html; });
biz.placeholder = state.lang === 'es' ? 'Nombre de tu negocio' : 'Your business name';
if (types.classList.contains('asked')) question(typesL);
trade.placeholder = trade.ariaLabel = state.lang === 'es' ? '¿A qué te dedicas?' : 'What do you do?';
if (now().id === 'other' && state.trade) $('[data-kind]', app).textContent = state.trade;
fitName();
paintLinks();
}
function fitName() {
for (const [where, size, least] of [['.a-id b', 1.14, 0.8], ['.a-sign', 1.7, 0.9]]) {
const b = $(where, app);
if (!b) continue;
b.style.fontSize = '';
const text = document.createRange();
text.selectNodeContents(b);
const over = text.getBoundingClientRect().width / b.getBoundingClientRect().width; // to the fraction of a pixel, or the last letters turn into dots
if (over > 0.995) b.style.fontSize = `${Math.max(least, size / over - 0.02).toFixed(3)}em`;
}
}
function message(withNeeds) {
const es = state.lang === 'es';
const ind = INDUSTRIES[state.ind];
const type = ind.id === 'other' ? state.trade : state.touched ? ind.label[state.lang] : ''; // only what they chose or wrote themselves
let m = es ? 'Hola Fenix Solutions, vi su web.' : 'Hi Fenix Solutions, I saw your website.';
m += `${es ? ' Quiero una cotización para' : ' I would like a quote for'} ${state.name || (es ? 'mi negocio' : 'my business')}${type && ` (${type})`}.`;
const needs = $$('#needs [aria-pressed="true"]').map(b => NEEDS[state.lang][+b.dataset.need]);
if (withNeeds && needs.length) m += `\n${es ? 'Necesito' : 'I need'}: ${needs.join(', ')}.`;
return encodeURIComponent(m);
}
function paintLinks() {
$$('[data-wa]').forEach(a => { a.href = `https://wa.me/${WA}?text=${message(a.dataset.wa === 'needs')}`; });
$('[data-sms]').href = `sms:+${WA}?&body=${message(true)}`;
$('[data-mail]').href = `mailto:hello@fenixsolutions.app?subject=${encodeURIComponent(state.lang === 'es' ? 'Cotización para mi negocio' : 'Quote for my business')}&body=${message(true)}`;
}
let memo;  // what the visitor has done in the business on show: the app and the team's software share it
let books; // the accounts of the platform
const now = () => INDUSTRIES[state.ind];
const scr = () => app.firstElementChild;
const read = k => reader(scr(), state.lang)(k);
const names = box => {
$$('[data-name]', box).forEach(e => { e.textContent = shown(); });
$$('[data-ini]', box).forEach(e => { e.dataset.ini = initials(shown()); });
};
function paintDemo() {
const ind = now();
memo = { tab: 0, did: false, said: [], set: {}, flip: {}, told: {}, at: 0, day: -1 };
books = openBooks(ind);
app.innerHTML = appScreen(ind, state.lang);
$('#site').innerHTML = siteScreen(ind, state.lang);
$$('[data-runs]').forEach(e => { e.textContent = ind.runs[state.lang]; });
updateApp(scr(), state.lang);
paintDesk();
paintPlat();
hang();
paintTypes();
paintName();
teach();
}
function paintTypes() {
const seen = state.touched || calm || stage.classList.contains('on');
$$('[data-type]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.type === state.ind && (b.parentElement === types ? seen : state.touched))));
types.classList.toggle('other', seen && now().id === 'other');
}
function paintDesk() {
$('#desk').innerHTML = deskScreen(now(), state.lang, teamRows(now(), state.lang, memo, read), memo);
names($('#desk'));
}
function paintPlat() {
$('#plat').innerHTML = platformScreen(now(), state.lang, books);
names($('#plat'));
}
const reel = $('#film');
let light = false;
let landed = calm; // the phone has arrived: the rest of its photos can come
const sharp = matchMedia('(min-width: 900px)').matches ? 'n' : 'm'; // large pictures for computers, lighter ones for phones
const develop = id => `${reel.dataset.dir}${sharp}/${id}.${/avif/.test($('img', reel).currentSrc) ? 'avif' : 'webp'}?v=${reel.dataset.v}`;
function hang() {
if (!light) return;
$$('img[data-ph]').forEach(m => {
if (m.src || ('late' in m.dataset && !landed)) return;
m.src = develop(m.dataset.ph);
m.decode().then(() => m.classList.add('in'), () => {});
});
}
const lightUp = () => { light = true; hang(); };
const firsts = x => [x.photo, ...Array.from(appScreen(x, state.lang).matchAll(/class="ph on" data-ph="([^"]+)" alt/g), m => m[1])];
const stock = () => setTimeout(() => new Set(INDUSTRIES.flatMap(firsts)).forEach(id => { new Image().src = develop(id); }), 300);
if (document.readyState === 'complete') lightUp(); else addEventListener('load', lightUp, { once: true });
const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
let swap;
function show(i) {
state.ind = i;
light = true;
clearTimeout(swap);
if (calm || !stage.classList.contains('on')) { app.classList.remove('wipe'); return paintDemo(); }
paintTypes();
replay(app, 'wipe');
swap = setTimeout(() => { paintDemo(); app.classList.add('fresh'); }, 270);
}
function chooseType(i) {
const first = !state.touched;
state.touched = true;
if (i !== state.ind) show(i); else if (first) { paintTypes(); paintLinks(); } // they confirmed the type that was already on show
}
$('#types').addEventListener('click', e => {
const c = e.target.closest('.chip');
if (!c || c === trade) return;
settleTypes();
chooseType(+c.dataset.type);
const other = now().id === 'other';
const under = types.parentElement.id === 'after';
if (other) trade.focus({ preventScroll: !under }); // under the phone, the browser has to bring the field above the keyboard
else if (under) showBoth();
centerType(+c.dataset.type, true);
if (other && under) setTimeout(centerChip, 450, trade, calm ? 'auto' : 'smooth'); // iPhones move the row again to make room for the keyboard, and leave the field against the edge
if (opening && types.parentElement.classList.contains('hero-copy') && root.classList.contains('rest')) takeOff(); // on a computer, next to the phoenix: the answer brings the app
});
function showBoth() {
const track = $('#track'), end = track.getBoundingClientRect().bottom + scrollY - stage.offsetHeight;
scrollTo({ top: Math.max(end, scrollY + types.getBoundingClientRect().bottom - innerHeight + 88), behavior: calm ? 'auto' : 'smooth' });
}
function centerChip(c, behavior) {
const row = c.parentElement;
if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: c.offsetLeft - (row.clientWidth - c.offsetWidth) / 2, behavior });
}
function centerType(i, touched) {
centerChip(i === GENERAL ? trade : $$('.chip', types)[i], touched && !calm ? 'smooth' : 'auto');
}
const keepType = () => { if (state.touched) centerType(state.ind); }; // again when the rows change of width or of place
const clean = v => v.replace(/\s+/g, ' ').trim();
const setName = v => {
state.name = clean(v).slice(0, 28);
const i = state.name ? GENERAL : 0;
if (!state.touched && i !== state.ind) show(i);
paintName();
};
biz.addEventListener('input', () => {
setName(biz.value);
if (!calm) replay($('.a-id b', app), 'hot');
});
trade.addEventListener('input', () => { state.trade = clean(trade.value).slice(0, 30); paintName(); });
trade.addEventListener('keydown', e => { if (e.key === 'Enter') trade.blur(); });
trade.addEventListener('change', () => { if (state.trade && trade.parentElement.parentElement.id === 'after') setTimeout(showBoth, 350); }); // once the keyboard is gone, their business is shown on the phone
const takeOff = () => { if (opening) opening.play(); else $('.phone').scrollIntoView({ block: 'center' }); };
const seeApp = () => { biz.blur(); if (state.touched) takeOff(); else askType(); };
biz.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); seeApp(); } });
$('#see').addEventListener('click', seeApp);
const typesL = $('.types-l'), typesText = typesL.innerHTML;
const settleTypes = () => { types.classList.remove('asked'); typesL.innerHTML = typesText; };
function question(el) {
const es = state.lang === 'es', b = document.createElement('b');
b.textContent = state.name || (es ? 'tu negocio' : 'your business');
b.style.whiteSpace = 'nowrap'; // the name is not split between two lines, unless it needs both
el.replaceChildren(es ? '¿A qué se dedica ' : 'What does ', b, es ? '?' : '\u00a0do?');
if (b.offsetWidth > el.clientWidth - 96) b.style.whiteSpace = '';
}
function askType() {
if (innerWidth < 1000) return window.HTMLDialogElement ? openWhich() : takeOff();
replay(types, 'asked'); // on a computer the types are already there: they step forward
question(typesL);
typesL.focus({ preventScroll: true }); // the question and not the first answer: a second Enter must not choose for them
}
let said = 1, saying = 0;
function sayCover(to, ms = calm ? 0 : 220) {
const id = ++saying, from = said, t0 = performance.now();
const step = t => {
if (id !== saying) return;
const p = ms ? Math.min(1, Math.max(0, (t - t0) / ms)) : 1;
$('.hero-copy').style.setProperty('--said', (said = from + (to - from) * p).toFixed(3));
if (p < 1) requestAnimationFrame(step);
};
step(t0);
}
let which = null, asking = false, bare = false, leftAt = -1e4; // bare: there is no bar for now. leftAt: when the keyboard was last sent away
const apple = CSS.supports('-webkit-touch-callout', 'none');
const rest = on => { for (const el of document.body.children) if (el !== which) el.inert = on; };
function openWhich() {
if (asking || (which && which.open)) return;
if (!which) {
which = document.createElement('dialog');
which.className = 'which';
which.setAttribute('aria-labelledby', 'which-q');
which.addEventListener('cancel', e => { e.preventDefault(); shutWhich(); });
which.addEventListener('click', e => {
const c = e.target.closest('[data-type]');
if (c && asking) { c.setAttribute('aria-pressed', 'true'); setTimeout(answerWhich, 90, +c.dataset.type); } else if (e.target.closest('.which-x')) shutWhich();
});
which.addEventListener('close', () => { if (apple) rest(false); shutWhich(); }); // Android may close it by itself with its back gesture
if (apple) { which.setAttribute('aria-modal', 'true'); which.addEventListener('keydown', e => { if (e.key === 'Escape') shutWhich(); }); }
for (const k of ['pointerdown', 'wheel']) which.addEventListener(k, e => { if (e.target === which) shutWhich(); }, { passive: true }); // a touch anywhere else, or a swipe, takes it away
document.body.append(which);
}
const l = state.lang, thrift = navigator.connection?.saveData;
which.innerHTML = `<div class="which-in"><p id="which-q" tabindex="-1" autofocus></p><button type="button" class="which-x" aria-label="${l === 'es' ? 'Cerrar' : 'Close'}">${icon('plus')}</button>
<div class="which-all">${INDUSTRIES.map((x, i) => `<button type="button" class="t-${x.id}" data-type="${i}" aria-pressed="false" style="--i:${i}"><i>${thrift ? '' : `<img alt="" decoding="async" src="${develop(x.photo)}">`}</i><span>${x.label[l]}</span></button>`).join('')}</div></div>`;
asking = true;
const typed = touch && performance.now() - leftAt < 500;
if (typed) { bare = true; syncDock(); } // after the keyboard there is no bar yet: it comes back as the question
setTimeout(() => {
if (!asking) return;
which.style.setProperty('--at', `${Math.round(opening ? opening.at() : scrollY)}px`);
which.style.setProperty('--tall', `${innerHeight}px`);
if (apple) { which.show(); rest(true); } else which.showModal();
question($('#which-q'));
void which.offsetWidth;
which.classList.add('in');
opening?.draw(which.firstElementChild.offsetTop);
setTimeout(() => { bare = false; syncDock(); }, 400);
}, typed ? 200 : 0);
sayCover(0);
}
function shutWhich(flying) {
if (!asking) return;
asking = bare = false;
syncDock();
which.classList.remove('in');
opening?.draw(0);
setTimeout(() => { if (!asking) which.close(); }, calm ? 0 : 420);
if (flying) setTimeout(() => { if (!asking) sayCover(1); }, calm ? 0 : 1500); else sayCover(1); // by then the scroll has taken the words away
}
function answerWhich(i) {
if (!asking) return;
chooseType(i);
centerType(i);
shutWhich(true);
setTimeout(takeOff, calm ? 0 : 260); // when the question is the bar again: with the page already moving they would not meet
}
const flip = (b, attr = 'aria-pressed') => { const on = b.getAttribute(attr) !== 'true'; b.setAttribute(attr, String(on)); return on; };
const views = [null, agenda, messages, account];
function paintView() {
$('.a-view', app).innerHTML = views[memo.tab](now().id, state.lang, memo, read);
if (memo.tab === 2) lastWord();
}
function lastWord() {
const talk = $('.v-talk', app);
talk.scrollTop = talk.scrollHeight;
talk.classList.toggle('more', talk.scrollHeight > talk.clientHeight + 1);
}
function openTab(k) {
if (k === memo.tab) return;
memo.tab = k;
scr().classList.toggle('away', k > 0);
$$('[data-tab]', app).forEach((b, i) => {
if (i === k) { b.setAttribute('aria-current', 'true'); b.classList.remove('dot'); } else b.removeAttribute('aria-current');
});
if (k) paintView();
}
function book(on) {
if (on === memo.did) return;
if (now().id === 'logistics') { // confirming a delivery moves the truck to the next stop
const stops = $$('[data-check]', app);
if (on) { memo.stop = stops.find(c => c.getAttribute('aria-pressed') !== 'true'); memo.stop?.setAttribute('aria-pressed', 'true'); }
else { memo.stop?.setAttribute('aria-pressed', 'false'); memo.stop = null; }
updateApp(scr(), state.lang);
}
memo.did = on;
$('.a-cta', app).classList.toggle('did', on);
scr().classList.toggle('signed', on);
$('[data-tab="1"]', app).classList.toggle('dot', on && memo.tab !== 1);
if (memo.tab === 1) paintView();
paintDesk();
}
function ask(i) {
const [q, a] = answer(now().id, i, state.lang, read);
const talk = $('.v-talk', app);
const bubble = (cls, text) => {
const p = document.createElement('p');
p.className = cls; p.textContent = text;
talk.append(p); lastWord();
return p;
};
memo.said.push(i);
$(`[data-ask="${i}"]`, app).remove();
bubble('me new', q);
const p = bubble('new', '');
p.innerHTML = '<i></i><i></i><i></i>';
setTimeout(() => { p.textContent = a; if (talk.isConnected) lastWord(); }, calm ? 0 : 950);
}
function turnPhoto() {
const r = $('.a-reel', app), n = Math.round(r.scrollLeft / r.clientWidth) + 1;
r.scrollTo({ left: n > 2 ? 0 : n * r.clientWidth, behavior: calm ? 'auto' : 'smooth' });
}
app.addEventListener('scroll', e => {
if (e.target.className === 'a-reel') $('.a-cnt', app).textContent = `${Math.round(e.target.scrollLeft / e.target.clientWidth) + 1} / 3`;
}, { capture: true, passive: true });
app.addEventListener('input', () => updateApp(scr(), state.lang));
app.addEventListener('click', e => {
const b = e.target.closest('button');
if (!b) { if (e.target.closest('.a-reel')) turnPhoto(); return; }
const d = b.dataset;
app.classList.remove('fresh');
if ('tab' in d) openTab(+d.tab);
else if ('next' in d) turnPhoto();
else if ('fav' in d) flip(b);
else if ('go' in d) book(!memo.did);
else if ('ask' in d) ask(+d.ask);
else if ('set' in d) { memo.set[d.set] = flip(b); paintDesk(); }
else if ('flip' in d) memo.flip[d.flip] = flip(b, 'aria-checked');
else {
if (/clinic|legal|logistics|restaurant/.test(now().id)) { memo.stop = null; book(false); } // a change in the order, a new confirmation
if (d.pick) $$('[data-pick]', b.closest('[data-group]')).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
if (d.step) { const q = $(`[data-qty="${d.row}"]`, app); q.textContent = Math.min(9, Math.max(0, +q.textContent + +d.step)); }
if ('check' in d) flip(b);
updateApp(scr(), state.lang);
if (memo.did) paintDesk();
}
});
$('#site').addEventListener('click', e => {
const b = e.target.closest('[data-cta]');
if (b) b.classList.toggle('did', flip(b));
});
$('#desk').addEventListener('click', e => {
const b = e.target.closest('button');
if (!b) return;
const d = b.dataset, desk = $('#desk');
const back = Object.keys(d)[0];
if ('at' in d) memo.at = +d.at;
if ('bar' in d) memo.day = memo.day === +d.bar ? -1 : +d.bar;
if ('tell' in d) { if (d.tell in memo.told) delete memo.told[d.tell]; else memo.told[d.tell] = 1; }
paintDesk();
const same = $$(`[data-${back}]`, desk).find(x => x.dataset[back] === d[back]);
same?.focus({ preventScroll: true });
if (!calm) replay('at' in d ? $('.o-rows', desk) : 'bar' in d ? $('.kpi b', desk) : same.lastChild, 'hop');
});
$('#plat').addEventListener('click', e => {
const b = e.target.closest('button');
if (!b) return;
if ('new' in b.dataset) addAccount(books, now()); else changePlan(books, +b.dataset.acc);
paintPlat();
if (!calm) replay($$('.kpi b', $('#plat'))[1], 'hop');
$('new' in b.dataset ? '[data-new]' : `[data-acc="${b.dataset.acc}"]`, $('#plat')).focus({ preventScroll: true });
});
/* ---------- The page shows by itself what can be touched ----------
A light fingertip uses one control of each example, once, until the visitor touches any of them. */
let handled = calm;
let turn = 0;
const taught = new Set();
const SHOW = { broker: '[data-range]', dealer: '[data-pick="2"]', contractor: '[data-pick="1"]', clinic: '[data-pick="3"]', legal: '[data-check][aria-pressed="false"]', logistics: '[data-go]', restaurant: '[data-row="1"][data-step="1"]', other: '[data-pick="1"]' };
const wait = ms => new Promise(done => setTimeout(done, ms));
async function demonstrate(key, box, find, here) {
const mine = ++turn, ok = () => mine === turn && !handled && here() && !document.hidden;
if (handled || taught.has(key)) return;
await wait(1100);
const el = ok() && find();
if (!el) return;
taught.add(key);
const R = box.getBoundingClientRect(), r = el.getBoundingClientRect(), z = box.currentCSSZoom || 1; // on large monitors the cards are enlarged
const tip = document.createElement('i');
tip.className = 'tip';
box.append(tip);
const go = (x, y) => { tip.style.transform = `translate(${(x / z).toFixed(1)}px, ${(y / z).toFixed(1)}px)`; };
const y = r.top - R.top + r.height / 2;
const slider = el.type === 'range';
const knob = parseFloat(getComputedStyle(el).fontSize) * 1.8;
const at = () => r.left - R.left + knob / 2 + (r.width - knob) * ((el.value - el.min) / (el.max - el.min));
const x = () => (slider ? at() : r.left - R.left + r.width / 2);
go(x(), y + (slider ? 0 : 26));
void tip.offsetWidth;
tip.classList.add('in');
await wait(420);
if (ok()) { tip.classList.add('tap'); go(x(), y); await wait(260); }
if (ok() && slider) {
const from = +el.value, t0 = performance.now();
await new Promise(done => {
const step = t => {
const p = Math.min(1, (t - t0) / 2300);
if (!ok()) return done();
el.value = from + 15 * (1 - Math.cos(2 * Math.PI * p)) / 2;
el.dispatchEvent(new Event('input', { bubbles: true }));
go(at(), y);
if (p < 1) requestAnimationFrame(step); else done();
};
requestAnimationFrame(step);
});
} else if (ok()) { el.click(); await wait(180); }
tip.classList.remove('tap', 'in');
setTimeout(() => tip.remove(), 400);
}
function teach() {
const id = now().id;
if (landed && stage.classList.contains('on')) demonstrate(id, app, () => $(SHOW[id], app), () => stage.classList.contains('on') && now().id === id && memo.tab === 0);
}
addEventListener('pointerdown', e => { if (e.target.closest('#app, .deck')) { handled = true; root.classList.add('handled'); } }, { passive: true, capture: true });
$('#needs').addEventListener('click', e => {
const b = e.target.closest('button');
if (!b) return;
b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
paintLinks();
});
const onEsPage = /\/es\/?(index\.html)?$/.test(location.pathname);
function setLang(l) {
if (l === state.lang) return;
if (onEsPage && l === 'en') { location.href = '../'; return; }
state.lang = l;
root.lang = l;
document.title = TITLES[l];
if (!onEsPage) {
const u = new URL(location.href);
if (l === 'es') u.searchParams.set('lang', 'es'); else u.searchParams.delete('lang');
history.replaceState(null, '', u);
}
settleTypes();
paintDemo();
if (opening) opening.refit(); else homeChips(); // the headline can take another line: the phoenix keeps to the space it leaves
keepType();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('[data-home]').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });
if (!/iPhone|iPad|iPod/.test(navigator.userAgent)) $$('[data-vcf]').forEach(a => a.setAttribute('download', 'Fenix-Solutions.vcf'));
const dock = $('#dock');
let typing = false;
let closing = false;
const syncDock = () => { dock.classList.toggle('off', typing || closing || bare); $('.hem-foot').classList.toggle('off', typing || closing); };
const touch = matchMedia('(pointer: coarse)').matches;
for (const field of [biz, trade]) {
field.addEventListener('focus', () => { typing = true; syncDock(); if (touch) opening?.freeze(true); });
field.addEventListener('blur', () => { typing = false; leftAt = performance.now(); syncDock(); if (touch) opening?.freeze(false); });
}
new IntersectionObserver(([e]) => { closing = e.isIntersecting; syncDock(); }, { rootMargin: '0px 0px -45% 0px' }).observe($('#contact'));
for (const [hem, line] of [['.hem-top', '-2% 0px -97% 0px'], ['.hem-foot', '-87% 0px -12% 0px']]) {
const el = $(hem), light = new Set();
const eye = new IntersectionObserver(list => {
list.forEach(e => (e.isIntersecting ? light.add(e.target) : light.delete(e.target)));
el.classList.toggle('light', light.size > 0);
}, { rootMargin: line });
$$('.day').forEach(s => eye.observe(s));
}
const scene = $('#scene');
const shots = $$('.shot');
const caps = $$('.cap');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = x => 1 - (1 - x) ** 3;
const line = $('#line');
const steps = [...line.children];
function drawLine(vh) {
const r = line.getBoundingClientRect();
if (r.top > vh || r.bottom < 0) return;
const reach = innerWidth >= 1000 ? clamp((vh * 0.86 - r.top) / (vh * 0.42)) : clamp((vh * 0.72 - r.top) / r.height);
steps.forEach((s, i) => {
s.style.setProperty('--d', clamp(reach * steps.length - i).toFixed(3));
s.style.setProperty('--s', reach * steps.length > i - 0.02 ? 1 : 0.5);
});
}
const types = $('#types');
function homeChips(geo) {
const wide = innerWidth >= 1000;
const above = !wide && geo?.on && geo.roomy;
const home = wide ? $('.hero-copy') : above ? stage : $('#after');
if (types.parentNode !== home) { home.insertBefore(types, wide ? $('.hero-cta') : above ? null : home.firstChild); keepType(); }
}
function wakeMark() {
const mark = $('#mark'), { dir, v } = $('#film').dataset, N = 24;
const cv = document.createElement('canvas'), cx = cv.getContext('2d', { alpha: false });
let pics = null, on = false, drew = 0;
cv.width = 720; cv.height = 818;
const paint = t => {
const p = t / 4600 * N % N, i = p | 0;
cx.drawImage(pics[i], 0, 0);
cx.globalAlpha = p - i; cx.drawImage(pics[(i + 1) % N], 0, 0); cx.globalAlpha = 1;
cx.globalCompositeOperation = 'lighten'; cx.fillStyle = '#050507'; cx.fillRect(0, 0, 720, 818); cx.globalCompositeOperation = 'source-over';
};
const beat = t => { if (on && pics) { if (t - drew > 28) { drew = t; paint(t); } requestAnimationFrame(beat); } };
const pic = i => new Promise(done => { const m = new Image(); m.onload = () => done(m); m.onerror = () => done(null); m.src = `${dir}c/${String(i).padStart(2, '0')}.avif?v=${v}`; });
new IntersectionObserver(async ([e], eye) => {
if (!e.isIntersecting || !/\.avif/.test($('#film img').currentSrc)) return;
eye.disconnect();
const all = await Promise.all(Array.from({ length: N }, (_, i) => pic(i)));
if (all.every(Boolean)) { pics = all; paint(0); mark.append(cv); requestAnimationFrame(beat); }
}, { rootMargin: '1000px 0px' }).observe(mark);
new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(beat); }).observe(mark);
}
let ticking = false;
let look = [0, 0];
let card = -1;
let near = 9; // how far the card on show is from its place
function frame() {
ticking = false;
const vh = innerHeight;
if (scrollY < vh * 3) {
stage.style.setProperty('--ry', `${look[0].toFixed(2)}deg`);
stage.style.setProperty('--rx', `${look[1].toFixed(2)}deg`);
}
drawLine(vh);
const r = scene.getBoundingClientRect();
if (r.top > vh || r.bottom < 0) return;
const p = clamp(-r.top / (r.height - vh)) * 3;
const active = Math.min(2, Math.floor(p + 0.45)); // the words change when the new card covers half of the one before
near = Math.abs(p - active);
if (active !== card && near < 0.12) {
card = active;
if (card) demonstrate(`card${card}`, shots[card].firstElementChild, () => $(card === 1 ? '[data-tell]' : '[data-new]', shots[card]), () => card === active && near < 0.4);
}
const wide = innerWidth >= 1000;
shots.forEach((s, i) => {
const enter = i === 0 ? 1 : ease(clamp((p - i + 0.72) / 0.72));
const depth = shots.length - 1 === i ? 0 : ease(clamp((p - i - 0.28) / 0.72));
const next = i === 0 && p > 1.28 ? ease(clamp((p - 1.28) / 0.72)) : 0;
const gap = wide ? 34 : 13;
const y = (1 - enter) * vh * 1.1 + i * gap;
s.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${(1 - (depth + next) * 0.045).toFixed(4)})`;
s.classList.toggle('under', depth > 0 && (1 - depth) * vh * 1.1 < 84); // the next card is about to cover it
});
caps.forEach((c, i) => {
c.classList.toggle('on', i === active);
c.style.setProperty('--f', clamp(i ? p - i + 0.45 : 0.28 + p * 1.31).toFixed(3));
});
}
const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
if (!calm) {
root.classList.add('live');
wakeMark();
opening = openFilm({ onLayout: homeChips, onFirst: lightUp, onFull: stock, onLand: on => { paintTypes(); if (on) { landed = true; hang(); teach(); } } });
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue, { passive: true });
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
$('#top').addEventListener('pointermove', e => { look = [(e.clientX / innerWidth - 0.72) * 13, (0.5 - e.clientY / innerHeight) * 7]; queue(); }, { passive: true });
}
}
const type = INDUSTRIES.findIndex(x => x.id === query.get('type'));
if (type >= 0) { state.ind = type; state.touched = true; }
const preset = query.get('for');
if (preset) { biz.value = preset.slice(0, 28); state.name = biz.value.trim(); }
if (state.name && !state.touched) state.ind = GENERAL;
trade.value = (query.get('trade') || '').slice(0, 30); state.trade = clean(trade.value);
if (state.lang === 'es') document.title = TITLES.es;
if (!opening) { homeChips(); addEventListener('resize', () => homeChips(), { passive: true }); }
paintDemo();
keepType();
queue();
document.fonts?.ready.then(() => { fitName(); keepType(); });
})();
