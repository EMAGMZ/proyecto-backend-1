# Sistema de Turnos y Reservas

Proyecto Node.js con ESM y Express que expone una API REST para administrar los servicios y las reservas de un sistema de turnos. El proyecto está organizado en capas (routes, controllers, services, repositories y DAO); ver la sección "Arquitectura en capas", y los datos se guardan en archivos JSON.

## Estructura

```
src/
├── config/
│   ├── env.config.js
│   └── service.config.js
├── controllers/
│   ├── bookings.controller.js
│   └── services.controller.js
├── dao/
│   ├── bookings.dao.js
│   └── services.dao.js
├── data/
│   ├── bookings.json
│   └── services.json
├── middlewares/
│   ├── routingDetector.middleware.js
│   └── validateService.middleware.js
├── repositories/
│   ├── bookings.repository.js
│   └── services.repository.js
├── routes/
│   ├── bookings.router.js
│   └── services.router.js
├── services/
│   ├── bookings.service.js
│   └── services.service.js
├── app.js
└── server.js
```

- `app.js`: crea la app de Express, registra los middlewares y monta los routers en `/api/services` y `/api/bookings`.
- `server.js`: levanta el servidor en el puerto definido en `.env`.
- `service.config.js`: define los campos obligatorios de un servicio (`REQUIRED_FIELDS`).
- `routes/`: definen los endpoints de cada recurso y delegan en los controllers.
- `controllers/`: manejan la parte HTTP de cada endpoint y usan los services.
- `services/`: reglas de negocio.
- `repositories/` y `dao/`: acceso a los datos guardados en `data/`.

## Instalación

```
git clone https://github.com/EMAGMZ/proyecto-backend-1.git
cd proyecto-backend-1
npm install
```

Crear un archivo `.env` en la raíz a partir de `.env.example`.

## Ejecución

```
npm start
```

Modo desarrollo (se reinicia al guardar cambios):

```
npm run dev
```

## Variables de entorno

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto del servidor. Obligatoria: si falta o no es un número, la app no inicia. | `8080` |
| `NODE_ENV` | Entorno de ejecución. Si no se define, toma `development`. | `development` |

## Recurso `services`

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | number | Se genera automáticamente. No se recibe desde afuera. |
| `name` | string | Nombre del servicio |
| `description` | string | Descripción |
| `duration` | number | Duración en minutos |
| `price` | number | Precio |
| `category` | string | Categoría |
| `available` | boolean | Si está disponible |

## Recurso `bookings`

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | number | Se genera automáticamente. No se recibe desde afuera. |
| `clientName` | string | Nombre del cliente |
| `clientEmail` | string | Email del cliente |
| `date` | string | Fecha de la reserva (ej. `2026-12-01`) |
| `time` | string | Hora de la reserva (ej. `10:00`) |
| `status` | string | Estado de la reserva (ej. `pending`) |
| `services` | array | Servicios de la reserva. Se genera automáticamente. |

`services` es un array de objetos `{ service, quantity }`, donde `service` es el `id` del servicio y `quantity` la cantidad. Al crear la reserva arranca vacío (`[]`). Si se agrega un servicio que ya está en la reserva, no se agrega un segundo elemento: se incrementa su `quantity`.

## Endpoints

Base: `http://localhost:8080`

| Método | Ruta | Descripción | Respuestas |
|---|---|---|---|
| GET | `/api/services` | Lista todos los servicios. Acepta filtros `?category=` y `?available=` | 200, 400 (si `available` no es `true` o `false`) |
| GET | `/api/services/:sid` | Devuelve un servicio por id | 200, 400 (id inválido), 404 |
| POST | `/api/services` | Crea un servicio. El `id` se genera automáticamente | 201, 400 (faltan campos o tipo de dato inválido) |
| PUT | `/api/services/:sid` | Actualiza solo los campos enviados en el body (actualización parcial). No permite modificar el `id` | 200, 400 (id inválido o tipo de dato inválido), 404 |
| DELETE | `/api/services/:sid` | Elimina un servicio | 200, 400 (id inválido), 404 |
| POST | `/api/bookings` | Crea una reserva. El `id` se genera automáticamente y `services` arranca vacío | 201, 400 (falta un campo o no es texto) |
| GET | `/api/bookings/:bid` | Devuelve una reserva por id | 200, 400 (id inválido), 404 |
| POST | `/api/bookings/:bid/services/:sid` | Agrega un servicio a la reserva. Si ya estaba, incrementa su `quantity` | 200, 400 (id de reserva o de servicio inválido), 404 (no existe la reserva o el servicio) |

