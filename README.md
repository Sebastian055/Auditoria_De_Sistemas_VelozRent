# VelozRent — Aplicación de Auditoría de Software

> **AVISO**: Esta aplicación contiene **70 errores intencionales** distribuidos entre frontend y backend, diseñados para el curso de Auditoría de Software.

---

## 🚀 Instalación y Ejecución

### Prerrequisitos
- [Node.js](https://nodejs.org) v18 o superior
- npm (incluido con Node.js)

### Opción A — Script automático (Windows)
Ejecuta el archivo `iniciar.bat` que está en la raíz del proyecto. Hace todo automáticamente.

### Opción B — Manual

**Backend:**
```bash
cd backend
npm install
npm run seed    # Carga datos de prueba
npm run dev     # Inicia en http://localhost:3001
```

**Frontend (en otra terminal):**
```bash
cd frontend
npm install
npm run dev     # Inicia en http://localhost:5173
```

Abre el navegador en **http://localhost:5173**

---

## 🔐 Credenciales de prueba

| Rol | Email | Contraseña |
|-----|-------|------------|
| Administrador | admin@velozrent.com | Admin123! |
| Cliente | ana.martinez@gmail.com | password123 |
| Cliente | pedro.garcia@gmail.com | micontrasena |

---

## 📁 Estructura del Proyecto

```
final_auditoria/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # BE-10, BE-25
│   │   ├── controllers/
│   │   │   ├── authController.js    # BE-02, BE-03, BE-06
│   │   │   ├── vehicleController.js # BE-01, BE-20, BE-22, BE-23, BE-30, BE-37
│   │   │   ├── reservationController.js  # BE-14,18,19,26,27,28,29,31,32,33,35,38,39,40
│   │   │   └── adminController.js   # BE-09, BE-34
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js    # BE-03
│   │   │   └── errorHandler.js     # BE-07
│   │   ├── models/
│   │   │   └── schema.sql           # BE-11,12,13,15,16,17,21
│   │   ├── routes/
│   │   │   ├── auth.js              # BE-05
│   │   │   ├── vehicles.js
│   │   │   ├── reservations.js
│   │   │   └── admin.js
│   │   ├── seed/
│   │   │   └── seed.js              # BE-02 (texto plano), BE-36 (precio BMW)
│   │   └── app.js                   # BE-04
│   └── server.js
└── frontend/
    └── src/
        ├── App.css                  # FE-02, FE-04, FE-11, FE-12, FE-15, FE-17
        ├── components/
        │   ├── Navbar/
        │   │   ├── Navbar.jsx       # FE-14
        │   │   └── Navbar.module.css # FE-01
        │   ├── HeroSearch/
        │   │   └── HeroSearch.jsx   # FE-06, FE-16, FE-18, FE-19
        │   ├── VehicleCard/
        │   │   └── VehicleCard.jsx  # FE-05, FE-07, FE-10, FE-25, FE-26
        │   ├── BookingModal/
        │   │   └── BookingModal.jsx # FE-08, FE-09, FE-20, FE-21, FE-23, FE-30
        │   ├── AgencyCard/
        │   │   └── AgencyCard.jsx   # FE-29
        │   └── Footer/
        │       └── Footer.jsx       # FE-28
        └── pages/
            ├── Home/Home.jsx        # FE-27
            ├── Vehicles/
            │   ├── Vehicles.jsx     # FE-22
            │   └── Vehicles.module.css # FE-13
            ├── Reservations/
            │   └── Reservations.jsx # FE-24
            ├── Register/
            │   └── Register.jsx     # FE-09, FE-20, FE-21
            └── Login/Login.jsx
```

---

## 🔌 Endpoints de la API

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | /api/auth/register | Registro de usuario | No |
| POST | /api/auth/login | Inicio de sesión | No |
| GET | /api/auth/profile | Perfil del usuario | Token |
| GET | /api/vehicles | Lista todos los vehículos | No |
| GET | /api/vehicles/available | Vehículos disponibles | No |
| GET | /api/vehicles/:id | Detalle de vehículo | No |
| GET | /api/reservations | Mis reservas | Token |
| POST | /api/reservations | Crear reserva | Token |
| PUT | /api/reservations/:id | Actualizar reserva | Token |
| DELETE | /api/reservations/:id | Cancelar reserva | Token |
| GET | /api/admin/dashboard | Estadísticas | Admin |
| GET | /api/admin/users | Lista usuarios | Admin |
| DELETE | /api/admin/users/:id | Eliminar usuario | Admin |

---

## ⚠️ Nota para estudiantes

Esta aplicación fue desarrollada con propósitos pedagógicos. Tu tarea es:

1. **Explorar** la aplicación y documentar el comportamiento observado
2. **Auditar el frontend** usando herramientas como Lighthouse y axe DevTools
3. **Auditar el backend** inspeccionando el código y probando con Postman
4. **Documentar hallazgos** con: ID, categoría, descripción, evidencia, impacto y recomendación

Busca errores en las categorías: Colores/Contraste, Accesibilidad, Responsividad, Validaciones/UX, Seguridad, Integridad de datos, Rendimiento y Lógica de negocio.
