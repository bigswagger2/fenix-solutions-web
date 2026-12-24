# Fenix Solutions: landing

Sitio estático, sin frameworks ni dependencias: `index.html`, `es/index.html`, `app.js`, `fenix-solutions.vcf` y `assets/`.

## Editar

| Qué quieres cambiar | Archivo |
| --- | --- |
| Textos, preguntas, pasos, contacto | `src/page.mjs` (cada texto va una vez por idioma: `t('English', 'Español')`) |
| Los negocios del ejemplo y la app que ve cada uno | `src/demo.js` (pantalla de inicio) y `src/tabs.js` (las otras secciones, el chat, el panel) |
| Colores, tamaños, animaciones | `src/styles.css` |
| Comportamiento | `src/main.js` |
| Apertura: el fénix que se vuelve teléfono | `src/film.js`, `src/line.js` para el fuego que dibuja el teléfono y lo deja negro, y `src/fit.js` para su tamaño y lugar |

Imágenes, en `assets/fenix/`:

| Archivo | Qué es |
| --- | --- |
| `f00` | La primera imagen del fénix, la que se ve al abrir |
| `i00` a `i23` | El fénix en reposo |
| `b/` y `s/` | El vuelo, 50 imágenes con el fondo transparente, donde se enciende el ala negra: `b` para pantallas nítidas y computadoras, `s` para las demás |
| `c/` | El fénix del cierre, nacido sobre negro y con las dos alas encendidas |
| `m/` y `n/` | Las fotos de los negocios, en dos tamaños |

Después de editar:

```bash
node build.mjs
```

Eso regenera `index.html`, `es/index.html` y `app.js`. No los edites a mano: se sobrescriben.

Con movimiento reducido, ahorro de datos o sin JavaScript se ve el fénix quieto y el teléfono debajo.

## Ver localmente

```bash
python3 -m http.server 4173
```

- Inglés: http://127.0.0.1:4173/
- Español: http://127.0.0.1:4173/?lang=es

## Publicar y volver atrás

fenixsolutions.app lo responde un Worker de Cloudflare llamado `fenix-solutions`; su código es `worker.js`. Entrega los archivos de una versión guardada, la que dice `VERSION`. Subir cambios aquí no cambia la web por sí solo.

Para publicar:

1. Guarda los cambios y ponles una etiqueta nueva (`git tag v3.3.0`). Una etiqueta ya usada no se mueve nunca.
2. Sube los cambios y la etiqueta.
3. Pon esa etiqueta en `VERSION` y despliega `worker.js` en Cloudflare.
4. Espera un minuto antes de abrir la web.

Si cambian las imágenes, publica dos veces: primero una versión que solo lleve las imágenes y, pasados un par de minutos, la que trae la página. Mientras Cloudflare pasa de una versión a otra puede entregar alguna imagen anterior, y el navegador la guardaría un año con su dirección nueva. Si ya pasó, sube `ISSUE` en `build.mjs` y publica otra vez.

Para volver atrás, pon la etiqueta anterior en `VERSION` y despliega:

| Etiqueta | Qué es |
| --- | --- |
| `v1.0.0` | La primera landing |
| `v2.0.0` | El rediseño con la app de ejemplo a nombre del visitante |
| `v3.0.1` | El fénix que se vuelve teléfono |
| `v3.0.2` | La misma, corregida pantalla por pantalla: la última con la portada negra |
| `v3.1.0` | La portada sobre el crema de la tarjeta |
| `v3.1.1` | El teléfono sale de llamas vivas: la última con el ave negra |
| `v3.2.1` | El ave blanca del logo, con el ala negra que se enciende al volar |
| `v3.2.3` | La misma, con la cola completa y los textos corregidos |
| `v3.2.4` | Se elige el tipo de negocio y sale la app de ese negocio |
| `v3.2.5` | Los textos enteros en todos los teléfonos y los espacios igualados |
| `v3.2.6` | La portada del teléfono con aire: una frase, un campo y el fénix más grande |

Si añades un tipo de archivo o una página nueva, añádelos también en `worker.js`: lo que no está en su lista responde 404.

## Enlaces personalizados para prospectos

El ejemplo puede abrirse con el nombre y el tipo de negocio ya puestos:

`https://fenixsolutions.app/?lang=es&type=contractor&for=Rivera+Roofing`

Tipos (`type`): `broker`, `dealer`, `contractor`, `clinic`, `legal`, `logistics`, `restaurant` y `other`. Con `other` se puede decir a qué se dedica: `&type=other&trade=Imprenta`.
