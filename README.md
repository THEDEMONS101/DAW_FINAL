# DAW_FINAL – Evaluación Final de Desarrollo de Aplicaciones Web

**Universidad Nacional del Centro del Perú** · Facultad de Ingeniería de Sistemas
**Curso:** Desarrollo de Aplicaciones Web · **Semestre:** IX · **Docente:** Dr. Jaime Suasnábar Terrel

**Estudiante:** CAMARGO ALVARADO EDILSON ROBERTO
**Código:** 2019100619G
**Repositorio:** https://github.com/THEDEMONS101/DAW_FINAL

---

## 1. Descripción

Sistema web para la gestión de estudiantes con autenticación mediante **JWT** y **control de acceso por roles** (administrador y estudiante).

| Capa | Tecnología |
|---|---|
| Backend | Java 17, Spring Boot 3, Spring Security, Spring Data JPA |
| Base de datos | MySQL (XAMPP) |
| Autenticación | JWT (jjwt) + BCrypt para contraseñas |
| Frontend | React 18 (Vite), React Router, Axios, HTML, CSS y JavaScript |

---

## 2. Requisitos

- JDK 17 o superior
- Node.js 18 o superior
- XAMPP con **MySQL encendido** (puerto 3306, usuario `root` sin contraseña)

> La base de datos `daw_final` y todas sus tablas se crean automáticamente al iniciar el backend. No es necesario ejecutar scripts SQL.

---

## 3. Cómo ejecutar

### Backend (http://localhost:8080)
```bash
cd backend
mvnw.cmd spring-boot:run        # Windows
./mvnw spring-boot:run          # Linux / Mac
```

### Frontend (http://localhost:5173)
```bash
cd frontend
npm install
npm run dev
```

### Credenciales de prueba
| Rol | Usuario | Contraseña | Cómo se obtiene |
|---|---|---|---|
| **Administrador** | `admin` | `admin123` | Se crea automáticamente al iniciar el backend |
| **Estudiante** | (el que se registre) | (mín. 4 caracteres) | Pestaña "Crear cuenta" en el login |

---

## 4. Roles y permisos (lógica del sistema)

Existen **dos tipos de cuenta**, guardadas en **tablas distintas** de MySQL:

- **ADMIN** → tabla `admins`
- **ESTUDIANTE** → tabla `usuarios`

| Acción | Administrador | Estudiante |
|---|:---:|:---:|
| Iniciar sesión | ✅ | ✅ |
| Listar y buscar estudiantes | ✅ | ✅ |
| Registrar estudiante | ✅ | ✅ |
| Editar estudiante | ✅ | ✅ |
| **Eliminar estudiante** | ✅ | ❌ (403 Forbidden) |

**Reglas clave:**
1. El registro público (`POST /register`) **solo crea cuentas de tipo ESTUDIANTE**. Nadie puede volverse administrador desde la web; el administrador inicial lo genera el sistema.
2. El login busca primero en `admins` y luego en `usuarios`; el rol se incluye dentro del token JWT.
3. La restricción de eliminar se aplica **en el backend** (`DELETE /students/**` exige rol ADMIN), no solo en la pantalla. Aunque un estudiante intente llamar a la API directamente, recibe **403**.
4. En el frontend, el estudiante ve un candado 🔒 en lugar del botón "Eliminar".
5. Los nombres de usuario son únicos entre ambas tablas.

### Flujo de autenticación
```
Login (usuario + contraseña)
   → Backend valida con BCrypt (admins, luego usuarios)
   → Genera JWT firmado (subject = usuario, claim rol, expira en 24 h)
   → Frontend guarda el token en LocalStorage
   → Axios añade  Authorization: Bearer <token>  a cada petición
   → JwtFilter valida el token y asigna el rol (ROLE_ADMIN / ROLE_ESTUDIANTE)
   → Spring Security autoriza o rechaza (401 sin token, 403 sin permiso)
```

---

## 5. Modelo de datos (MySQL: `daw_final`)

**estudiantes**
| Campo | Tipo | Restricciones |
|---|---|---|
| id | BIGINT | PK, autoincremental |
| codigo | VARCHAR | único, obligatorio |
| dni | VARCHAR(8) | único, obligatorio, 8 dígitos |
| nombres | VARCHAR | obligatorio |
| apellidos | VARCHAR | obligatorio |
| correo | VARCHAR | obligatorio, formato de email |
| carrera_profesional | VARCHAR | obligatorio |

**usuarios** (cuentas de estudiante) y **admins** (cuentas de administrador)
| Campo | Tipo | Restricciones |
|---|---|---|
| id | BIGINT | PK, autoincremental |
| username | VARCHAR | único, obligatorio |
| password | VARCHAR | obligatorio, **cifrada con BCrypt** |

---

## 6. API REST

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | `/register` | Registrar cuenta de estudiante | Público |
| POST | `/login` | Autenticar y obtener token JWT | Público |
| GET | `/students` | Listar estudiantes | JWT (cualquier rol) |
| POST | `/students` | Registrar estudiante | JWT (cualquier rol) |
| PUT | `/students/{id}` | Actualizar estudiante | JWT (cualquier rol) |
| DELETE | `/students/{id}` | Eliminar estudiante | JWT (**solo ADMIN**) |

