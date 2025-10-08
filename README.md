<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

# Microservicio de Autenticación

Microservicio de autenticación desarrollado con NestJS y arquitectura clean, diseñado para ser consumido por microfrontends.

## Características

- ✅ Arquitectura Clean (Domain, Application, Infrastructure, Presentation)
- ✅ Autenticación con JWT
- ✅ Encriptación de contraseñas con bcrypt
- ✅ Base de datos MySQL con TypeORM
- ✅ Validación de datos con class-validator
- ✅ Manejo de errores personalizado
- ✅ Variables de entorno configurables

## Estructura del Proyecto

```
src/
├── domain/                 # Entidades y reglas de negocio
│   ├── entities/
│   │   └── user.entity.ts
│   └── repositories/
│       └── user.repository.ts
├── application/            # Casos de uso y servicios
│   ├── services/
│   │   ├── hash.service.ts
│   │   └── token.service.ts
│   └── use-cases/
│       ├── register-user.use-case.ts
│       └── login-user.use-case.ts
├── infrastructure/         # Implementaciones concretas
│   ├── database/
│   │   ├── entities/
│   │   │   └── user.entity.ts
│   │   └── database.module.ts
│   ├── repositories/
│   │   └── mysql-user.repository.ts
│   └── services/
│       ├── bcrypt-hash.service.ts
│       └── jwt-token.service.ts
├── presentation/           # Controladores y DTOs
│   └── dtos/
│       ├── register.dto.ts
│       └── login.dto.ts
└── shared/                 # Utilidades compartidas
    └── filters/
        └── http-exception.filter.ts
```

## Configuración

1. **Instalar dependencias:**
```bash
pnpm install
```

2. **Configurar variables de entorno:**
```bash
cp .env.example .env
```

Edita el archivo `.env` con tus configuraciones:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=tu_password
DB_DATABASE=auth_db

# JWT Configuration
JWT_SECRET=tu-clave-secreta-super-segura

# Application Configuration
NODE_ENV=development
PORT=3000
```

3. **Crear la base de datos:**
```sql
CREATE DATABASE auth_db;
```

## Ejecutar la aplicación

```bash
# Desarrollo
pnpm run start:dev

# Producción
pnpm run build
pnpm run start:prod
```

## API Endpoints

### Registro de Usuario
```http
POST /auth/register
Content-Type: application/json

{
  "name": "Juan",
  "lastname": "Pérez",
  "email": "juan@example.com",
  "password": "123456",
  "status": true
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "id": "uuid",
    "name": "Juan",
    "lastname": "Pérez",
    "email": "juan@example.com",
    "rol": 1,
    "status": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Inicio de Sesión
```http
POST /auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "123456"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "accessToken": "jwt-token-here",
    "user": {
      "id": "uuid",
      "name": "Juan",
      "lastname": "Pérez",
      "email": "juan@example.com",
      "rol": 1,
      "status": true
    }
  }
}
```

## Modelo de Base de Datos

### Tabla `users`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador único |
| name | VARCHAR(100) | name del usuario |
| lastname | VARCHAR(100) | lastname del usuario |
| email | VARCHAR(255) | Email único |
| password | VARCHAR(255) | Contraseña encriptada |
| rol | INT | Rol del usuario (default: 1) |
| status | BOOLEAN | Estado activo/inactivo |
| created_at | TIMESTAMP | Fecha de creación |
| updated_at | TIMESTAMP | Fecha de modificación |

## Manejo de Errores

El sistema devuelve errores descriptivos en lugar de errores genéricos 500:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Datos incorrectos",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Uso del Token JWT

El token JWT contiene la siguiente información:
```json
{
  "userId": "uuid",
  "email": "juan@example.com",
  "name": "Juan",
  "lastname": "Pérez",
  "rol": 1
}
```

Para usar el token en otros microservicios:
```http
Authorization: Bearer jwt-token-here
```

## Desarrollo

```bash
# Compilar
pnpm run build

# Ejecutar tests
pnpm run test

# Ejecutar en modo desarrollo
pnpm run start:dev
```
