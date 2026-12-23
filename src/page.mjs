// Page markup. Every visible string is written once per language with t('English', 'Español').
import { INDUSTRIES, appScreen, siteScreen, deskScreen, platformScreen } from './demo.js';

const FLAME = 'M81.5 253.1C42 221.2 28.6 193.9 9.5 148C-18.4 257.8 26.3 316 120.9 365.5C85.2 361 60.6 350.4 29.5 332.9C32.1 339.1 33.8 345.3 37.2 351.3C91.1 447.5 219.8 417.4 241.3 503.8C243.6 512.7 243.1 521.3 243.5 530.3C232.6 504.8 227.3 497.2 205.5 480C197.9 549.2 171.8 575.6 116 613.5C179.4 610.6 241.6 583.1 283.9 534.9C308.7 506.6 326.2 470.7 327 432.5C330.5 265.6 40.3 274.3 121.5 .3C60.5 46.4 29.8 115.2 52.8 190.9C59.5 213.1 70.5 232.9 81.5 253.1Z';
const WING = 'M512.5 81C429.1 169.4 346.9 220 230 253.5C254.6 273.9 279.5 293.8 303.5 315C312.6 304.7 320.8 294.6 328.9 283.5C302.7 277.8 313.9 282.1 292.4 267.5C305 265.8 317.2 264.4 329.3 259.8C345.3 253.6 360.1 241 377.4 238.6C385.6 237.4 393.4 240 401.6 240C412.7 240 422.9 235.8 433.7 240.8C436.8 242.3 439.4 245 442.5 246.4C375.8 280.9 382.7 324 369.9 388C365.9 407.6 359.3 425.3 351 443.5C441.1 347 502.6 212.8 512.5 81Z';
// the logo of WhatsApp in its own colours, so it is recognised at a glance on any button: the white edge, the green bubble and the white handset
const WHATSAPP = `<path fill="#fff" d="M20.464 3.488A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/><path fill="#25D366" d="M12.051 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/><path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>`;

const stroke = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const SYMBOLS = {
  wa: [24, WHATSAPP],
  phone: [24, stroke('M5 3.5h3.2l1.6 4.4-2.1 1.6a13 13 0 0 0 6.8 6.8l1.6-2.1 4.4 1.6V19a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 5.7a2 2 0 0 1 2-2.2z')],
  save: [24, stroke('M9.5 11a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4zM2.8 20.2c.5-3.6 3.200-5.700 6.700-5.700 1.300 0 2.500.3 3.500.8M18 13.500v7M14.500 17h7')],
  check: [24, stroke('M5 12.500l4.600 4.600L19 7.500').replace('stroke-width="2"', 'stroke-width="3"')],
  plus: [24, stroke('M12 5.500v13M5.500 12h13').replace('stroke-width="2"', 'stroke-width="2.6"')],
  minus: [24, stroke('M5.500 12h13').replace('stroke-width="2"', 'stroke-width="2.6"')],
  home: [24, stroke('M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z')],
  cal: [24, stroke('M4 6h16v14H4zM4 10.500h16M8.500 3.500V7M15.500 3.500V7')],
  chat: [24, stroke('M4 5h16v11.500h-9L6.500 20v-3.500H4z')],
  user: [24, stroke('M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.7-4 3.600-6 7.500-6s6.800 2 7.500 6')],
  clock: [24, stroke('M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 7.500V12l3 2')],
  next: [24, stroke('M9.500 5.500L16 12l-6.500 6.500').replace('stroke-width="2"', 'stroke-width="2.6"')],
  heart: [24, '<path d="M12 20.3S3.6 15.400 3.600 9.300A4.700 4.700 0 0 1 12 6.600a4.700 4.700 0 0 1 8.400 2.700c0 6.100-8.400 11-8.400 11z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'],
  signal: [24, '<path fill="currentColor" d="M2 15h3.500v4H2zM7.300 12h3.500v7H7.300zM12.700 9h3.500v10h-3.500zM18 5.500h3.500V19H18z"/>'],
  battery: [24, '<rect x="1.500" y="7" width="18.500" height="10.500" rx="3" fill="none" stroke="currentColor" stroke-width="1.500"/><rect x="3.500" y="9" width="12.500" height="6.500" rx="1.500" fill="currentColor"/><path d="M21.500 10.500v3.500" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/>'],
};

