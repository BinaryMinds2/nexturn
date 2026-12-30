# ADR 0002: Next.js y worker separado

- **Estado:** Aceptado
- **Decisión:** Mantener la web/API en Next.js y ejecutar trabajos asíncronos en
  un proceso Node separado con BullMQ.
- **Consecuencia:** El trabajo en segundo plano no bloquea solicitudes web y
  puede escalarse independientemente; ambos procesos comparten Redis.
