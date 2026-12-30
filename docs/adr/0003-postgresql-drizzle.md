# ADR 0003: PostgreSQL con Drizzle

- **Estado:** Aceptado
- **Decisión:** Usar PostgreSQL como persistencia y Drizzle ORM/Kit para el
  acceso tipado y las migraciones.
- **Consecuencia:** Los cambios de esquema se versionan como migraciones. No se
  crean tablas hasta aprobar el modelo de datos.
