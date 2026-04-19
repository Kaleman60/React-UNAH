# Tarea - Semana 3: Panel de Usuarios con autentificacion Simulada

**Objetivo:** Aplicar React Router, Context API, comunicacion entre componentes y Lifting State Up.

## Pasos a seguir:

1.  **Configuración del Estado Global**:
    - Se creó el archivo `AuthContext.jsx` para gestionar el estado del usuario[cite: 11].
    - Se implementaron las funciones `login(username)` y `logout()` para manejar la sesión de forma simulada[cite: 12, 15].

2.  **Seguridad y Navegación**:
    - Se configuraron las rutas `/login`, `/dashboard`, `/users` y `/profile` utilizando `react-router-dom`[cite: 6].
    - Se desarrolló el componente `ProtectedRoute.jsx` para verificar la existencia de un usuario activo; en caso negativo, el sistema redirige automáticamente a `/login`[cite: 18, 19, 20].

3.  **Interfaz de Usuario y Lógica**:
    - Se construyó el formulario en `Login.jsx` que captura los datos y utiliza el contexto para autenticar y navegar[cite: 22, 23, 25].
    - Se integró el nombre del usuario logueado en la barra de navegación (Navbar) para mostrarlo de forma dinámica[cite: 9].

4.  **Consumo de Datos Externos**:
    - En el componente `Users.jsx`, se implementó un `useEffect` para realizar el fetch de la lista de usuarios desde una API externa[cite: 27, 28, 29].
    - Se utilizó el componente `UserCard.jsx` para renderizar de forma individual la información de cada usuario obtenido[cite: 31, 33].

5.  **Gestión de Dependencias**:
    - Se instaló la librería `react-router-dom` para habilitar el enrutamiento y solucionar errores de importación de módulos.