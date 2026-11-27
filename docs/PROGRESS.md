# Estado de GrowthAI

## 2026-11-27

- Repositorio clonado desde GitHub; el único contenido inicial era `README.md`.
- Node 22.17.1 y npm 10.9.2 disponibles. Docker no está instalado en este entorno.
- Pendiente: documentar la arquitectura y el modelo de datos, implementar autenticación, organizaciones y marcas con aislamiento, interfaz, infraestructura, pruebas y validación integral. No se ha iniciado la fase 2.
- Se autorizó utilizar datos de demostración identificados en el dashboard. No deben confundirse con estadísticas reales.
- El repositorio contiene solo una base inicial; no representa la fase 1 terminada.

## Cambio de stack

- El usuario aprobó Next.js y TypeScript, manteniendo PostgreSQL y workers especializados.
- Se preparó una interfaz de demostración en `src/app-next`. Sus métricas, publicaciones y cuentas son ilustrativas; las secciones, integraciones y el asistente aún no funcionan.
- La instalación `npm ci`, la compilación `npm run build`, `npm run lint` y la prueba del calendario terminaron correctamente. La vista respondió con HTTP 200 en desarrollo. No se pudo hacer revisión visual automatizada por un error del entorno al abrir el navegador.
- La plantilla anterior del backend se retiró de los archivos versionados por solicitud del usuario.
- La instalación generó carpetas temporales `src/web` y `src/frontend`, excluidas de Git. El entorno bloqueó su eliminación; `src/web` contiene un repositorio Git anidado generado por la plantilla.
- Pendientes para la fase 1: autenticación y sesiones, PostgreSQL y migraciones, usuarios, organizaciones, roles, marcas, pruebas de aislamiento, despliegue y documentación completa. No se ha implementado la fase 2.
