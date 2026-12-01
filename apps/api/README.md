# Centralis API (apps/api)

Spring Boot 3 / Java 17 core API for Centralis.

## Run locally

```bash
cd apps/api
mvn spring-boot:run
```

The API listens on `http://localhost:8080` (override with `PORT`).

## Endpoints (CENT-46)

| Method | Path | Description | Errors |
|---|---|---|---|
| GET | `/actuator/health` | Liveness check | - |
| POST | `/api/auth/register` | Register with an institutional email | 400 invalid payload, 403 non-institutional email, 409 duplicated |
| POST | `/api/auth/login` | Login with an institutional email | 400, 401 wrong credentials, 403 non-institutional email |

Only `@uce.edu.ec` emails are accepted. Users are stored in memory until
the PostgreSQL schema (CENT-47) replaces the repository.

## Configuration (environment variables)

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `8080` | HTTP port |
| `ALLOWED_EMAIL_DOMAIN` | `uce.edu.ec` | Accepted email domain |
| `CORS_ALLOWED_ORIGINS` | local web, Capacitor, Tauri | Comma-separated origins, no spaces |

## Tests and build

```bash
mvn test
mvn package   # produces target/centralis-api.jar
java -jar target/centralis-api.jar
```
