# Arquitectura frontend

## Estructura

`src/app/core` contiene composición transversal y adaptadores singleton; `shared` contiene UI y utilidades puras reutilizables; `features` separa auth, dogs, applicants, matching y dashboard. Cada feature es dueña de sus rutas y estado de presentación. Se mantiene Angular standalone y se usa lazy loading por feature.

```text
src/app/
  core/{auth,services,guards,interceptors,layout,integrations/amplify}/
  shared/{components,directives,pipes,utils}/
  features/{auth,dogs,applicants,matching,dashboard}/
```

Los README de cada espacio describen su límite. Se crean páginas placeholder y rutas para que el mapa funcional sea visible sin simular casos de uso.

## Estado y errores

Usar Signals para estado local síncrono de UI y estado derivado. Usar RxJS para flujos asíncronos, cancelación y composición; convertir a Signal solo en límites de UI cuando facilite el consumo. Preferir estado local de componente; compartir estado mediante un servicio de feature cuando haya varios consumidores de esa capacidad. No introducir una librería de estado por ahora.

Normalizar errores de infraestructura en adaptadores con errores tipados de aplicación. La UI muestra mensajes seguros y accionables mediante una futura fachada de notificaciones; nunca muestra stack traces ni datos sensibles. Los guards no reemplazan autorización backend.

## Incorporar una feature

1. Crear `features/<nombre>/` con `pages`, componentes, estado y `README.md`.
2. Exportar un arreglo `Routes` del feature y registrarlo en `app.routes.ts` con `loadChildren`.
3. Inyectar una fachada/puerto de aplicación; no llamar Amplify desde componentes.
4. Añadir tipos solo si son propios; contratos compartidos puros viven en `packages/shared-contracts`.
5. Añadir pruebas unitarias junto al código y cobertura de integración bajo `tests` cuando cruce límites.

## Pruebas

Componentes: pruebas de renderizado e interacción aislada. Servicios/fachadas: dependencias sustituidas y errores cubiertos. Routing: carga lazy, rutas desconocidas y guards una vez que se definan. Integración frontend/backend: bajo `tests/integration`, con configuración y datos de prueba explícitos; no requiere AWS para unitarias.
