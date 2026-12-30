# Portafolio — Jhoan Hernandez

Portafolio personal de un egresado de Ingeniería de Sistemas e Informática de la Universidad Nacional del Santa que busca puesto junior, trainee o de prácticas profesionales. Presenta experiencia, proyectos, capturas reales, habilidades, certificados y contacto.

## Desarrollo

Requiere Node.js 22.22.2+, 24.15+ o 26+ dentro de esas ramas (se verificó con Node 24.19), y pnpm 11.19.0. Las versiones de React, Vite y las herramientas de pruebas están fijadas en `package.json` y `pnpm-lock.yaml`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Abre la dirección que indique Vite. El proyecto necesita Vite para transformar JSX; no se ejecuta abriendo `index.html` directamente ni con un servidor estático sobre el código fuente.

## Producción

```bash
pnpm build
pnpm preview
```

`build` genera `dist/` y comprueba recursos, rutas, metadatos, JSON-LD y sitemap. `preview` sirve esa compilación para revisarla localmente. Para repetir solo la verificación estática: `pnpm check:build`.

El código fuente vive en la rama `fuente`. GitHub Pages sirve la raíz de `main`, que contiene solo el resultado compilado. Para publicar: compila en `fuente`, copia el contenido de `dist/` a la raíz de `main`, conserva allí `assets/docs/`, `assets/certs/` y `assets/img/` (hay enlaces antiguos que apuntan a esas rutas) y sube ambas ramas. Los PDF e imágenes se copian sin convertirlos; una modificación del texto de la web no modifica los CV PDF: `CV-Jhoan-Hernandez.pdf` en español y `CV-Jhoan-Hernandez-EN.pdf` en inglés.

### Base para GitHub Pages

Por defecto se compila para la raíz de `https://mikehernandez-bit.github.io/`. Si el sitio se publica como proyecto, por ejemplo en `/Portafolio/`, configura `VITE_BASE_PATH` con barras inicial y final.

PowerShell:

```powershell
$env:VITE_BASE_PATH = "/Portafolio/"
pnpm build
pnpm preview
Remove-Item Env:VITE_BASE_PATH
```

Shell POSIX:

```bash
VITE_BASE_PATH=/Portafolio/ pnpm build
VITE_BASE_PATH=/Portafolio/ pnpm preview
```

Usa la misma base para compilar y previsualizar. Vite adapta los bundles, y la aplicación debe resolver sus recursos públicos con `import.meta.env.BASE_URL`. La URL canónica, las tarjetas sociales y el sitemap también se ajustan a esa base. Si se cambia de dominio, actualiza `productionOrigin` en `vite.config.js` y las URL de origen en `index.html`, `robots.txt` y `sitemap.xml`.

## Archivos

- `src/App.jsx`: interfaz React e interacciones.
- `src/data.js`: contenido de experiencia, proyectos, habilidades y certificados, y el CV de cada idioma.
- `src/copy.js`: textos y etiquetas de interfaz en español e inglés.
- `src/components.jsx`: iconos, ventanas modales y animaciones de entrada.
- `src/ProjectVisual.jsx`: dibujos esquemáticos de los proyectos sin captura pública.
- `src/ImageGallery.jsx`: capturas navegables con flechas, foco restaurado y acceso a la imagen original.
- `src/hooks.js`: preferencias, movimiento reducido y progreso de lectura.
- `src/main.jsx`: entrada de React.
- `css/styles.css`: sistema visual y estilos adaptables.
- `assets/`: archivos públicos. `assets/img/`, `assets/docs/` y `assets/certs/` se publican como `/img/`, `/docs/` y `/certs/`, precedidos por la base cuando corresponda.
- `index.html`: metadatos y entrada de la aplicación.
- `robots.txt`, `sitemap.xml`: fuentes de SEO, incluidas por Vite en `dist/`.
- `scripts/verify-build.mjs`: validación de los artefactos de producción, con nombres de archivos sensibles a mayúsculas.
- `tests/`, `vitest.config.js`: pruebas de interacción de React con Vitest, Testing Library y jsdom.

## Pruebas

```bash
pnpm test run
```

Sin `run`, `pnpm test` abre el modo de observación. La suite comprueba cambio de idioma y contenido, la sección Experiencia, el CV de cada idioma, filtros de proyectos, menú con Escape y cambio de tamaño, galería de capturas con recuperación del foco, navegación rápida con teclado, validación del contacto, copia del correo, preferencias guardadas y reducción de movimiento. También prueba el cálculo del progreso de lectura, la limpieza de eventos y la pausa de decoraciones fuera de pantalla o con la pestaña oculta.

Las pruebas usan un DOM simulado. Las APIs `matchMedia`, `ResizeObserver` y apertura/cierre nativo de `dialog` tienen adaptadores mínimos. El evento nativo `cancel` del diálogo se emite explícitamente en la prueba. Esto permite verificar las respuestas de React, pero no acredita geometría, scroll, animaciones, confinamiento nativo del foco ni renderizado visual: esas comprobaciones requieren un navegador real.

## Contenido y mantenimiento

Mantén las descripciones de proyectos y resultados respaldadas por evidencia. Añade las imágenes y PDF en `assets/` y referencia sus rutas públicas desde React; no uses `/assets/...`. Comprueba siempre el build después de renombrar archivos, especialmente si se publica en Linux o GitHub Pages.

El contacto utiliza servicios externos o el cliente de correo del visitante; este repositorio no contiene un backend de envío. Las preferencias de tema, idioma y movimiento se guardan localmente cuando el navegador lo permite. El tema se aplica antes del primer renderizado. Las animaciones respetan `prefers-reduced-motion` y tienen un control de pausa; las órbitas decorativas también se pausan fuera de pantalla o con la pestaña oculta.

© Jhoan Hernandez
