# Plan de implementación - FindIt

## 1. Objetivo

Definir las etapas de desarrollo del frontend de FindIt utilizando Angular Standalone y una arquitectura basada en funcionalidades.

El desarrollo se realizará mediante incrementos progresivos, verificando cada etapa antes de avanzar a la siguiente.

## 2. Estrategia de implementación

Se utilizará un desarrollo incremental.

Cada incremento deberá contar con:

- Objetivo definido.
- Alcance delimitado.
- Archivos involucrados.
- Pasos de implementación.
- Criterios de aceptación.
- Verificación del resultado.

## 3. Etapas del proyecto

### Incremento 01 - Documentación y arquitectura

**Objetivo:** establecer las bases documentales y estructurales del proyecto.

Actividades:

1. Crear la carpeta `docs/`.
2. Crear `PROJECT_CONTEXT.md`.
3. Crear `CURRENT_TASK.md`.
4. Crear `IMPLEMENTATION_PLAN.md`.
5. Definir la arquitectura Feature-Based.
6. Documentar las responsabilidades de `core/`, `shared/`, `layouts/` y `features/`.
7. Identificar decisiones aprobadas y pendientes.

Criterios de aceptación:

- Los tres documentos existen.
- La arquitectura está documentada.
- El alcance está definido.
- Las decisiones pendientes están identificadas.

### Incremento 02 - Configuración base del frontend

**Objetivo:** preparar la aplicación Angular para el desarrollo.

Actividades:

1. Revisar la estructura generada por Angular CLI.
2. Crear las carpetas principales de la arquitectura.
3. Revisar la configuración de Angular Standalone.
4. Configurar la navegación principal.
5. Configurar los ambientes de desarrollo y producción.
6. Preparar la configuración de HttpClient.
7. Verificar que la aplicación compile y se ejecute.

Criterios de aceptación:

- La estructura principal está creada.
- La aplicación inicia correctamente.
- Las rutas principales están configuradas.
- HttpClient está disponible para consumir la API.

### Incremento 03 - Autenticación y autorización

**Objetivo:** implementar el acceso al sistema según las cuentas y permisos definidos por el backend.

Actividades:

1. Revisar los endpoints de autenticación.
2. Revisar los DTO de registro e inicio de sesión.
3. Implementar los servicios de autenticación.
4. Crear las pantallas de registro e inicio de sesión.
5. Implementar la verificación de cuenta cuando corresponda.
6. Configurar el manejo del token JWT.
7. Implementar guards de autenticación y roles.
8. Configurar el interceptor HTTP correspondiente.

Criterios de aceptación:

- El usuario puede iniciar sesión mediante la API.
- Se muestran los errores de autenticación.
- La sesión se gestiona de acuerdo con la estrategia aprobada.
- Las rutas protegidas respetan los permisos.
- El backend valida la autorización de las operaciones.

### Incremento 04 - Layouts y navegación

**Objetivo:** establecer la estructura visual y la navegación de la aplicación.

Actividades:

1. Crear el layout público.
2. Crear el layout del alumno.
3. Crear el layout administrativo.
4. Implementar menús de navegación.
5. Configurar rutas según los permisos.
6. Adaptar los layouts a dispositivos móviles.

Criterios de aceptación:

- Cada perfil accede a su navegación correspondiente.
- Los menús permiten acceder a las funcionalidades autorizadas.
- La interfaz se adapta a distintos tamaños de pantalla.

### Incremento 05 - Objetos perdidos y encontrados

**Objetivo:** implementar la gestión de publicaciones de objetos.

Actividades:

1. Revisar los endpoints disponibles.
2. Definir los modelos y DTO.
3. Implementar los servicios de acceso a la API.
4. Crear las páginas de listado.
5. Crear los formularios de registro.
6. Implementar los detalles de cada objeto.
7. Implementar edición y operaciones permitidas.
8. Incorporar filtros y búsquedas cuando estén soportados por la API.

Criterios de aceptación:

- Se muestran los objetos obtenidos desde la API.
- Se pueden registrar objetos mediante los formularios correspondientes.
- Se muestran los detalles de las publicaciones.
- Las operaciones respetan los permisos del usuario.

### Incremento 06 - Reclamaciones

**Objetivo:** permitir gestionar las solicitudes para recuperar objetos.

Actividades:

1. Revisar los endpoints de reclamaciones.
2. Definir modelos y DTO.
3. Implementar los servicios.
4. Crear la pantalla de solicitudes.
5. Crear el formulario de reclamación.
6. Implementar la consulta del estado.
7. Implementar las operaciones administrativas disponibles.

Criterios de aceptación:

