# NexTurn

Base de un SaaS multi-tenant para reservas y turnos. El repositorio es un
monorepo pnpm/Turborepo con una aplicación Next.js, un worker BullMQ y paquetes
compartidos. No hay funcionalidades de reservas ni tablas de aplicación todavía.

## Requisitos

- Git.
- Node.js **26.15.1** (valor fijado en `.nvmrc` y `package.json`).
- pnpm **12.31.0**.
- Docker Desktop con Compose en Windows, o Docker Engine y Docker Compose v2 en
  Linux.

Habilitá Corepack para usar la versión de pnpm declarada por el repositorio:

```sh
corepack enable
corepack prepare pnpm@12.31.0 --activate
```

## Primer inicio

Cloná el repositorio, instalá dependencias respetando el lockfile y prepará el
entorno local:

```sh
git clone <url-del-repositorio> nexturn
cd nexturn
pnpm install --frozen-lockfile
```

### Windows (PowerShell)

```powershell
Copy-Item .env.example .env
Copy-Item .env.example apps\web\.env.local
docker compose up -d --wait
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

### Linux (bash)

```bash
cp .env.example .env
cp .env.example apps/web/.env.local
docker compose up -d --wait
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

El archivo `.env` alimenta Docker Compose y los scripts del worker/migraciones;
Next.js lee `apps/web/.env.local`. Ambos archivos están ignorados por Git.
`.env.example` contiene solo valores locales de ejemplo. Reemplazá el valor de
`BETTER_AUTH_SECRET` por un secreto local de al menos 32 caracteres antes de
usar autenticación; la persistencia de Better Auth todavía está pendiente.

Abrí <http://localhost:3000>. El endpoint de comprobación es
<http://localhost:3000/api/health>; responde `200` si Postgres y Redis están
disponibles, o `503` si alguno falla.

## Probar el worker

Con los servicios levantados, abrí otra terminal en la raíz del repositorio:

```sh
pnpm worker
```

En una terminal adicional encolá el job de prueba:

```sh
pnpm worker:test
```

El job falla intencionalmente en el primer intento para demostrar el reintento
de BullMQ; el worker debe procesar el siguiente intento. Detené el worker con
`Ctrl+C` para cerrar ordenadamente sus conexiones.

## Scripts raíz

| Script              | Descripción                                                                      |
| ------------------- | -------------------------------------------------------------------------------- |
| `pnpm dev`          | Inicia las aplicaciones de desarrollo.                                           |
| `pnpm build`        | Construye todos los paquetes y aplicaciones.                                     |
| `pnpm lint`         | Ejecuta ESLint en todo el workspace.                                             |
| `pnpm typecheck`    | Ejecuta TypeScript en todo el workspace.                                         |
| `pnpm test`         | Ejecuta Vitest en todo el workspace.                                             |
| `pnpm test:e2e`     | Ejecuta Playwright.                                                              |
| `pnpm worker`       | Inicia el proceso BullMQ.                                                        |
| `pnpm worker:test`  | Encola el job de conectividad de prueba.                                         |
| `pnpm db:generate`  | Genera migraciones Drizzle desde el esquema.                                     |
| `pnpm db:migrate`   | Aplica migraciones SQL existentes; si no hay ninguna, no conecta ni crea tablas. |
| `pnpm db:seed`      | Ejecuta el seed, actualmente vacío.                                              |
| `pnpm format`       | Formatea el repositorio con Prettier.                                            |
| `pnpm format:check` | Comprueba el formato con Prettier.                                               |

El esquema Drizzle y el seed están vacíos. Por eso `db:generate` informa que no
hay cambios y `db:migrate` omite la conexión cuando no hay migraciones SQL.
Ninguno crea tablas de aplicación en este estado.

## CI y pull requests

GitHub Actions ejecuta en cada pull request y en cada push a `main` una
instalación con `pnpm install --frozen-lockfile`, seguida de lint, typecheck,
tests y build. El workflow usa Node.js **26.15.1** (`.nvmrc`) y pnpm
**12.31.0**. No necesita secretos ni servicios externos para esas comprobaciones.

## Problemas comunes

- **Docker no responde:** iniciá Docker Desktop en Windows o el servicio Docker
  en Linux; luego repetí `docker compose up -d --wait`.
- **El puerto 5432 o 6379 ya está ocupado:** liberalo antes de iniciar Compose.
  Los servicios se publican solo en `127.0.0.1`.
- **El endpoint devuelve 503:** comprobá `docker compose ps` y los logs con
  `docker compose logs postgres redis`.
- **Falla la validación de entorno:** verificá que `BETTER_AUTH_SECRET` tenga al
  menos 32 caracteres y que las URLs de Postgres y Redis coincidan con Compose.
- **Falla la instalación por engine o lockfile:** usá exactamente Node.js
  26.15.1 y pnpm 12.31.0; no omitas `--frozen-lockfile` en CI.
- **No hay tablas después de migrar:** es lo esperado mientras el esquema y la
  carpeta de migraciones sigan vacíos.

Para detener los servicios conservando los volúmenes locales:

```sh
docker compose down
```

No agregues `--volumes` si querés conservar los datos locales.
