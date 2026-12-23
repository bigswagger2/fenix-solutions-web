# Fenix Solutions: landing

Sitio estático, sin frameworks ni dependencias. Se publica tal cual: `index.html`, `es/index.html`, `app.js`, `fenix-solutions.vcf` y `assets/`.

## Editar

| Qué quieres cambiar | Archivo |
| --- | --- |
| Textos, preguntas, pasos, contacto | `src/page.mjs` (cada texto va una vez por idioma: `t('English', 'Español')`) |
| Los 7 negocios de la demo | `src/demo.js` |
| Colores, tamaños, animaciones | `src/styles.css` |
| Comportamiento | `src/main.js` |

Después de editar:

```bash
node build.mjs
```

Eso regenera `index.html`, `es/index.html` y `app.js`. No los edites a mano: se sobrescriben.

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
