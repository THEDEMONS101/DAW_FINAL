# DAW_FINAL – Evaluación Final de Desarrollo de Aplicaciones Web (UNCP)

Aplicación web con **Spring Boot + MySQL (JWT)** y **React (Vite)**.

## Requisitos
JDK 17+, Node 18+, XAMPP con MySQL encendido (puerto 3306, usuario `root` sin contraseña).

## Backend (puerto 8080)
```
cd backend
mvnw.cmd spring-boot:run        # Windows
./mvnw spring-boot:run          # Linux/Mac
```
La base `daw_final` y las tablas se crean automáticamente.

## Frontend (puerto 5173)
```
cd frontend
npm install
npm run dev
```

## Endpoints
| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| POST | /register | Registrar usuario | No |
| POST | /login | Devuelve token JWT | No |
| GET | /students | Listar estudiantes | JWT |
| POST | /students | Registrar estudiante | JWT |
| PUT | /students/{id} | Actualizar estudiante | JWT |
| DELETE | /students/{id} | Eliminar estudiante | JWT |

## Estructura
- `backend/`: model, repository, security (JWT), config, controller, exception
- `frontend/`: pages (Login, Students), api.js (Axios + token en LocalStorage)
