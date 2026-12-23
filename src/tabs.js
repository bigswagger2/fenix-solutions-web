// What each app has behind its lower icons: the agenda, the messages and the account.
// Texts come in pairs: [English, español]. Words in braces, such as {total} or {slot}, are read from the first screen,
// so every section agrees with what the visitor has just chosen there.

import { icon, ownRows } from './demo.js';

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

// Reads the first screen of the app that is on show: the figures, the chosen options and what is still missing.
export function reader(scr, l) {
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

export function agenda(id, l, memo, read) {
  const [title, fresh, ...rows] = LIFE[id].cal;
  return `<p class="v-h">${say(title, l)}</p>${memo.did ? entry([...fresh, 1], 0, l, read, ' v-new')
    : `<button type="button" class="v-row v-add" data-go><span class="v-day">${icon('plus')}</span><span class="v-what"><b>${read('go')}</b></span></button>`}
    ${rows.map((r, i) => entry(i in memo.set ? [...r.slice(0, 4), memo.set[i]] : r, i, l, read)).join('')}`;
}

export function messages(id, l, memo, read) {
  const [who, hello, ...pairs] = LIFE[id].chat;
  const talk = memo.said.map(i => `<p class="me">${say(pairs[i][0], l)}</p><p>${say(pairs[i][1], l, read)}</p>`).join('');
  return `<p class="v-h">${say(who, l)}<small>${l === 'es' ? 'Responde al instante, día y noche' : 'Answers right away, day and night'}</small></p>
    <div class="v-talk" aria-live="polite"><p>${say(hello, l)}</p>${talk}</div>
    <div class="v-ask">${pairs.map(([q], i) => (memo.said.includes(i) ? '' : `<button type="button" data-ask="${i}">${say(q, l)}</button>`)).join('')}</div>`;
}
export const answer = (id, i, l, read) => LIFE[id].chat[i + 2].map(x => say(x, l, read));

export function account(id, l, memo, read) {
  const me = LIFE[id].me;
  return `<p class="v-h">${l === 'es' ? 'Tu cuenta' : 'Your account'}</p>
    <div class="v-figs">${me.slice(0, 2).map(([k, v]) => `<p><small>${say(k, l)}</small><b>${say(v, l, read)}</b></p>`).join('')}</div>
    ${me.slice(2).map(([k, on], i) => `<button type="button" class="v-sw" role="switch" data-flip="${i}" aria-checked="${!!(i in memo.flip ? memo.flip[i] : on)}"><b>${say(k, l)}</b><i></i></button>`).join('')}`;
}

// The same business seen by its team: what the side menu of the software shows
const standing = (on, l) => (on ? [{ en: 'Confirmed', es: 'Listo' }[l], 'ok'] : [{ en: 'To confirm', es: 'Por confirmar' }[l], 'new']);
export function teamRows(ind, l, memo, read) {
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
