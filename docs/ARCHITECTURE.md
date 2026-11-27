# Arquitectura de GrowthAI

## Decisión inicial

La aplicación web y sus endpoints se implementarán con Next.js y TypeScript. PostgreSQL conservará los datos persistentes. Los procesos largos de IA y multimedia se ejecutarán en workers independientes, nunca dentro de una petición web. El servidor Ubuntu alojará la aplicación, la base de datos y los archivos; el equipo con GPU actuará como nodo de procesamiento cuando esté disponible.

## Límites

La fase 1 comprende identidad, organizaciones, permisos y marcas. Cada consulta de datos de marca debe estar limitada por la organización autorizada en el servidor. La identidad y permisos no deben depender de datos proporcionados por el navegador. La generación de campañas, las integraciones sociales y los workers son fases posteriores.

## Operación

La solución debe poder alojarse por cuenta propia. Los secretos se suministran mediante variables de entorno y no se guardan en Git. Ningún proveedor de pago se habilita automáticamente. Los datos de demostración deben estar claramente señalados y no representan estadísticas reales.

## Pendiente de diseño detallado

La implementación de sesiones, migraciones de base de datos, copias de seguridad, gestión de trabajos y autenticación de workers requiere validación y pruebas antes de considerarse apta para producción. Docker no está disponible en el entorno de desarrollo actual.
