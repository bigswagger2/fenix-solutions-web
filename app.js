(()=>{'use strict';
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const tr = (v, lang) => (typeof v === 'string' ? v : v[lang]);
const icon = id => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
const monthly = (price, down, months, apr = 0.079) => {
const r = apr / 12;
return ((price - down) * r) / (1 - (1 + r) ** -months);
};
const roofArt = () => {
let tiles = '';
for (let r = 0; r < 5; r++) {
const y = 26 + r * 9;
const half = 52 + r * 9.6;
for (let x = 150 - half + (r % 2 ? 7 : 0); x < 150 + half - 4; x += 14) tiles += `M${x.toFixed(1)} ${y}v7`;
tiles += `M${(150 - half).toFixed(1)} ${y + 8}H${(150 + half).toFixed(1)}`;
}
return `<svg viewBox="34 0 232 130" class="art-svg" aria-hidden="true">
<circle cx="246" cy="8" r="13" fill="var(--acc2)"/>
<path d="M-300 500V112C-150 124-60 122 0 108c38-14 74-12 112-4s120 8 188-8c80-16 180-6 300 10v394z" fill="var(--soft2)"/>
<g class="house"><path d="M82 66h136v52H82z" fill="#fff"/>
<g class="roof"><path d="M100 20h100l50 48H50z" fill="var(--acc)"/>
<path d="${tiles}" stroke="#fff" stroke-opacity=".34" stroke-width="1.6" fill="none"/></g>
<path d="M138 84h24v34h-24z" fill="var(--ink)"/><path d="M96 82h26v18H96zM178 82h26v18h-26z" fill="var(--soft)"/></g>
</svg>`;
};
const flowerArt = () => {
let p = '';
for (let i = 0; i < 9; i++) p += `<ellipse cx="150" cy="34" rx="17" ry="35" transform="rotate(${i * 40} 150 68)" fill="var(--acc)" fill-opacity="${i % 2 ? 0.5 : 0.78}"/>`;
return `<svg viewBox="0 0 300 130" class="art-svg" aria-hidden="true"><circle cx="66" cy="112" r="58" fill="var(--soft2)"/><circle cx="252" cy="20" r="44" fill="var(--soft2)"/><g class="bloom"><g class="flower">${p}<circle cx="150" cy="68" r="12" fill="var(--acc2)"/></g></g></svg>`;
};
const carArt = () => `<svg viewBox="0 0 300 130" class="art-svg" aria-hidden="true">
<path d="M-300 106h900v400h-900z" fill="var(--soft2)"/><g class="car"><ellipse cx="152" cy="109" rx="132" ry="6" fill="#000" fill-opacity=".4"/>
<path d="M14 82c-2-12 4-20 20-23l44-7c18-14 40-26 72-27 34-1 56 11 78 26 24 2 48 6 58 15 6 6 5 16 0 20l-24 2a22 22 0 0 0-44 0l-114 1a22 22 0 0 0-44 0l-36-1c-6-1-9-3-10-6z" fill="var(--acc)"/>
<path d="M94 51c14-11 31-18 52-19l2 20zM156 32c24 0 41 8 55 19l-53 1z" fill="var(--bg)"/>
<path d="M272 62l14 6-12 3zM18 66l14-3-3 7z" fill="#fff"/>
<g class="wheel"><circle cx="82" cy="89" r="18" fill="#050507"/><circle cx="82" cy="89" r="10" fill="#C9D0D6"/><path d="M82 79v20M72 89h20" stroke="#050507" stroke-width="2.4"/></g>
<g class="wheel"><circle cx="240" cy="88" r="18" fill="#050507"/><circle cx="240" cy="88" r="10" fill="#C9D0D6"/><path d="M240 78v20M230 88h20" stroke="#050507" stroke-width="2.4"/></g></g>
</svg>`;
const poleArt = () => '<div class="pole" aria-hidden="true"><i></i></div>';
const BOX_POS = [[150, 88], [112, 88], [188, 88], [131, 66], [169, 66], [150, 44], [74, 88], [226, 88], [93, 66], [207, 66]];
const boxesArt = n => `<svg viewBox="58 14 184 112" class="art-svg" aria-hidden="true"><path d="M-300 108h900v400h-900z" fill="var(--soft2)"/>${BOX_POS.map(([x, y], i) => `<g class="box${i < n ? ' on' : ''}"><path d="M${x - 18} ${y - 2}h36v22h-36z" fill="#D8A66A"/><path d="M${x - 18} ${y - 2}h36v5h-36z" fill="#B98448"/><path d="M${x - 5} ${y - 2}h10v9h-10z" fill="#F3E3C8"/></g>`).join('')}</svg>`;
const PLATES = [
'<circle cx="24" cy="24" r="23" fill="#fff"/><circle cx="24" cy="24" r="17" fill="#55672A"/><circle cx="18" cy="19" r="6" fill="#E9B44C"/><circle cx="31" cy="21" r="5" fill="#C8452F"/><circle cx="24" cy="31" r="6.5" fill="#F4E9CF"/>',
'<circle cx="24" cy="24" r="23" fill="#fff"/><path d="M8 25c7-10 20-11 27-2l6-5v14l-6-5c-7 8-20 7-27-2z" fill="#D98B5F"/><circle cx="15" cy="24" r="1.7" fill="#2B2412"/><path d="M22 34c5 3 10 2 13-1" stroke="#55672A" stroke-width="3" fill="none" stroke-linecap="round"/>',
'<circle cx="24" cy="24" r="23" fill="#fff"/><circle cx="24" cy="24" r="16" fill="#C9974B"/><circle cx="24" cy="24" r="13" fill="#F6D857"/><path d="M24 11v26M11 24h26M15 15l18 18M33 15L15 33" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/>',
];
const plate = i => `<svg viewBox="0 0 48 48" class="plate" aria-hidden="true">${PLATES[i]}</svg>`;
const platesArt = () => `<div class="plates" aria-hidden="true">${plate(1)}${plate(0)}${plate(2)}</div>`;
const signArt = () => `<svg viewBox="0 0 300 130" class="art-svg" aria-hidden="true">
<g class="doc"><path d="M70 14h132l28 28v88H70z" fill="#fff"/><path d="M202 14l28 28h-28z" fill="var(--soft2)"/>
<path d="M90 40h84M90 54h118M90 68h100" stroke="var(--soft2)" stroke-width="6" stroke-linecap="round"/>
<path d="M90 112h120" stroke="var(--ink)" stroke-opacity=".3" stroke-width="1.6"/>
<path class="ink" pathLength="1" d="M96 106c10-26 20-30 18-12s-6 16 6 2 14-10 12 0 8 4 14-6 10-6 8 2 12 2 20-8 14 2 32-4" fill="none" stroke="var(--acc2)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`;
const pick = (group, items, on) => `<div class="a-pick" data-group="${group}">${items.map((x, i) => `<button type="button" data-pick="${i}" aria-pressed="${i === on}">${x}</button>`).join('')}</div>`;
const stepper = (i, q, lang, what) => `<span class="a-step"><button type="button" data-step="-1" data-row="${i}" aria-label="${lang === 'es' ? 'Quitar' : 'Remove'} ${what}">${icon('minus')}</button><b data-qty="${i}">${q}</b><button type="button" data-step="1" data-row="${i}" aria-label="${lang === 'es' ? 'Agregar' : 'Add'} ${what}">${icon('plus')}</button></span>`;
const DAYS = { en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], es: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'] };
const TIMES = ['10:00', '1:30', '4:00'];
const TERMS = [48, 60, 72];
const CAR = { price: 32900, down: 4000 };
const BARBERS = [['Leo', '2:30'], ['Mia', '3:15'], ['Chris', '4:00']];
const DISHES = [[{ en: 'House bowl', es: 'Bowl fresco' }, 14], [{ en: 'Grilled fish', es: 'Pescado' }, 19], [{ en: 'Lemon tart', es: 'Tarta' }, 8]];
const STOCK = [[{ en: 'Cooking oil', es: 'Aceite de cocina' }, { en: '6 bottles', es: '6 botellas' }, 48], [{ en: 'Paper cups', es: 'Vasos de papel' }, { en: '1,000 units', es: '1,000 unidades' }, 62]];
const INDUSTRIES = [
{
id: 'contractor',
label: { en: 'Contractor', es: 'Contratista' },
sample: { en: 'Rivera Roofing', es: 'Rivera Roofing' },
kind: { en: 'Roofing and remodeling', es: 'Techos y remodelación' },
art: roofArt,
app: l => ({
title: { en: 'Get your roof estimate', es: 'Calcula tu techo' }[l],
body: `<label class="a-range"><span>${{ en: 'Roof size', es: 'Tamaño del techo' }[l]}<b data-out="size">2,200 sq ft</b></span><input type="range" min="1000" max="4000" step="100" value="2200" data-range></label>
<div class="a-total"><span>${{ en: 'Your estimate', es: 'Tu estimado' }[l]}<small>${{ en: 'Materials and labor', es: 'Con mano de obra' }[l]}</small></span><b data-out="total">$14,300</b></div>`,
cta: { en: 'Request inspection', es: 'Pedir inspección' }[l],
done: { en: 'Inspection requested', es: 'Inspección solicitada' }[l],
}),
site: {
h: { en: 'A new roof, with the price up front.', es: 'Techo nuevo, con el precio claro.' },
p: { en: 'Get your estimate in a minute and pick your inspection day.', es: 'Calcula tu estimado en un minuto y elige el día de inspección.' },
cta: { en: 'Get my estimate', es: 'Calcular mi techo' },
nav: { en: ['Projects', 'Services', 'Reviews'], es: ['Proyectos', 'Servicios', 'Reseñas'] },
},
desk: {
metric: { en: ['Signed this week', '$41,300'], es: ['Firmado esta semana', '$41,300'] },
bars: [38, 52, 44, 70, 61, 88, 74],
rows: [
[{ en: 'Full roof, 3,200 sq ft', es: 'Techo completo, 3,200 sq ft' }, 'Karen T.', { en: 'Deposit paid', es: 'Inicial pagado' }, 'ok'],
[{ en: 'Kitchen remodel', es: 'Remodelación de cocina' }, 'Luis M.', { en: 'Signed', es: 'Firmado' }, 'ok'],
[{ en: 'Gutter repair', es: 'Reparación de canales' }, 'Dana W.', { en: 'Quote sent', es: 'Cotización enviada' }, 'new'],
],
},
},
{
id: 'clinic',
label: { en: 'Clinic or MedSpa', es: 'Clínica o MedSpa' },
sample: { en: 'Alma MedSpa', es: 'Alma MedSpa' },
kind: { en: 'Skin and wellness', es: 'Piel y bienestar' },
art: flowerArt,
app: l => ({
title: { en: 'Book your visit', es: 'Agenda tu visita' }[l],
body: `<div class="a-line"><span>${{ en: 'Facial consultation', es: 'Consulta facial' }[l]}<small>45 min</small></span><b>$120</b></div>
${pick('day', DAYS[l], 1)}${pick('time', TIMES, 1)}`,
cta: `${{ en: 'Confirm', es: 'Confirmar' }[l]} <span data-out="slot">${DAYS[l][1]} 1:30</span>`,
done: { en: 'Booked, reminder scheduled', es: 'Lista, con recordatorio' }[l],
}),
site: {
h: { en: 'Feel good in your own skin.', es: 'Siéntete bien en tu piel.' },
p: { en: 'See treatments, choose your specialist and book day or night.', es: 'Mira los tratamientos, elige especialista y agenda a cualquier hora.' },
cta: { en: 'Book a consultation', es: 'Agendar consulta' },
nav: { en: ['Treatments', 'Team', 'Prices'], es: ['Tratamientos', 'Equipo', 'Precios'] },
},
desk: {
metric: { en: ['Visits this week', '64'], es: ['Citas esta semana', '64'] },
bars: [60, 72, 55, 80, 92, 40, 18],
rows: [
[{ en: 'Laser session', es: 'Sesión láser' }, 'Rachel T.', { en: 'Checked in', es: 'En recepción' }, 'ok'],
[{ en: 'Facial consultation', es: 'Consulta facial' }, 'Sofía M.', { en: 'Form complete', es: 'Ficha lista' }, 'ok'],
[{ en: 'Follow-up', es: 'Seguimiento' }, 'Carlos D.', { en: 'Reminder sent', es: 'Aviso enviado' }, 'new'],
],
},
},
{
id: 'dealer',
label: { en: 'Car dealer', es: 'Dealer de carros' },
sample: { en: 'Norte Motors', es: 'Norte Motors' },
kind: { en: 'Used and certified cars', es: 'Carros usados y certificados' },
art: carArt,
app: l => ({
title: { en: '2023 sport sedan', es: 'Sedán deportivo 2023' }[l],
body: `<div class="a-line"><span>$32,900<small>${{ en: '18,400 miles, clean title', es: '18,400 millas, título limpio' }[l]}</small></span></div>
${pick('term', TERMS.map(m => `${m} ${l === 'es' ? 'meses' : 'mo'}`), 1)}
<div class="a-total"><span>${{ en: 'Monthly payment', es: 'Pago mensual' }[l]}<small>${{ en: '$4,000 down, estimated', es: 'Estimado, $4,000 inicial' }[l]}</small></span><b data-out="total">${money(monthly(CAR.price, CAR.down, 60))}</b></div>`,
cta: { en: 'Book a test drive', es: 'Agendar prueba' }[l],
done: { en: 'Test drive booked', es: 'Prueba agendada' }[l],
}),
site: {
h: { en: 'Find it tonight. Drive it tomorrow.', es: 'Encuéntralo hoy. Manéjalo mañana.' },
p: { en: 'Live inventory, real payments and test drives in one tap.', es: 'Inventario en vivo, pagos claros y prueba de manejo en un toque.' },
cta: { en: 'See inventory', es: 'Ver inventario' },
nav: { en: ['Inventory', 'Financing', 'Trade-in'], es: ['Inventario', 'Financiamiento', 'Tu usado'] },
},
desk: {
metric: { en: ['Buyers this week', '68'], es: ['Compradores esta semana', '68'] },
bars: [45, 40, 58, 66, 84, 96, 50],
rows: [
[{ en: 'Sport sedan 2023', es: 'Sedán deportivo 2023' }, 'Marcus B.', { en: 'Test drive, 4 PM', es: 'Prueba, 4 PM' }, 'ok'],
[{ en: 'Family SUV 2022', es: 'SUV familiar 2022' }, 'Elena R.', { en: 'Pre-approved', es: 'Preaprobado' }, 'ok'],
[{ en: 'Pickup 2021', es: 'Pickup 2021' }, 'Joe P.', { en: 'New lead', es: 'Cliente nuevo' }, 'new'],
],
},
},
{
id: 'barber',
label: { en: 'Barber or salon', es: 'Barbería o salón' },
sample: { en: 'Oak Street Barbers', es: 'Barbería Central' },
kind: { en: 'Cuts, color and beard', es: 'Cortes, color y barba' },
art: poleArt,
app: l => ({
title: { en: 'Choose your barber', es: 'Elige tu barbero' }[l],
body: `<div class="a-people" data-group="barber">${BARBERS.map(([n, h], i) => `<button type="button" data-pick="${i}" aria-pressed="${i === 0}"><i>${n[0]}</i><b>${n}</b><small>${h} PM</small></button>`).join('')}</div>
<div class="a-line"><span>${{ en: 'Cut and beard', es: 'Corte y barba' }[l]}<small>${{ en: '$10 deposit holds your chair', es: 'Apártala con $10' }[l]}</small></span><b>$45</b></div>`,
cta: `${{ en: 'Book', es: 'Reservar con' }[l]} <span data-out="slot">Leo, 2:30</span>`,
done: { en: 'Your chair is held', es: 'Tu silla está apartada' }[l],
}),
site: {
h: { en: 'Your chair is waiting.', es: 'Tu silla te espera.' },
p: { en: 'Pick your barber and your time. No calls, no waiting in line.', es: 'Elige barbero y hora. Sin llamar y sin hacer fila.' },
cta: { en: 'Book a chair', es: 'Reservar silla' },
nav: { en: ['Barbers', 'Services', 'Shop'], es: ['Barberos', 'Servicios', 'Tienda'] },
},
desk: {
metric: { en: ['Chairs booked today', '31 / 36'], es: ['Sillas reservadas hoy', '31 / 36'] },
bars: [30, 44, 52, 60, 88, 100, 36],
rows: [
[{ en: 'Cut and beard', es: 'Corte y barba' }, 'Andre K.', { en: 'With Leo, 2:30', es: 'Con Leo, 2:30' }, 'ok'],
[{ en: 'Color', es: 'Color' }, 'Paula V.', { en: 'With Mia, 3:15', es: 'Con Mia, 3:15' }, 'ok'],
[{ en: 'Kids cut', es: 'Corte de niño' }, 'Sam R.', { en: 'Waitlist', es: 'En espera' }, 'new'],
],
},
},
{
id: 'restaurant',
label: { en: 'Restaurant', es: 'Restaurante' },
sample: { en: 'Olivo Kitchen', es: 'Cocina Olivo' },
kind: { en: 'Pickup and catering', es: 'Para llevar y catering' },
art: platesArt,
app: l => ({
title: { en: 'Order for pickup', es: 'Pide para llevar' }[l],
body: `<div class="a-items">${DISHES.map(([n, p], i) => `<div class="a-item">${plate(i)}<span>${n[l]}<small>$${p}</small></span>${stepper(i, i === 0 ? 1 : 0, l, n[l])}</div>`).join('')}</div>`,
cta: `${{ en: 'Order', es: 'Pedir' }[l]} <span data-out="total">$14</span>`,
done: { en: 'Sent to the kitchen', es: 'Enviado a la cocina' }[l],
}),
site: {
h: { en: 'Order straight from our kitchen.', es: 'Pide directo a nuestra cocina.' },
p: { en: 'Pickup in 20 minutes, or let us cook for your next event.', es: 'Recoge en 20 minutos, o cocinamos para tu próximo evento.' },
cta: { en: 'Order now', es: 'Pedir ahora' },
nav: { en: ['Menu', 'Catering', 'Reserve'], es: ['Menú', 'Catering', 'Reservar'] },
},
desk: {
metric: { en: ['Direct orders today', '87'], es: ['Pedidos directos hoy', '87'] },
bars: [42, 38, 50, 62, 90, 98, 76],
rows: [
[{ en: '2 bowls, 1 tart', es: '2 bowls, 1 tarta' }, 'Nina S.', { en: 'Ready', es: 'Listo' }, 'ok'],
[{ en: 'Catering for 40', es: 'Catering para 40' }, 'Oak Dental', { en: 'Quote approved', es: 'Cotización aprobada' }, 'ok'],
[{ en: 'Grilled fish', es: 'Pescado a la plancha' }, 'Omar L.', { en: 'Cooking', es: 'En cocina' }, 'new'],
],
},
},
{
id: 'legal',
label: { en: 'Law, tax or real estate', es: 'Legal, taxes o real estate' },
sample: { en: 'Vega Tax & Law', es: 'Vega Legal y Taxes' },
kind: { en: 'Client portal', es: 'Portal de clientes' },
art: signArt,
app: l => ({
title: { en: 'Two steps left', es: 'Te faltan dos pasos' }[l],
body: `<div class="a-checks">${[{ en: 'Photo ID', es: 'Identificación' }, { en: 'Last tax return', es: 'Última declaración' }, { en: 'Bank statements', es: 'Estados de cuenta' }].map((n, i) => `<button type="button" data-check aria-pressed="${i === 0}"><i>${icon('check')}</i>${n[l]}</button>`).join('')}</div>`,
cta: { en: 'Sign and send', es: 'Firmar y enviar' }[l],
done: { en: 'Signed and received', es: 'Firmado y recibido' }[l],
}),
site: {
h: { en: 'Your case, organized from day one.', es: 'Tu caso, en orden desde el primer día.' },
p: { en: 'Upload documents, sign and book your paid consultation online.', es: 'Sube documentos, firma y agenda tu consulta pagada en línea.' },
cta: { en: 'Book a consultation', es: 'Agendar consulta' },
nav: { en: ['Services', 'Team', 'Client login'], es: ['Servicios', 'Equipo', 'Mi portal'] },
},
desk: {
metric: { en: ['Paid consultations', '19'], es: ['Consultas pagadas', '19'] },
bars: [66, 58, 74, 70, 82, 24, 12],
rows: [
[{ en: 'Business tax filing', es: 'Taxes de empresa' }, 'Ruiz LLC', { en: 'Documents complete', es: 'Documentos listos' }, 'ok'],
[{ en: 'Home closing', es: 'Cierre de casa' }, 'The Parkers', { en: 'Signed', es: 'Firmado' }, 'ok'],
[{ en: 'First consultation', es: 'Primera consulta' }, 'Aisha N.', { en: 'Tomorrow, 11 AM', es: 'Mañana, 11 AM' }, 'new'],
],
},
},
{
id: 'distributor',
label: { en: 'Distributor', es: 'Distribuidora' },
sample: { en: 'Costa Supply', es: 'Distribuidora Costa' },
kind: { en: 'Wholesale orders', es: 'Pedidos al por mayor' },
art: () => boxesArt(3),
app: l => ({
title: { en: 'Reorder in seconds', es: 'Repite tu pedido' }[l],
body: `<div class="a-items">${STOCK.map(([n, u, p], i) => `<div class="a-item"><span>${n[l]}<small>${u[l]}, $${p}</small></span>${stepper(i, i === 0 ? 2 : 1, l, n[l])}</div>`).join('')}</div>
<div class="a-line"><span>${{ en: 'Next route', es: 'Próxima ruta' }[l]}<small>${{ en: 'Tomorrow, 7 to 9 AM', es: 'Mañana, 7 a 9 AM' }[l]}</small></span></div>`,
cta: `${{ en: 'Place order', es: 'Hacer pedido' }[l]} <span data-out="total">$158</span>`,
done: { en: 'On tomorrow’s route', es: 'En la ruta de mañana' }[l],
}),
site: {
h: { en: 'Restock before you run out.', es: 'Repón antes de que se acabe.' },
p: { en: 'Your prices, your usual order and your delivery day, online.', es: 'Tus precios, tu pedido de siempre y tu día de entrega, en línea.' },
cta: { en: 'Open my account', es: 'Entrar a mi cuenta' },
nav: { en: ['Catalog', 'Routes', 'Invoices'], es: ['Catálogo', 'Rutas', 'Facturas'] },
},
desk: {
metric: { en: ['Orders on route', '14'], es: ['Pedidos en ruta', '14'] },
bars: [80, 62, 74, 58, 90, 44, 10],
rows: [
[{ en: 'Weekly order', es: 'Pedido semanal' }, 'Café Luna', { en: 'Out for delivery', es: 'En camino' }, 'ok'],
[{ en: '40 boxes, paper cups', es: '40 cajas de vasos' }, 'North Deli', { en: 'Invoiced', es: 'Facturado' }, 'ok'],
[{ en: 'Cooking oil', es: 'Aceite de cocina' }, { en: 'Warehouse', es: 'Almacén' }, { en: 'Low stock', es: 'Poco inventario' }, 'new'],
],
},
},
];
function appScreen(ind, l) {
const a = ind.app(l);
return `<div class="scr t-${ind.id}" data-ind="${ind.id}">
<div class="a-status" aria-hidden="true"><b>9:41</b><span>${icon('signal')}${icon('battery')}</span></div>
<div class="a-top"><span class="a-ico" data-ini aria-hidden="true"></span><span class="a-id"><b data-name></b><small>${tr(ind.kind, l)}</small></span></div>
<div class="a-art">${ind.art()}</div>
<p class="a-title">${a.title}</p>
<div class="a-body">${a.body}</div>
<button type="button" class="a-cta" data-go><span class="go">${a.cta}</span><span class="ok">${icon('check')}${a.done}</span></button>
<div class="a-tabs" aria-hidden="true">${icon('home')}${icon('cal')}${icon('chat')}${icon('user')}</div>
</div>`;
}
function siteScreen(ind, l) {
const s = ind.site;
return `<div class="web t-${ind.id}">
<div class="w-nav"><b data-name></b><span>${s.nav[l].map(x => `<i>${x}</i>`).join('')}</span></div>
<div class="w-hero"><div><p class="w-h">${s.h[l]}</p><p class="w-p">${s.p[l]}</p><span class="w-cta">${s.cta[l]}</span></div><div class="w-art">${ind.art()}</div></div>
</div>`;
}
function deskScreen(ind, l) {
const d = ind.desk;
const week = l === 'es' ? 'LMMJVSD' : 'MTWTFSS';
return `<div class="ops t-${ind.id}">
<div class="o-top"><b data-name></b><span>${l === 'es' ? 'Hoy' : 'Today'}</span></div>
<div class="o-sum"><p><span>${d.metric[l][0]}</span><b>${d.metric[l][1]}</b></p>
<div class="o-bars" aria-hidden="true">${d.bars.map((h, i) => `<i style="--h:${h}%"${i === 4 ? ' class="hi"' : ''}><s>${week[i]}</s></i>`).join('')}</div></div>
<ul class="o-rows">${d.rows.map(([what, who, st, tone]) => `<li><span><b>${tr(what, l)}</b><small>${tr(who, l)}</small></span><em class="${tone}">${tr(st, l)}</em></li>`).join('')}</ul>
</div>`;
}
function platformScreen(ind, l) {
const tenants = INDUSTRIES.filter(x => x !== ind);
const ini = n => n.split(' ').filter(w => /\w/.test(w)).slice(0, 2).map(w => w[0]).join('');
return `<div class="plat">
<div class="o-top"><b data-name></b><span>${l === 'es' ? 'Cuentas' : 'Accounts'}</span></div>
<div class="p-grid">${tenants.map(x => `<div class="t-${x.id}"><i>${ini(x.sample[l])}</i><p><b>${x.sample[l]}</b><small>${x.kind[l]}</small></p></div>`).join('')}</div>
<div class="p-foot"><span>${l === 'es' ? '6 cuentas activas' : '6 active accounts'}</span><b>${icon('plus')}${l === 'es' ? 'Nueva cuenta' : 'New account'}</b></div>
</div>`;
}
function updateApp(scr, lang) {
const out = (k, v) => { const e = scr.querySelector(`[data-out="${k}"]`); if (e) e.textContent = v; };
const on = g => [...scr.querySelectorAll(`[data-group="${g}"] [data-pick]`)].findIndex(b => b.getAttribute('aria-pressed') === 'true');
const qty = () => [...scr.querySelectorAll('[data-qty]')].map(b => +b.textContent);
switch (scr.dataset.ind) {
case 'contractor': {
const v = +scr.querySelector('[data-range]').value;
out('size', `${v.toLocaleString('en-US')} sq ft`);
out('total', money(v * 6.5));
scr.style.setProperty('--k', (0.84 + ((v - 1000) / 3000) * 0.28).toFixed(3));
scr.style.setProperty('--fill', `${((v - 1000) / 3000) * 100}%`);
break;
}
case 'clinic': out('slot', `${DAYS[lang][on('day')]} ${TIMES[on('time')]}`); break;
case 'dealer': out('total', money(monthly(CAR.price, CAR.down, TERMS[on('term')]))); break;
case 'barber': out('slot', BARBERS[on('barber')].join(', ')); break;
case 'restaurant': out('total', money(qty().reduce((s, q, i) => s + q * DISHES[i][1], 0))); break;
case 'distributor': {
const q = qty();
out('total', money(q.reduce((s, n, i) => s + n * STOCK[i][2], 0)));
const n = q.reduce((a, b) => a + b, 0);
scr.querySelectorAll('.box').forEach((b, i) => b.classList.toggle('on', i < n));
break;
}
}
}
const FILM = 72;
const LOOP = 24;
const BREATH = 4600;
const BAND = [346 / 1920, 1228 / 1920];
function openFilm({ onLayout, onAlive }) {
const root = document.documentElement;
const [hero, track, stage, box, copy] = ['#top', '#track', '#stage', '#film', '.hero-copy'].map(s => document.querySelector(s));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const soft = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const still = box.querySelector('img');
const cv = document.createElement('canvas');
const cx = cv.getContext('2d', { alpha: false });
const film = [];
const loop = [];
let geo = {}, cur = 0, goal = 0, seen = -1, frozen = null, held = 0, ride = 0, busy = false;
let alive = false, breath = 0, mix = 0, born = 0, before = 0;
const order = [];
for (const step of [6, 2, 1]) for (let i = step === 6 ? 6 : 0; i < FILM; i += step) if (i && !order.includes(i)) order.push(i);
order.splice(4, 0, ...order.splice(order.indexOf(FILM - 1), 1));
const beats = Array.from({ length: LOOP }, (_, i) => i);
const fetchPic = name => new Promise(done => {
const m = new Image();
m.fetchPriority = 'low';
m.onload = () => done(m);
m.onerror = () => done(null);
m.src = `${box.dataset.dir}${name}.webp?v=${box.dataset.v}`;
});
const again = new Set();
const two = i => String(i).padStart(2, '0');
async function worker() {
while (order.length || beats.length) {
const breathing = beats.length && (!order.length || (order.length <= FILM - 13 && goal === 0));
const i = (breathing ? beats : order).shift();
const name = (breathing ? 'i' : 'f') + two(i);
const m = await fetchPic(name);
if (!m) { if (!again.has(name)) { again.add(name); (breathing ? beats : order).push(i); } continue; } // one more try on a shaky connection
if (breathing) { loop[i] = m; if (loop.filter(Boolean).length === LOOP) { alive = true; rest(); onAlive(paintLoop); } } else { film[i] = m; if (cur > 0) paint(true); }
}
}
function paint(force) {
let i = Math.round(cur * (FILM - 1));
for (let d = 1; !film[i] && d < FILM; d++) i = film[i - d] ? i - d : film[i + d] ? i + d : i;
const m = film[i];
if (!m || (i === seen && !force)) return;
seen = i;
if (cv.width !== m.naturalWidth) { cv.width = m.naturalWidth; cv.height = m.naturalHeight; }
cx.drawImage(m, 0, 0);
film[i + Math.sign(goal - cur) * 2]?.decode?.().catch(() => {});
}
function paintLoop(ctx, t, alpha, x, y, w, h) {
const p = (t / BREATH * LOOP) % LOOP, i = p | 0;
ctx.globalAlpha = alpha; ctx.drawImage(loop[i], x, y, w, h);
ctx.globalAlpha = alpha * (p - i); ctx.drawImage(loop[(i + 1) % LOOP], x, y, w, h);
ctx.globalAlpha = 1;
}
function rest() {
if (!alive || breath || cur > .002 || scrollY > innerHeight * 3) return;
born = before = performance.now(); mix = 1; breath = requestAnimationFrame(breathe);
}
function breathe(t) {
breath = 0;
if (scrollY > innerHeight * 3) return;
const moving = cur > .002 || goal > .002;
if (moving) { mix = Math.max(0, mix - (t - before) / 240); paint(true); }
before = t;
if (mix > 0) { paintLoop(cx, t - born, mix, 0, BAND[0] * cv.height, cv.width, BAND[1] * cv.height); breath = requestAnimationFrame(breathe); }
}
function measure() {
hero.classList.toggle('play', innerHeight >= 480 || innerWidth >= 1000);
geo = fit();
geo.at = hero.offsetTop;
geo.len = Math.max(1, track.offsetHeight - stage.offsetHeight);
geo.on = hero.classList.contains('play');
onLayout(geo);
}
const read = () => frozen ?? (geo.on ? clamp((scrollY - geo.at) / geo.len) : 0);
function lay() {
const k = soft(cur / .5), lit = soft((cur - .91) / .08), words = geo.wide ? 1 : 1 - soft(read() / .10);
const put = (el, o) => { for (const n in o) el.style.setProperty(n, o[n]); };
put(stage, {
'--fs': (geo.s + (1 - geo.s) * k).toFixed(4),
'--fy': `${(geo.y * (1 - k)).toFixed(1)}px`,
'--on': lit.toFixed(3),
'--lit': soft((cur - .94) / .06).toFixed(3),
'--vis': lit > 0 ? 'visible' : 'hidden',
});
put(copy, { '--copy': words.toFixed(3), '--touch': words < .3 ? 'none' : 'auto', '--words': words < .01 ? 'hidden' : 'visible' });
stage.classList.toggle('on', cur > .97);
root.classList.toggle('rest', geo.on && cur < .93);
root.classList.toggle('past', scrollY > geo.at + geo.len + geo.vh * .35);
}
function tick() {
busy = false;
goal = clamp((read() - .01) / .85);
const d = goal - cur;
cur = Math.abs(d) < .0008 ? goal : cur + d * .2;
if (!breath) paint();
lay();
rest();
if (cur !== goal) wake();
}
function wake() { if (!busy) { busy = true; requestAnimationFrame(tick); } }
function play() {
if (!geo.on) return document.querySelector('.phone').scrollIntoView({ block: 'center' });
const from = scrollY, to = geo.at + geo.len * .93, t0 = performance.now(), id = ++ride;
const go = t => {
if (id !== ride) return;
const p = clamp((t - t0) / 2900);
scrollTo(0, from + (to - from) * soft(p));
if (p < 1) requestAnimationFrame(go);
};
requestAnimationFrame(go);
}
let width = innerWidth;
addEventListener('resize', () => { if (innerWidth !== width || innerWidth >= 1000) { width = innerWidth; measure(); } wake(); }, { passive: true });
addEventListener('scroll', wake, { passive: true });
for (const e of ['wheel', 'touchstart']) addEventListener(e, () => ride++, { passive: true });
const start = () => {
film[0] = still;
paint(true);
box.append(cv);
measure(); lay(); wake();
for (let i = 0; i < 6; i++) worker();
};
if (still.complete && still.naturalWidth) start(); else still.addEventListener('load', start, { once: true });
measure(); lay();
document.fonts?.ready.then(() => { measure(); lay(); });
return {
play,
get geo() { return geo; },
freeze(on) {
if (on) { held = scrollY; frozen = read(); }
else { frozen = null; if (Math.abs(scrollY - held) > 2) scrollTo(0, held); }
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
const state = { lang: root.lang === 'es' ? 'es' : 'en', ind: 0, name: '', touched: false };
const app = $('#app');
const biz = $('#biz');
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
biz.placeholder = INDUSTRIES[state.ind].sample[state.lang];
fitName();
paintLinks();
}
function fitName() {
const b = $('.a-id b', app);
if (!b) return;
b.style.fontSize = '';
const over = b.scrollWidth / b.clientWidth;
if (over > 1) b.style.fontSize = `${Math.max(0.95, 1.36 / over - 0.01).toFixed(3)}em`;
}
function message(withNeeds) {
const es = state.lang === 'es';
const type = INDUSTRIES[state.ind].label[state.lang];
let m = es ? 'Hola Fenix Solutions, vi su web.' : 'Hi Fenix Solutions, I saw your website.';
if (state.name) m += es ? ` Quiero algo así para ${state.name} (${type}).` : ` I want something like this for ${state.name} (${type}).`;
else if (state.touched) m += es ? ` Quiero algo así para mi negocio (${type}).` : ` I want something like this for my business (${type}).`;
else m += es ? ' Quiero cotizar un proyecto para mi negocio.' : ' I would like a quote for my business.';
const needs = $$('#needs [aria-pressed="true"]').map(b => NEEDS[state.lang][+b.dataset.need]);
if (withNeeds && needs.length) m += `\n${es ? 'Necesito' : 'I need'}: ${needs.join(', ')}.`;
return encodeURIComponent(m);
}
function paintLinks() {
$$('[data-wa]').forEach(a => { a.href = `https://wa.me/${WA}?text=${message(a.dataset.wa === 'needs')}`; });
$('[data-sms]').href = `sms:+${WA}?&body=${message(true)}`;
$('[data-mail]').href = `mailto:hello@fenixsolutions.app?subject=${encodeURIComponent(state.lang === 'es' ? 'Cotización para mi negocio' : 'Quote for my business')}&body=${message(true)}`;
}
function paintDemo() {
const ind = INDUSTRIES[state.ind];
app.innerHTML = appScreen(ind, state.lang);
$('#site').innerHTML = siteScreen(ind, state.lang);
$('#desk').innerHTML = deskScreen(ind, state.lang);
$('#plat').innerHTML = platformScreen(ind, state.lang);
updateApp(app.firstElementChild, state.lang);
$$('#types .chip').forEach((c, i) => c.setAttribute('aria-pressed', String(i === state.ind)));
paintName();
}
const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
let swap;
function chooseType(i) {
if (i === state.ind) return;
state.ind = i;
state.touched = true;
clearTimeout(swap);
if (calm) return paintDemo();
replay(app, 'wipe');
swap = setTimeout(() => { paintDemo(); app.classList.add('fresh'); }, 270);
}
$('#types').addEventListener('click', e => {
const c = e.target.closest('.chip');
if (!c) return;
chooseType(+c.dataset.type);
$$('#types .chip').forEach(x => x.setAttribute('aria-pressed', String(x === c)));
centerChip(c, calm ? 'auto' : 'smooth');
});
function centerChip(c, behavior) {
const row = c.parentElement;
if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: c.offsetLeft - (row.clientWidth - c.offsetWidth) / 2, behavior });
}
const setName = v => { state.name = v.replace(/\s+/g, ' ').trim().slice(0, 28); paintName(); };
biz.addEventListener('input', () => {
setName(biz.value);
if (!calm) replay($('.a-id b', app), 'hot');
});
const seeApp = () => { biz.blur(); if (opening) opening.play(); else $('.phone').scrollIntoView({ block: 'center' }); };
biz.addEventListener('keydown', e => { if (e.key === 'Enter') seeApp(); });
$('#see').addEventListener('click', seeApp);
app.addEventListener('input', () => updateApp(app.firstElementChild, state.lang));
app.addEventListener('click', e => {
const b = e.target.closest('button');
if (!b) return;
const scr = app.firstElementChild;
const cta = $('.a-cta', scr);
app.classList.remove('fresh');
if (b === cta) {
cta.classList.toggle('did');
scr.classList.toggle('signed', cta.classList.contains('did'));
return;
}
cta.classList.remove('did');
scr.classList.remove('signed');
if (b.dataset.pick) $$('[data-pick]', b.closest('[data-group]')).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
if (b.dataset.step) { const q = $(`[data-qty="${b.dataset.row}"]`, scr); q.textContent = Math.min(9, Math.max(0, +q.textContent + +b.dataset.step)); }
if ('check' in b.dataset) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
updateApp(scr, state.lang);
});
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
paintDemo();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('[data-home]').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });
if (!/iPhone|iPad|iPod/.test(navigator.userAgent)) $$('[data-vcf]').forEach(a => a.setAttribute('download', 'Fenix-Solutions.vcf'));
const dock = $('#dock');
let typing = false;
let closing = false;
const syncDock = () => dock.classList.toggle('off', typing || closing);
const touch = matchMedia('(pointer: coarse)').matches;
biz.addEventListener('focus', () => { typing = true; syncDock(); if (touch) opening?.freeze(true); });
biz.addEventListener('blur', () => { typing = false; syncDock(); if (touch) opening?.freeze(false); });
new IntersectionObserver(([e]) => { closing = e.isIntersecting; syncDock(); }, { rootMargin: '0px 0px -45% 0px' }).observe($('#contact'));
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
if (types.parentNode !== home) home.insertBefore(types, wide ? $('.hero-cta') : above ? null : home.firstChild);
}
function wakeMark(paintLoop) {
const mark = $('#mark');
const cv = document.createElement('canvas');
const cx = cv.getContext('2d', { alpha: false });
let on = false;
const beat = t => { if (on) { paintLoop(cx, t, 1, 0, 0, cv.width, cv.height); requestAnimationFrame(beat); } };
new IntersectionObserver(([e]) => {
if (e.isIntersecting && !on) { on = true; if (!cv.parentNode) { cv.width = 720; cv.height = 818; paintLoop(cx, 0, 1, 0, 0, 720, 818); mark.append(cv); } requestAnimationFrame(beat); }
on = e.isIntersecting;
}).observe(mark);
}
let ticking = false;
let look = [0, 0];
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
const active = Math.min(2, Math.floor(p + 0.28));
const wide = innerWidth >= 1000;
shots.forEach((s, i) => {
const enter = i === 0 ? 1 : ease(clamp((p - i + 0.72) / 0.72));
const depth = shots.length - 1 === i ? 0 : ease(clamp((p - i - 0.28) / 0.72));
const next = i === 0 && p > 1.28 ? ease(clamp((p - 1.28) / 0.72)) : 0;
const gap = wide ? 34 : 13;
const y = (1 - enter) * vh * 1.1 + i * gap;
s.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${(1 - (depth + next) * 0.045).toFixed(4)})`;
});
caps.forEach((c, i) => {
c.classList.toggle('on', i === active);
c.style.setProperty('--f', clamp(p - i + 0.28).toFixed(3));
});
}
const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
if (!calm) {
root.classList.add('live');
opening = openFilm({ onLayout: homeChips, onAlive: wakeMark });
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue, { passive: true });
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
$('#top').addEventListener('pointermove', e => { look = [(e.clientX / innerWidth - 0.72) * 13, (0.5 - e.clientY / innerHeight) * 7]; queue(); }, { passive: true });
}
}
const type = INDUSTRIES.findIndex(x => x.id === query.get('type'));
if (type > 0) { state.ind = type; state.touched = true; }
const preset = query.get('for');
if (preset) { biz.value = preset.slice(0, 28); state.name = biz.value.trim(); }
if (state.lang === 'es') document.title = TITLES.es;
if (!opening) { homeChips(); addEventListener('resize', () => homeChips(), { passive: true }); }
paintDemo();
if (type > 0) centerChip($$('#types .chip')[type], 'auto');
queue();
document.fonts?.ready.then(fitName);
})();
