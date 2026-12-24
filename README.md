# Amor de Patitas

Base técnica con frontend Angular y backend AWS Amplify Gen 2 en un monorepo modular.

## Versiones

- Node.js 24.14.1 y npm 11.11.0 detectados localmente.
- Angular 21, compatible con Node 24.14.1 y TypeScript 5.9.
- Amplify Gen 2: `@aws-amplify/backend` y `@aws-amplify/backend-cli`; las versiones resueltas quedan fijadas en `package-lock.json`.

## Uso

Instalar desde el lockfile con `npm ci`, luego ejecutar `npm start`.

## Verificaciones

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run test:integration
npm test
npm run test:e2e
npm run build
```

Las pruebas unitarias e integración usan Vitest. E2E usa Playwright y requiere Chromium, instalable con `npx playwright install chromium`. Configurar credenciales AWS fuera del repositorio antes de ejecutar `npx ampx sandbox`. CI no despliega infraestructura.

El ejemplo de matching sigue siendo demostrativo; no implementa ponderaciones ni se conecta a AWS. Los campos iniciales de perfil y resultado quedan pendientes de validación con negocio.
