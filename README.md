# Lumina Studio - Frontend

Frontend del sistema de gestión del centro de estética Lumina Studio.

- Propuesta, modelo y alcance: ver el [repositorio del backend](https://github.com/PaulinaGiordano/Centro-Estetica-Backend)
- Backend (API): https://github.com/PaulinaGiordano/Centro-Estetica-Backend

## Integrantes

- 51489 - Giordano Paulina
- 53743 - Farabollini Camila

## Tecnologías

- Angular 22 (componentes standalone, signals, control flow `@if` / `@for`)
- Bootstrap 5 y Bootstrap Icons
- HttpClient con interceptor para el token JWT y guards por rol
- Diseño mobile first (las tablas pasan a tarjetas en el celular)
- Tests unitarios con Vitest (`ng test`) y tests end-to-end con Playwright

## Instalación

1. Tener el backend corriendo en `http://localhost:3000` (ver su README).
2. Clonar el repositorio e instalar dependencias:
   ```bash
   git clone https://github.com/PaulinaGiordano/Centro-Estetica-Frontend.git
   cd Centro-Estetica-Frontend
   npm install
   ```
3. Levantar la app:
   ```bash
   npx ng serve
   ```
   Abrir `http://localhost:4200`.

La URL de la API se configura en `src/environments/environment.ts` (producción) y `src/environments/environment.development.ts` (desarrollo), en la propiedad `apiUrl`.

## Tests

Tests unitarios:
```bash
npx ng test --watch=false
```

Tests end-to-end (la primera vez hay que instalar el navegador):
```bash
npx playwright install chromium
npx playwright test
```

## Funcionalidades

**Público:** inicio, listado de tratamientos y profesionales con detalle, registro e inicio de sesión.

**Cliente:** reservar turno (tratamiento, profesional, fecha y hora disponibles), ver sus turnos, cancelarlos y reprogramarlos.

**Admin:** CRUD de tratamientos, profesionales, horarios de cada profesional y clientes; listado de turnos filtrado por estado y fecha, cambio de estado y eliminación.

## Usuarios de prueba

| Rol | Email | Contraseña |
| :--- | :--- | :--- |
| Admin | ana.torres@lumina.com | 123456 |
| Cliente | Crear una cuenta desde "Registrate" | - |
