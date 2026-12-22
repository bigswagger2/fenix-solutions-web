# Fenix Solutions — 2026 Apple-Style Scroll Cinema Landing Page

Landing page cinematográfica con motor `<canvas>` sincronizado al scroll (`cinema.js`), renders fotorrealistas en WebP ultraligero (**860 KB** totales en disco, ~160 KB transferidos), partículas volumétricas en tiempo real y soporte automático para video de **Google Flow**.

## Velocidad & Compatibilidad
- **Cero frameworks pesados / Cero WebGL lento:** Carga instantánea en iPhone, Android, iPad y laptop a 60fps.
- **Auto-upgrade con Google Flow:** Si agregas un `.mp4` de Google Flow y ejecutas:
  ```bash
  node scripts/process_flow_video.mjs /ruta/a/tu-video.mp4
  ```
  el sitio detecta automáticamente `assets/frames/manifest.json` y hace scrub de video fotograma a fotograma estilo Apple AirPods Pro.

## Ver localmente
```bash
cd /Users/bigswagger2/.gemini/antigravity/scratch/fenix-solutions-web
python3 -m http.server 4173
# Abrir http://127.0.0.1:4173
```
