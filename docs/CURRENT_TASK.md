# Tarea actual - Documentación y arquitectura inicial de FindIt

## 1. Identificación

**Proyecto:** FindIt

**Incremento:** 01 - Documentación y definición de arquitectura.

**Estado:** En preparación.

**Arquitectura:** Feature-Based Architecture.

## 2. Objetivo de la tarea

Establecer la documentación técnica inicial del proyecto FindIt y definir la organización del frontend utilizando una arquitectura basada en funcionalidades.

El objetivo es contar con una estructura documentada antes de comenzar la implementación de las funcionalidades del sistema.

## 3. Alcance

### Incluido

- Crear `PROJECT_CONTEXT.md`.
- Crear `CURRENT_TASK.md`.
- Crear `IMPLEMENTATION_PLAN.md`.
- Documentar el propósito y contexto de FindIt.
- Registrar las tecnologías aprobadas.
- Documentar la arquitectura basada en funcionalidades.
- Definir la responsabilidad de las carpetas principales.
- Identificar decisiones aprobadas y pendientes.
- Establecer reglas y restricciones de desarrollo.
- Definir criterios verificables para completar este incremento.

### Excluido

- Implementar pantallas de usuario.
- Crear formularios de autenticación.
- Conectar el frontend con los endpoints de la API.
- Implementar servicios de negocio.
- Crear componentes visuales.
- Implementar notificaciones.
- Configurar funcionalidades avanzadas de PWA.
- Modificar el backend.

## 4. Decisiones aprobadas

- Utilizar Angular Standalone.
- Utilizar SCSS.
- Implementar una arquitectura Feature-Based.
- Separar las funcionalidades del código global.
- Utilizar Angular Router para la navegación.
- Consumir la API REST mediante HttpClient.

## 5. Decisiones pendientes

- Biblioteca definitiva de componentes visuales.
- Organización definitiva de las rutas por rol.
- Contratos definitivos de los endpoints.
- Estrategia de almacenamiento y renovación del JWT.
- Estrategia de pruebas unitarias y de integración.
- Configuración definitiva de la PWA.
- Detalle de permisos y reglas de negocio.

## 6. Reglas de implementación

1. No crear carpetas innecesarias.
2. Cada funcionalidad debe mantener sus archivos relacionados agrupados.
3. Los componentes exclusivos de una funcionalidad deben permanecer dentro de ella.
4. Los componentes compartidos deben ubicarse en `shared/`.
5. Los servicios globales deben ubicarse en `core/`.
6. No duplicar lógica entre funcionalidades.
7. Mantener los modelos y DTO tipados.
8. No asumir endpoints que no estén documentados.
9. Registrar cualquier cambio importante en las decisiones del proyecto.

## 7. Criterios de aceptación

La tarea se considerará terminada cuando:

- [ ] Exista el archivo `PROJECT_CONTEXT.md`.
- [ ] Exista el archivo `CURRENT_TASK.md`.
- [ ] Exista el archivo `IMPLEMENTATION_PLAN.md`.
- [ ] Los tres documentos describan el mismo contexto del proyecto.
- [ ] Se encuentre documentada la arquitectura Feature-Based.
- [ ] Se distingan las decisiones aprobadas de las pendientes.
- [ ] Se encuentre definido el alcance y lo que queda fuera.
- [ ] Existan criterios verificables de aceptación.
- [ ] Se documenten restricciones y reglas de desarrollo.
- [ ] El plan de implementación contenga pasos concretos y ordenados.

## 8. Resultado esperado

Contar con una base documental que permita desarrollar FindIt de manera organizada, establecer las responsabilidades de cada área del frontend y orientar los siguientes incrementos de implementación.