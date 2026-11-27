# GrowthAI

GrowthAI es un proyecto en desarrollo para planificar y gestionar contenido de marketing. El objetivo es ejecutarlo en infraestructura propia y priorizar herramientas locales y gratuitas.

La primera interfaz es una **demostración visual**: las cifras, cuentas y publicaciones son ejemplos. La navegación, el asistente, las conexiones sociales y las acciones de marketing todavía no están implementados. No es una aplicación lista para producción.

## Ejecutar la interfaz de desarrollo

Con Node.js y npm instalados:

```sh
cd src/app-next
npm ci
npm run dev
```

Abre la dirección local que muestre Next.js. Para comprobar la compilación ejecuta `npm run build`; para la prueba del calendario, `node --experimental-strip-types --test tests/calendar.test.mjs`.

El estado y los pendientes están en `docs/PROGRESS.md`; la arquitectura prevista está en `docs/ARCHITECTURE.md`. La autenticación, PostgreSQL, el aislamiento de organizaciones y la gestión de marcas siguen pendientes.
