# Fenix Solutions: landing

Sitio estático, sin frameworks ni dependencias. Se publica tal cual: `index.html`, `es/index.html`, `app.js`, `fenix-solutions.vcf` y `assets/`.

## Editar

| Qué quieres cambiar | Archivo |
| --- | --- |
| Textos, preguntas, pasos, contacto | `src/page.mjs` (cada texto va una vez por idioma: `t('English', 'Español')`) |
| Los 7 negocios de la demo | `src/demo.js` |
| Colores, tamaños, animaciones | `src/styles.css` |
| Comportamiento | `src/main.js` |
| Apertura: el fénix que se vuelve teléfono | `src/film.js`, y `src/fit.js` para su tamaño y lugar |
| Imágenes de la apertura | `assets/fenix/`: `f00` a `f71` son el cambio, `i00` a `i23` el fénix en reposo |

Después de editar:

```bash
node build.mjs
```

Eso regenera `index.html`, `es/index.html` y `app.js`. No los edites a mano: se sobrescriben.

La última imagen (`f71`) y el teléfono real encajan al milímetro: si cambias la película, el marco debe quedar en el mismo sitio.
Con movimiento reducido, ahorro de datos o sin JavaScript se ve el fénix quieto y el teléfono debajo.

## Ver localmente

```bash
python3 -m http.server 4173
```

- Inglés: http://127.0.0.1:4173/
- Español: http://127.0.0.1:4173/?lang=es

## Enlaces personalizados para prospectos

La demo puede abrirse con el nombre y el rubro del cliente ya puestos:

`https://fenixsolutions.app/?lang=es&type=contractor&for=Rivera+Roofing`

Rubros (`type`): `contractor`, `clinic`, `dealer`, `barber`, `restaurant`, `legal`, `distributor`.