const t = (en, es) => `<span class="en">${en}</span><span class="es">${es}</span>`;
const icon = id => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
const HOLD = { en: 'Your business name', es: 'Nombre de tu negocio' };
const both = fn => `<div class="en">${fn('en')}</div><div class="es">${fn('es')}</div>`;
const mark = cls => `<svg class="${cls}" viewBox="0 0 513 615" aria-hidden="true"><path fill="#E8451E" d="${FLAME}"/><path fill="currentColor" d="${WING}"/></svg>`;

const PHONE = '+1 (862) 440-5126';
const first = INDUSTRIES[0];

const kinds = short => INDUSTRIES.map((x, i) => { const l = (short && x.short) || x.label; return `<button type="button" class="chip" data-type="${i}" aria-pressed="false"${short ? '' : ` style="--i:${i}"`}>${t(l.en, l.es)}</button>`; }).join('');
const chips = `<p class="types-l" tabindex="-1">${t('What type of business is it?', '¿Qué tipo de negocio es?')}</p>${kinds()}` + '<input id="trade" spellcheck="false" class="chip" type="text" maxlength="30" autocomplete="off" autocapitalize="sentences" enterkeyhint="done">';

const shots = [
  {
    h: t('The website that brings people in', 'El sitio que trae a la gente'),
    p: t('Fast on a phone, clear from the first screen, and built so visitors call, book or buy.', 'Rápido en el celular, claro desde la primera pantalla y hecho para que llamen, agenden o compren.'),
    v: `<div class="frame browser"><div class="bar" aria-hidden="true"><i></i><i></i><i></i><span data-name></span></div><div id="site">${both(l => siteScreen(first, l))}</div></div>`,
  },
  {
    h: t('The system your team works from', 'El sistema con el que trabaja tu equipo'),
    p: t(`<span data-runs>${first.runs.en}</span> in one place, instead of spreadsheets and lost messages.`, `<span data-runs>${first.runs.es}</span> en un solo lugar, en vez de hojas de Excel y mensajes perdidos.`),
    v: `<div class="frame"><div id="desk">${both(l => deskScreen(first, l))}</div></div>`,
  },
  {
    h: t('The platform you can sell to others', 'La plataforma que puedes vender a otros'),
    p: t('Have an idea for your whole industry? We build the full product, with accounts, payments and an admin panel.', '¿Tienes una idea para toda tu industria? Construimos el producto completo, con cuentas, pagos y panel de control.'),
    v: `<div class="frame"><div id="plat">${both(l => platformScreen(first, l))}</div></div>`,
  },
];

const steps = [
  [t('Today', 'Hoy'), t('You tell us what you need', 'Nos cuentas qué necesitas'), t('A WhatsApp message or a 10-minute call. No technical talk required.', 'Un mensaje de WhatsApp o una llamada de 10 minutos. Sin tecnicismos.')],
  [t('24 hours', '24 horas'), t('You get a fixed quote', 'Recibes un precio fijo'), t('Scope, timeline and price in writing. Nothing starts until you approve it.', 'Alcance, tiempos y precio por escrito. Nada empieza hasta que lo apruebes.')],
  [t('7 to 14 days', '7 a 14 días'), t('You try the first version', 'Pruebas la primera versión'), t('You open it on your own phone, use it, and tell us what to change.', 'La abres en tu propio teléfono, la usas y nos dices qué cambiar.')],
  [t('Launch', 'Lanzamiento'), t('It goes live, and it is yours', 'Queda publicada, y es tuya'), t('On your domain, with your brand. You own the code.', 'En tu dominio, con tu marca. El código es tuyo.')],
];

