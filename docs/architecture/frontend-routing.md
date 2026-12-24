# Routing frontend

`src/app/app.routes.ts` registra las fronteras lazy: dashboard, auth, dogs, applicants y matching. Cada feature define sus rutas en `<feature>.routes.ts`; las páginas se cargan con `loadComponent`. La ruta raíz lleva al dashboard y cualquier URL no reconocida lleva a `/404`.

No se aplican guards todavía porque la política de roles no está definida. Al acordarla, registrar guards funcionales en `core/guards`; el backend sigue siendo responsable de autorización. Añadir rutas hijas dentro del feature propietario, sin importar páginas de otra feature.
