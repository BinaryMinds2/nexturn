# ADR 0001: Monorepo

- **Estado:** Aceptado
- **Decisión:** Administrar `apps/*` y `packages/*` con pnpm workspaces y
  Turborepo.
- **Consecuencia:** Las dependencias compartidas y las tareas de lint, tipos,
  tests y build se coordinan desde la raíz con un único lockfile.
