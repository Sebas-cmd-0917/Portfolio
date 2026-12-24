# Portafolio de Joan Sebastián Jaimes

Sitio en React y Vite: https://sebas-cmd-0917.github.io/Portfolio/

```bash
npm install
npm run dev      # desarrollo
npm run lint
npm run build    # genera dist/
```

## Dónde editar

- `src/data/content.js`: todo el contenido (trayectoria, proyectos, cursos, enlaces) en español e inglés.
- `src/index.css`: colores y estilos. Las variables de color están al inicio, para tema claro y oscuro.
- `src/lib/boardLayout.js`: posición de las estaciones del circuito 3D en escritorio y móvil.
- `src/components/BoardScene.jsx`: luces, cables y animación del circuito (React Three Fiber).
- `src/components/StationModels.jsx`: las figuras 3D.
- `src/lib/boardColors.js`: colores de la placa, iguales en los dos temas.
- `arte.html`: genera las ilustraciones de `public/arte`. Solo funciona con `npm run dev`.
- `public/pantallas/`: pantallazos de los proyectos (imagen y `-mini` de 560 × 350). Usa solo datos de ejemplo.
- `public/certificados/`: imagen grande y miniatura de cada certificado. Tapa la cédula antes de agregar uno.

Los tiempos ("2 meses") se calculan solos desde la fecha de inicio de cada estación.

Cada push a `main` publica el sitio en GitHub Pages.
