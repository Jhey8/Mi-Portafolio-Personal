# Portafolio de Jheymy Barboza

Angular 21 + Tailwind CSS 4, generado como sitio estático. Publicado en https://jheybm.online/

## Comandos

```bash
npm install
npm start                    # desarrollo en http://localhost:4200
npm test -- --watch=false    # pruebas
npm run build                # salida en dist/portafolio/browser
```

## Estructura

```
src/app/
  core/       modelos, datos y servicios
  shared/     componentes reutilizables
  layout/     encabezado y pie
  features/   una carpeta por sección
```

El contenido (perfil, proyectos y tecnologías) está en `src/app/core/data/portfolio.data.ts`.

## Publicación

Cada push a `main` publica con GitHub Actions. En el repositorio, `Settings > Pages > Source`
debe estar en **GitHub Actions**.
