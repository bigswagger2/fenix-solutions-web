// The Cloudflare Worker "fenix-solutions", which answers at fenixsolutions.app.
// It hands out the files of one saved version of this project. To publish another one, or to go back, change VERSION and deploy.
//   v1.0.0  the first landing
//   v2.0.0  the redesign around a live app with the visitor's name
//   v3.0.1  the phoenix that becomes the phone
//   v3.0.2  the same one, corrected screen by screen
//   v3.1.0  the opening on the cream of the printed card
//   v3.1.1  the phone comes out of living flames
//   v3.2.1  the white bird of the logo, whose black wing catches fire as it flies
//   v3.2.3  the same one, with its tail whole and its texts corrected
//   v3.2.4  the visitor says what the business does, and the app is of that trade
//   v3.2.5  every text whole on every phone, and even spacing throughout
//   v3.2.6  a phone cover with room to breathe, that says one thing and asks for one thing
const VERSION = 'v3.2.6';

// A version never changes once it is saved, so either source gives the same files. The second one is for when the first is busy.
const SOURCES = [
  `https://raw.githubusercontent.com/bigswagger2/fenix-solutions-web/${VERSION}`,
  `https://cdn.jsdelivr.net/gh/bigswagger2/fenix-solutions-web@${VERSION}`,
];

const TYPES = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'application/javascript; charset=utf-8',
  webp: 'image/webp',
  avif: 'image/avif',
  png: 'image/png',
  jpg: 'image/jpeg',
  vcf: 'text/vcard; charset=utf-8',
};
const PAGES = ['/index.html', '/es/index.html', '/app.js', '/fenix-solutions.vcf', '/styles.css', '/sculpture.js', '/shader.js']; // the last three belong to v1.0.0

const SAFE = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};
const DAY = 86400;

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405 });

    const url = new URL(request.url);
    if (url.hostname === 'www.fenixsolutions.app') {
      url.hostname = 'fenixsolutions.app';
      return Response.redirect(url.toString(), 301);
    }

    const path = url.pathname === '/' ? '/index.html' : /^\/es\/?$/.test(url.pathname) ? '/es/index.html' : url.pathname;
    const asset = path.startsWith('/assets/') && !path.includes('..');
    const type = TYPES[path.split('.').pop().toLowerCase()];
    if (!type || !(asset || PAGES.includes(path))) return new Response('Not Found', { status: 404 });

    // Cloudflare keeps its copy for as long as the version is live; only the browser is told to ask again.
    const key = new Request(`${url.origin}${path}?version=${VERSION}`);
    let file = await caches.default.match(key);
    if (!file) {
      let found;
      for (const source of SOURCES) {
        found = await fetch(source + path);
        if (found.ok) break;
      }
      if (!found.ok) return new Response('Not Found', { status: found.status, headers: { 'Cache-Control': 'no-store' } });
      file = new Response(found.body, { headers: { 'Content-Type': type, 'Cache-Control': `public, max-age=${30 * DAY}` } });
      ctx.waitUntil(caches.default.put(key, file.clone()));
    }

    const life = !asset ? 'max-age=60, must-revalidate' : url.searchParams.has('v') ? `max-age=${365 * DAY}, immutable` : `max-age=${DAY}`;
    return new Response(request.method === 'HEAD' ? null : file.body, { headers: { ...SAFE, 'Content-Type': type, 'Cache-Control': `public, ${life}` } });
  },
};