### Ejemplos

Filtrar por categoría y disponibilidad:

```
GET /api/services?category=spa&available=true
```

Crear un servicio (body JSON):

```json
{
  "name": "Consulta médica general",
  "description": "Consulta clínica de rutina",
  "duration": 30,
  "price": 12000,
  "category": "Salud",
  "available": true
}
```

Respuesta exitosa:

```json
{ "status": "success", "payload": { "...": "...", "id": 7 } }
```

Respuesta de error (faltan campos):

```json
{ "status": "error", "message": "Faltan campos obligatorios", "missingFields": ["price"] }
```

Respuesta de error (tipo de dato inválido):

```json
{ "status": "error", "message": "Hay campos con un tipo de dato inválido", "invalidFields": ["price", "available"] }
```

Crear una reserva (body JSON):

```json
{
  "clientName": "Ana",
  "clientEmail": "ana@mail.com",
  "date": "2026-12-01",
  "time": "10:00",
  "status": "pending"
}
```

Respuesta de error (falta un campo):

```json
{ "status": "error", "message": "El campo clientEmail esta faltante" }
```

Respuesta después de agregar el servicio `2` dos veces (`POST /api/bookings/1/services/2`):

```json
{
  "status": "success",
  "payload": {
    "clientName": "Ana",
    "clientEmail": "ana@mail.com",
    "date": "2026-12-01",
    "time": "10:00",
    "status": "pending",
    "id": 1,
    "services": [{ "service": 2, "quantity": 2 }]
  }
}
```

## Validaciones

- **services**: `name`, `description` y `category` deben ser texto; `duration` y `price`, números; `available`, booleano. Si algún campo tiene otro tipo, responde 400 con la lista `invalidFields`.
- **bookings**: los 5 campos (`clientName`, `clientEmail`, `date`, `time`, `status`) deben ser texto. Si no, responde 400 indicando el campo que falla.
- En ambos recursos se descartan los campos que no forman parte del recurso, y el `id` nunca se toma del body.

## Arquitectura en capas

Flujo de una petición:

```
Cliente -> Route -> Controller -> Service -> Repository -> DAO -> JSON
```

- **Routes**: definen los endpoints y los middlewares de cada uno.
- **Controllers**: manejan HTTP (`req`/`res`), validan los ids y eligen el status de la respuesta.
- **Services**: contienen las reglas de negocio y lanzan errores cuando no se cumplen.
- **Repositories**: exponen los métodos de acceso a datos (`getAll`, `getById`, `create`, `update`, `delete`).
- **DAO**: lee y escribe los archivos JSON de `data/` con FileSystem.

### Reglas de negocio

- **Servicios**: son obligatorios `name`, `description`, `duration`, `price`, `category` y `available`. Si falta alguno, se lanza `El campo <campo> esta faltante`.
- **Reservas**: son obligatorios `clientName`, `clientEmail`, `date`, `time` y `status`, y todos deben ser texto. Si falta uno se lanza `El campo <campo> esta faltante`; si no es texto, `El campo <campo> debe ser texto`. La reserva se crea con `services: []`.
- Si un servicio o una reserva no existen, se responde `Servicio no encontrado` o `Reserva no encontrada` (404).
- No se puede borrar un servicio que esté en una reserva cuyo `status` no sea `cancelled` (409).
- Al agregar un servicio a una reserva se guarda `{ service, quantity }`; si el servicio ya estaba, se suma 1 a `quantity`.