- El usuario puede consultar sus reclamaciones.
- Las solicitudes se registran correctamente.
- Los estados mostrados corresponden a la información de la API.
- Las operaciones administrativas respetan los permisos.

### Incremento 07 - Notificaciones

**Objetivo:** integrar el sistema de notificaciones disponible en el backend.

Actividades:

1. Revisar los endpoints y mecanismos de notificación.
2. Implementar el servicio de notificaciones.
3. Crear el componente de notificaciones.
4. Mostrar las notificaciones del usuario.
5. Implementar las acciones disponibles.
6. Integrar notificaciones push si el alcance y los servicios lo permiten.

Criterios de aceptación:

- Las notificaciones se consultan correctamente.
- Se muestran al usuario correspondiente.
- Las acciones disponibles funcionan según la API.
- Se respetan los permisos de acceso.

### Incremento 08 - Administración y usuarios

**Objetivo:** implementar las herramientas de administración del sistema.

Actividades:

1. Revisar los endpoints administrativos.
2. Implementar la gestión de usuarios.
3. Implementar la gestión de instituciones.
4. Crear las páginas administrativas.
5. Implementar las operaciones permitidas.
6. Aplicar las restricciones por rol.

Criterios de aceptación:

- Las operaciones administrativas disponibles funcionan.
- Los usuarios solo pueden realizar acciones autorizadas.
- La información mostrada corresponde a la API.

### Incremento 09 - Perfil de usuario

**Objetivo:** permitir consultar y administrar la información personal del usuario.

Actividades:

1. Revisar los endpoints de perfil.
2. Crear los modelos correspondientes.
3. Implementar el servicio de perfil.
4. Crear la pantalla de información personal.
5. Implementar las modificaciones permitidas.

Criterios de aceptación:

- El usuario puede consultar su información.
- Puede actualizar los datos permitidos.
- Se muestran los resultados y errores de la API.

### Incremento 10 - PWA y diseño responsive

**Objetivo:** preparar la aplicación para su utilización como aplicación web progresiva.

Actividades:

1. Configurar el soporte PWA.
2. Configurar el manifiesto.
3. Preparar los recursos de instalación.
4. Revisar la estrategia de caché.
5. Evaluar los escenarios de funcionamiento sin conexión.
6. Verificar la experiencia en dispositivos móviles y escritorio.

Criterios de aceptación:

- La aplicación cumple los requisitos PWA definidos.
- Puede instalarse en los navegadores compatibles.
- La interfaz funciona correctamente en diferentes resoluciones.
- La estrategia offline respeta las restricciones de seguridad y datos.

### Incremento 11 - Pruebas y preparación para producción

**Objetivo:** verificar la estabilidad y preparar el frontend para su despliegue.

Actividades:

1. Ejecutar pruebas unitarias.
2. Realizar pruebas de integración con la API.
3. Validar los flujos principales.
4. Revisar errores de consola.
5. Verificar rutas y permisos.
6. Revisar el rendimiento.
7. Configurar los ambientes de producción.
8. Preparar el proceso de compilación y despliegue.

Criterios de aceptación:

- Los flujos principales funcionan correctamente.
- No existen errores críticos conocidos.
- La aplicación compila para producción.
- La configuración de producción utiliza los servicios correspondientes.

## 4. Reglas para avanzar entre incrementos

1. No iniciar un incremento sin definir su objetivo y alcance.
2. Revisar la API antes de implementar servicios que dependan de ella.
3. No inventar endpoints, modelos ni reglas de negocio.
4. Verificar los criterios de aceptación antes de marcar un incremento como terminado.
5. Registrar los cambios de arquitectura.
6. Actualizar `CURRENT_TASK.md` al comenzar un nuevo incremento.
7. Mantener actualizado `PROJECT_CONTEXT.md` cuando se aprueben decisiones generales.
8. Actualizar este plan cuando cambie el alcance del proyecto.

## 5. Estado general

| Incremento | Estado |

| 01. Documentación y arquitectura | En preparación |
| 02. Configuración base | Pendiente |
| 03. Autenticación | Pendiente |
| 04. Layouts y navegación | Pendiente |
| 05. Objetos perdidos y encontrados | Pendiente |
| 06. Reclamaciones | Pendiente |
| 07. Notificaciones | Pendiente |
| 08. Administración y usuarios | Pendiente |
| 09. Perfil | Pendiente |
| 10. PWA y responsive | Pendiente |
| 11. Pruebas y producción | Pendiente |

## 6. Resultado esperado

Al finalizar las etapas, FindIt contará con un frontend organizado por funcionalidades, conectado con su API REST, con navegación según permisos, diseño responsive y soporte PWA de acuerdo con los requisitos aprobados.