### Ejemplos
**POST /login**
```json
// Request
{ "username": "admin", "password": "admin123" }

// Response 200
{ "token": "eyJhbGciOi...", "username": "admin", "rol": "ADMIN" }
```

**POST /students** (cabecera `Authorization: Bearer <token>`)
```json
{
  "codigo": "2019100619G",
  "dni": "12345678",
  "nombres": "Edilson Roberto",
  "apellidos": "Camargo Alvarado",
  "correo": "usuario@uncp.edu.pe",
  "carreraProfesional": "Ingeniería de Sistemas"
}
```

**Códigos de respuesta**
| Código | Significado |
|---|---|
| 200 / 201 | Operación exitosa |
| 400 | Datos inválidos (validaciones) |
| 401 | Sin token, token inválido o credenciales incorrectas |
| 403 | Token válido pero sin permiso (estudiante intentando eliminar) |
| 409 | Usuario, código o DNI ya registrado |

---

## 7. Frontend (React)

- **Pantalla de login / registro** con pestañas, mostrar u ocultar contraseña y mensajes de error claros.
- **Panel de estudiantes** con tarjetas de resumen (total de estudiantes, carreras y rol actual).
- **Buscador en vivo** por nombre, código, DNI, correo o carrera.
- **Formulario en ventana modal** para registrar y editar estudiantes.
- **Tabla de estudiantes** con editar y eliminar (eliminar solo visible para administradores, con ventana de confirmación).
- **Rutas protegidas:** sin token no se puede acceder a `/students`.
- **Sesión** en LocalStorage (`token`, `username`, `rol`); si el token vence, se cierra la sesión automáticamente.
- **Diseño institucional UNCP** (azul marino y dorado, escudo de la universidad) y **responsive** (en celular la tabla se convierte en tarjetas).
- Consumo de la API con **Axios** (interceptores para el token y el manejo de errores).

---

## 8. Cumplimiento de la evaluación

| Pregunta | Requisito | Dónde está implementado |
|---|---|---|
| **1** – Autenticación JWT (4 pts) | `/register`, `/login`, generar y validar token | `AuthController`, `JwtUtil`, `JwtFilter`, `SecurityConfig` |
| **2** – Persistencia (4 pts) | Entidad Estudiante, JPA, conexión MySQL | `Estudiante`, `EstudianteRepository`, `application.properties` |
| **3** – CRUD REST (4 pts) | GET, POST, PUT, DELETE `/students` | `EstudianteController`, `GlobalExceptionHandler` |
| **4** – Frontend React (4 pts) | Login, formulario, tabla, editar y eliminar | `Login.jsx`, `Students.jsx`, `StudentModal.jsx` |
| **5** – Integración (4 pts) | Axios, token en LocalStorage, diseño responsive | `api.js`, `auth.js`, `index.css` |

**Extras implementados:** roles ADMIN / ESTUDIANTE con autorización en el backend, contraseñas cifradas con BCrypt, validaciones con mensajes de error, buscador, notificaciones y confirmación de eliminación.

---

## 9. Estructura del proyecto

```
FINAL_02/
├── README.md
├── backend/
│   ├── pom.xml
│   └── src/main/java/pe/edu/uncp/backend/
│       ├── model/         Estudiante, Usuario, Admin
│       ├── repository/    EstudianteRepository, UsuarioRepository, AdminRepository
│       ├── security/      JwtUtil, JwtFilter
│       ├── config/        SecurityConfig (CORS y reglas), DataInitializer (admin inicial)
│       ├── controller/    AuthController, EstudianteController
│       └── exception/     GlobalExceptionHandler
└── frontend/
    └── src/
        ├── pages/         Login.jsx, Students.jsx
        ├── components/    StudentModal, ConfirmModal, Toast, Icons
        ├── api.js         Cliente Axios con interceptores
        ├── auth.js        Manejo de sesión en LocalStorage
        └── index.css      Tema institucional y responsive
```

---

## 10. Guía rápida de prueba para el docente

1. Iniciar **MySQL** en XAMPP, luego el backend y el frontend (sección 3).
2. Abrir http://localhost:5173 e ingresar con **`admin` / `admin123`**: aparece la insignia *Administrador* y el botón **Eliminar**.
3. Registrar, editar y eliminar un estudiante. Verificar los datos en phpMyAdmin (tabla `estudiantes`).
4. Cerrar sesión, ir a **Crear cuenta** y registrar un usuario nuevo; iniciar sesión con él.
5. Comprobar que como *Estudiante* se puede registrar y editar, pero **no eliminar** (aparece un candado).
6. Intentar abrir `/students` sin sesión: redirige al login.
7. (Opcional) Con un token de estudiante, llamar `DELETE /students/{id}` desde Postman: responde **403**.

---

## 11. Control de versiones

Desarrollo individual con commits frecuentes y mensajes descriptivos (`feat:`, `fix:`, `style:`, `chore:`, `docs:`). Ver el historial completo en GitHub.