const faq = [
  [t('How much does it cost?', '¿Cuánto cuesta?'), t('It depends on what you need. A website, an app and a full internal system are very different projects, so we quote each one separately. You get a fixed price in writing within 24 hours, and it only changes if you decide to change the scope.', 'Depende de lo que necesites. Un sitio web, una app y un sistema interno completo son proyectos muy distintos, por eso cotizamos cada uno por separado. Recibes un precio fijo por escrito en menos de 24 horas, y solo cambia si tú decides cambiar el alcance.')],
  [t('How long does it take?', '¿Cuánto tarda?'), t('You try a first version in 7 to 14 days. The launch date depends on size: a website is quicker than an app with payments, users and an admin panel. Your quote includes the timeline for your project.', 'Pruebas una primera versión en 7 a 14 días. La fecha de lanzamiento depende del tamaño: un sitio web es más rápido que una app con pagos, usuarios y panel de control. Tu cotización incluye los tiempos de tu proyecto.')],
  [t('Who owns the app and the code?', '¿De quién son la app y el código?'), t('You do. The code, the design and the domain are yours, and we do not charge monthly fees per employee. You only pay outside services you use, such as hosting or card processing.', 'Tuyos. El código, el diseño y el dominio son tuyos, y no cobramos mensualidades por empleado. Solo pagas los servicios externos que uses, como el hosting o el cobro con tarjeta.')],
  [t('What happens after launch?', '¿Qué pasa después del lanzamiento?'), t('If you want us to maintain it or keep adding to it, we include that in your quote. If you prefer to continue with someone else, you can, because the code is yours.', 'Si quieres que la mantengamos o le sigamos agregando cosas, lo incluimos en tu cotización. Si prefieres seguir con otra persona, puedes hacerlo, porque el código es tuyo.')],
  [t('Does this page create my app?', '¿Esta página me crea la app?'), t('No. What you see here is an example with the name of your business. Our team designs and builds your app from scratch, after you tell us what you need and approve the quote.', 'No. Lo que ves aquí es un ejemplo con el nombre de tu negocio. Tu app la diseña y la construye nuestro equipo desde cero, después de que nos cuentes qué necesitas y apruebes la cotización.')],
  [t('My business is not on the list. Can you help?', 'Mi negocio no está en la lista. ¿Pueden ayudarme?'), t('Yes. The examples are only there to give you an idea. Tell us what you do and we design around how your business works.', 'Sí. Los ejemplos son solo para darte una idea. Cuéntanos a qué te dedicas y diseñamos según cómo funciona tu negocio.')],
];

const needs = [['App', 'App'], ['Website', 'Sitio web'], ['Internal tool or CRM', 'Herramienta interna o CRM'], ['SaaS platform', 'Plataforma SaaS'], ['AI and automation', 'IA y automatización']];

export const META = {
  en: { title: 'Fenix Solutions | Custom apps, websites and business software', desc: 'Fenix Solutions designs and builds custom apps, websites, internal tools and SaaS platforms for businesses. See an example for yours and get a fixed quote in 24 hours.', og: 'og-en.jpg', url: 'https://fenixsolutions.app/' },
  es: { title: 'Fenix Solutions | Apps, sitios web y software a la medida', desc: 'Fenix Solutions diseña y construye apps, sitios web, herramientas internas y plataformas SaaS para negocios. Mira un ejemplo para el tuyo y recibe tu precio fijo en 24 horas.', og: 'og-es.jpg', url: 'https://fenixsolutions.app/es/' },
};

