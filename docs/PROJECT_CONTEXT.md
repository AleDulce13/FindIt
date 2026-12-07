# FindIt - Contexto del proyecto

## 1. Descripción general

FindIt es una aplicación web progresiva (PWA) orientada a facilitar la gestión de objetos perdidos y encontrados dentro de instituciones educativas.

El sistema busca proporcionar un espacio centralizado donde los usuarios puedan reportar objetos extraviados, registrar objetos encontrados, consultar publicaciones y realizar reclamaciones para recuperar sus pertenencias.

La aplicación contará con diferentes funcionalidades de acuerdo con los permisos y roles de los usuarios.

## 2. Objetivo general

Desarrollar una aplicación web que permita administrar de manera organizada los reportes de objetos perdidos y encontrados, facilitando su localización, identificación y recuperación mediante una plataforma accesible y adaptable a distintos dispositivos.

## 3. Tecnologías del proyecto

### Frontend
- Angular.
- Angular Standalone Components.
- TypeScript.
- SCSS.
- Angular Router.
- HttpClient para consumir servicios HTTP.
- Progressive Web App (PWA).

### Backend
- API REST desarrollada con ASP.NET Core.
- Entity Framework Core.
- PostgreSQL.
- Autenticación y autorización mediante JWT.

**Nota:** Las versiones exactas, direcciones de despliegue y contratos de los endpoints deberán documentarse conforme se confirme la configuración del proyecto y de la API.

## 4. Arquitectura aprobada

Se utilizará una arquitectura basada en funcionalidades (Feature-Based Architecture).

El código se organizará por módulos funcionales, de manera que cada funcionalidad tenga sus propias páginas, componentes, servicios, modelos y rutas cuando corresponda.

La estructura general será:

- `core/`: servicios singleton, autenticación, guards e interceptores globales.
- `shared/`: componentes, directivas y pipes reutilizables.
- `layouts/`: estructuras generales de navegación y presentación.
- `features/`: funcionalidades principales del sistema.

Cada funcionalidad podrá contener:

- `pages/`: pantallas completas.
- `components/`: componentes propios de la funcionalidad.
- `services/`: servicios para acceder a la API y coordinar operaciones.
- `models/`: interfaces y tipos de datos.
- Rutas propias cuando sea necesario.

## 5. Funcionalidades contempladas

Las siguientes áreas forman parte de la propuesta funcional inicial:

1. Autenticación y gestión de cuentas.
2. Panel principal.
3. Gestión de objetos perdidos.
4. Gestión de objetos encontrados.
5. Reclamaciones de objetos.
6. Gestión de usuarios.
7. Gestión de instituciones.
8. Notificaciones.
9. Administración.
10. Perfil de usuario.

La inclusión definitiva y el alcance detallado de cada funcionalidad deberán validarse con los requisitos del sistema y los endpoints disponibles en la API.

## 6. Roles de usuario

Se contempla inicialmente la existencia de los siguientes perfiles:

- Alumno: consulta y registra objetos, además de realizar reclamaciones según sus permisos.
- Administrador institucional: gestiona las operaciones correspondientes a su institución.
- Administrador del sistema: administra aspectos generales de la plataforma.

Los permisos específicos de cada rol, así como sus restricciones, deberán confirmarse con las reglas de negocio y la implementación del backend.

## 7. Decisiones aprobadas

- El frontend se desarrollará utilizando Angular.
- Se utilizará Angular Standalone.
- La arquitectura será Feature-Based Architecture.
- Los estilos se desarrollarán con SCSS.
- La navegación se administrará mediante Angular Router.
- La aplicación consumirá una API REST mediante HttpClient.
- Se organizarán las funcionalidades de manera independiente.
- Se utilizará carga diferida (lazy loading) cuando sea conveniente.
- La aplicación tendrá un diseño responsive y orientación PWA.

## 8. Decisiones pendientes

- Definir la biblioteca o estrategia definitiva de componentes visuales.
- Confirmar los endpoints y DTO disponibles en la API.
- Definir las rutas definitivas de cada rol.
- Confirmar los permisos específicos de cada tipo de usuario.
- Definir la estrategia de almacenamiento del token JWT.
- Determinar el alcance final de las notificaciones.
- Definir las funcionalidades que estarán disponibles sin conexión.
- Confirmar la estrategia de pruebas.
- Definir los ambientes de desarrollo y producción.

## 9. Reglas de desarrollo

1. Mantener la organización basada en funcionalidades.
2. Evitar duplicar componentes y servicios.
3. Colocar en `shared/` únicamente elementos reutilizables entre funcionalidades.
4. Mantener en `core/` los servicios y mecanismos globales.
5. Evitar colocar toda la lógica de la aplicación en los componentes.
6. Utilizar servicios para la comunicación con la API.
7. Mantener tipados los datos mediante interfaces y modelos TypeScript.
8. Mantener las rutas organizadas y utilizar lazy loading cuando corresponda.
9. Respetar los contratos de la API.
10. No almacenar secretos ni credenciales directamente en el código fuente.
11. No considerar los guards del frontend como sustituto de la autorización del backend.
12. Mantener compatibilidad con dispositivos móviles y de escritorio.

## 10. Restricciones

- El frontend dependerá de los servicios disponibles en la API.
- No se deben inventar endpoints ni estructuras de respuesta.
- Las reglas de autorización deben validarse también en el backend.
- Las funcionalidades que dependan de servicios externos deberán implementarse cuando estén disponibles sus configuraciones.
- Las decisiones pendientes no deberán tratarse como requisitos aprobados.

## 11. Fuera del alcance inicial

Durante la configuración inicial no se contempla:

- Modificar la arquitectura interna del backend.
- Crear nuevos endpoints sin revisar primero las necesidades y contratos existentes.
- Implementar funcionalidades que todavía no hayan sido definidas.
- Integrar servicios externos sin una necesidad confirmada.
- Implementar sincronización offline avanzada sin definir previamente sus requisitos.

## 12. Criterios generales de calidad

El proyecto deberá:

- Mantener una estructura clara y escalable.
- Separar adecuadamente las responsabilidades.
- Permitir incorporar nuevas funcionalidades sin modificar innecesariamente las existentes.
- Mantener una comunicación organizada con la API.
- Ser adaptable a diferentes tamaños de pantalla.
- Facilitar las tareas de mantenimiento y pruebas.