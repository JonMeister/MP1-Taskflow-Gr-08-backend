# TaskFlow – Registro y Autenticación

Este documento describe el flujo de **registro**, **login** y **logout** en la aplicación TaskFlow.

---

## Flujo de Registro

1. El usuario accede a `register.html`
2. Se muestran los campos obligatorios:
   - **Nombres**
   - **Apellidos**
   - **Edad** (≥ 13)
   - **Correo electrónico**
   - **Contraseña** (≥ 8 caracteres, al menos 1 mayúscula, 1 minúscula, 1 número, 1 carácter especial)
   - **Confirmar contraseña**
3. El botón **Registrarse** está deshabilitado hasta que todos los campos sean válidos.
4. Validaciones en tiempo real:
   - La edad debe ser un número válido ≥ 13.
   - El correo debe tener formato válido RFC 5322.
   - La contraseña debe cumplir los requisitos de seguridad.
   - Confirmar contraseña debe coincidir.
5. Los errores se muestran en un área accesible con `aria-live="polite"` y desaparecen al corregir el campo.
6. Al presionar **Registrarse** con datos válidos:
   - Se muestra un **spinner de procesamiento** (≤ 3 segundos).
   - Se envían los datos al **backend API**.
   - Si la respuesta es exitosa (`201 Created`):
     - Se muestra un **toast** con el mensaje: *“Cuenta creada con éxito”*.
     - El usuario es redirigido a `/login` en ≤ 500 ms.

---

## Flujo de Login

1. El usuario accede a `/login`
2. Se muestran los campos:
   - **Correo electrónico**
   - **Contraseña**
   - Enlace: **“Crear cuenta”**
   - Enlace: **“¿Olvidaste tu contraseña?”**
3. El botón **Iniciar sesión** permanece deshabilitado hasta que los campos sean válidos.
4. Validaciones en tiempo real:
   - El correo debe tener formato válido RFC 5322.
   - La contraseña no puede estar vacía.
5. Los errores se muestran en un área accesible con `aria-live="polite"` y desaparecen al corregir.
6. Al presionar **Iniciar sesión** con datos válidos:
   - Se muestra un **spinner de procesamiento** (≤ 3 segundos).
   - Se envían las credenciales al **backend API**.
   - Si la respuesta es exitosa (`200 OK`):
     - El backend responde con un **JWT válido por 2 horas**.
     - El token se almacena de forma segura:
       - En `localStorage`.
     - También se guarda el nombre del usuario en `sessionStorage`.
     - El usuario es redirigido a `/dashboard` en ≤ 500 ms.
     - Se muestra un saludo: **“Hola, Nombre”**.

---

## Flujo de Logout

1. El usuario hace clic en la inicial de su nombre ubicada en el header: la parte superior derecha del dashboard .
   Al hacer click cambia a la pagina settings y da click en el boton **Cerrar sesion**
2. Se eliminan los datos de sesión:
   - El **token** (`authToken`) se borra de `localStorage` o se invalida la cookie.
   - El **nombre del usuario** se borra de `sessionStorage`.
3. El usuario es redirigido a `/login`.

---

## Persistencia de Sesión

- Al recargar el navegador:
  - Si el token existe y no ha expirado → el usuario permanece en `/dashboard`.
  - Si no hay token o está expirado → el usuario es redirigido automáticamente a `/login`.
- Las **rutas protegidas** (ej. `/dashboard`, `/settings`) solo son accesibles si el token está presente y válido.

---

## Resumen visual

```mermaid
flowchart TD
    A[Usuario accede a /signup] --> B[Completa formulario válido]
    B --> C[API /register]
    C -->|201 Created| D[Toast + Redirección a /login]
    
    E[Usuario accede a /login] --> F[Completa credenciales válidas]
    F --> G[API /login]
    G -->|200 OK con JWT| H[Guardar token + nombre]
    H --> I[Redirección a /dashboard]
    I --> J[Mostrar saludo]

    K[Dashboard] --> L[Click en Logout]
    L --> M[Borrar token + sesión]
    M --> N[Redirección a /login]