export function page({ lang, css, fit, jsHash, film, root }) {
  const m = META[lang];
  const pic = f => `${root}assets/fenix/${f}?v=${film}`;
  // The phoenix at rest. AVIF is 40% lighter at the same quality; browsers without it take the WebP
  const phoenix = (attr, set = '') => `<picture><source type="image/avif" srcset="${pic(set + 'f00.avif')}"><img src="${pic(set + 'f00.webp')}" width="1080" height="1920" ${attr} alt=""></picture>`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${lang === 'en' ? `<script>if(/[?&]lang=es\\b/.test(location.search))document.documentElement.lang='es'</script>\n` : ''}<title>${m.title}</title>
<meta name="description" content="${m.desc}">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="theme-color" content="#F4F1EA">
<link rel="canonical" href="${m.url}">
<link rel="alternate" hreflang="en" href="${META.en.url}">
<link rel="alternate" hreflang="es" href="${META.es.url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Fenix Solutions">
<meta property="og:title" content="${m.title}">
<meta property="og:description" content="${m.desc}">
<meta property="og:url" content="${m.url}">
<meta property="og:image" content="https://fenixsolutions.app/assets/${m.og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${root}assets/favicon.png">
<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">
<link rel="preload" as="image" type="image/avif" fetchpriority="high" href="${pic('f00.avif')}">
<link rel="preload" as="font" type="font/woff2" crossorigin href="https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yygg_vb.woff2">
<style>${css}</style>
<noscript><style>.pick-l,.hero-copy #pick{display:none}.field{margin-top:14px}.a-reel{background:url(${pic('m/broker.webp')}) center/cover}.w-hero{background:#0E0B09 url(${pic('m/broker.webp')}) bottom/100% auto no-repeat}</style></noscript>
<script defer src="${root}app.js?v=${jsHash}"></script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(SYMBOLS).map(([id, [s, d]]) => `<symbol id="${id}" viewBox="0 0 ${s} ${s}">${d}</symbol>`).join('')}</svg>

<header class="top wrap">
  <a href="${root || './'}" class="brand" data-home>${mark('mark')}<span>Fenix <b>Solutions</b></span></a>
  <div class="top-r">
    <a class="top-tel" href="tel:+18624405126">${PHONE}</a>
    <div class="lang" role="group" aria-label="Language / Idioma"><button type="button" data-lang="en" aria-label="English">EN</button><button type="button" data-lang="es" aria-label="Español">ES</button></div>
  </div>
</header>

<main>
<section class="hero day" id="top">
  <div class="hero-copy">
    <h1>${t('Your business deserves its own app.', 'Tu negocio merece su propia app.')}</h1>
    <p class="lead">${t('<span class="w">We build </span>custom apps, websites and <span class="w">business </span>software.<span class="w"> See what yours could look like.</span>', '<span class="w">Hacemos </span>apps, sitios web y software a la medida.<span class="w"> Mira cómo se vería tu app.</span>')}</p>
    <p class="pick-l" id="pick-l">${t('Pick your business and see an example', 'Elige tu negocio y mira un ejemplo')}</p>
    <div class="chips" role="group" aria-labelledby="pick-l" id="pick">${kinds(true)}</div>
    <div class="field"><label class="vh" for="biz">${t('Type your business name', 'Escribe el nombre de tu negocio')}</label><div class="ask"><input id="biz" type="text" maxlength="28" placeholder="${HOLD[lang]}" autocomplete="organization" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="go"><button type="button" class="see" id="see">${t('See example', 'Ver ejemplo')}</button></div></div>
    <div class="chips" role="group" aria-label="${lang === 'es' ? 'Tipo de negocio' : 'Type of business'}" id="types">${chips}</div>
    <div class="hero-cta">
      <a class="btn" data-wa href="https://wa.me/18624405126" target="_blank" rel="noopener">${icon('wa')}<span>${t('Get a quote for', 'Cotizar para')} <b data-target>${t('my business', 'mi negocio')}</b></span></a>
      <a class="link" href="tel:+18624405126">${t('or call us', 'o llámanos')}</a>
    </div>
  </div>
  <div class="track" id="track"><div class="stage" id="stage">
    <div class="film" id="film" data-dir="${root}assets/fenix/" data-v="${film}" aria-hidden="true">${phoenix('fetchpriority="high"')}</div>
    <div class="phone"><i class="rim" aria-hidden="true"></i><div class="island" aria-hidden="true"></div><div class="glass"><div class="screen" id="app">${both(l => appScreen(first, l))}</div></div><div class="shade" aria-hidden="true"><i class="veil"></i></div></div>
    <p class="hint">${t('It’s an example. Try it', 'Es un ejemplo. Pruébalo')}</p>
  </div></div>
  <div class="after" id="after"><p class="note">${t('Sample data. Your app is designed and built by our team.', 'Datos de muestra. Tu app la diseña y la construye nuestro equipo.')}</p></div>
</section>
<script>${fit}${lang === 'en' ? `if(document.documentElement.lang==='es')document.getElementById('biz').placeholder='${HOLD.es}'` : ''}</script>

<section class="scene" id="scene">
  <div class="pin"><div class="wrap scene-in">
    <h2>${t('And everything behind it.', 'Y todo lo que hay detrás.')}</h2>
    <div class="caps">${shots.map((s, i) => `<div class="cap${i ? '' : ' on'}" data-cap="${i}"><h3>${s.h}</h3><p>${s.p}</p></div>`).join('')}</div>
    <div class="deck">${shots.map((s, i) => `<div class="shot" data-shot="${i}">${s.v}</div>`).join('')}</div>
  </div></div>
</section>

<div class="day">
<section class="steps wrap" id="process">
  <h2>${t('From first message to launch', 'Del primer mensaje al lanzamiento')}</h2>
  <ol id="line">${steps.map(([w, h, p]) => `<li><span class="when">${w}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
</section>

<section class="faq wrap" id="faq">
  <h2>${t('Before you write to us', 'Antes de escribirnos')}</h2>
  <div>${faq.map(([q, a]) => `<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div>
</section>
</div>

<section class="close" id="contact">
  <div class="wrap close-in">
    <h2>${t('Tell us what', 'Cuéntanos qué necesita')} <span data-target>${t('your business', 'tu negocio')}</span>${t(' needs.', '.')}</h2>
    <div class="needs" role="group" aria-label="${lang === 'es' ? '¿Qué necesitas?' : 'What do you need?'}" id="needs">${needs.map(([en, es], i) => `<button type="button" data-need="${i}" aria-pressed="false">${icon('check')}${t(en, es)}</button>`).join('')}</div>
    <a class="btn btn-main" data-wa="needs" href="https://wa.me/18624405126" target="_blank" rel="noopener">${icon('wa')}<span>${t('Get my quote on WhatsApp', 'Cotizar por WhatsApp')}</span></a>
    <p class="promise">${t('Fixed quote in writing within 24 hours. No obligation.', 'Precio fijo por escrito en menos de 24 horas. Sin compromiso.')}</p>
    <ul class="ways">
      <li><a href="tel:+18624405126"><span>${t('Call', 'Llamar')}</span><b>${PHONE}</b></a></li>
      <li><a data-sms href="sms:+18624405126"><span>${t('Text', 'SMS')}</span><b>${PHONE}</b></a></li>
      <li><a data-mail href="mailto:hello@fenixsolutions.app"><span>${t('Email', 'Correo')}</span><b>hello@fenixsolutions.app</b></a></li>
      <li><a data-vcf href="${root}fenix-solutions.vcf"><span>${t('Our card', 'Nuestra tarjeta')}</span><b>${t('Save contact', 'Guardar contacto')}</b></a></li>
    </ul>
  </div>
  <div class="close-mark" id="mark" aria-hidden="true">${phoenix('loading="lazy"', 'c/')}</div>
</section>
</main>

<footer class="foot"><div class="wrap"><span>${mark('mark')}© Fenix Solutions</span></div></footer>

<i class="hem hem-top light" aria-hidden="true"></i><i class="hem hem-foot light" aria-hidden="true"></i>
<div class="dock" id="dock">
  <a class="dock-wa" data-wa href="https://wa.me/18624405126" target="_blank" rel="noopener">${icon('wa')}<span><small>${t('Get a quote for', 'Cotizar para')}</small><b data-target>${t('my business', 'mi negocio')}</b></span></a>
  <a class="dock-i" href="tel:+18624405126"><span class="vh">${t('Call', 'Llamar')}</span>${icon('phone')}</a>
  <a class="dock-i" data-vcf href="${root}fenix-solutions.vcf"><span class="vh">${t('Save contact', 'Guardar contacto')}</span>${icon('save')}</a>
</div>
</body>
</html>
`;
}
