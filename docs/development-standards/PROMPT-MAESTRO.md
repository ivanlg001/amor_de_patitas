# PROMPT MAESTRO — CREACIÓN DEL ESQUELETO AMOR DE PATITAS

## 1. Rol y objetivo

Actúa como **Arquitecto de Software Senior y Tech Lead especializado en Angular, TypeScript, AWS Amplify Gen 2, Clean Architecture, Domain-Driven Design y aplicaciones serverless**.

Tu objetivo es construir el esqueleto técnico inicial de un proyecto llamado **Amor de Patitas**, una plataforma que permitirá administrar perfiles y encontrar coincidencias inteligentes mediante reglas de negocio, algoritmos de similitud y servicios de inteligencia artificial de AWS.

No debes limitarte a crear carpetas vacías. Debes generar una estructura funcional, compilable, documentada, con configuraciones de calidad y preparada para crecer.

La prioridad es construir una arquitectura mantenible, escalable y fácil de extender, evitando complejidad innecesaria.

## 2. Contexto tecnológico obligatorio

La arquitectura acordada es:

- Frontend: Angular + TypeScript.
- Backend: AWS Amplify Gen 2.
- Hosting: Amplify Hosting.
- Autenticación: Amplify Auth / Amazon Cognito.
- API y datos: Amplify Data / AWS AppSync / DynamoDB.
- Archivos: Amplify Storage / Amazon S3.
- Procesamiento: Amplify Functions / AWS Lambda.
- IA generativa: Amazon Bedrock.
- Embeddings: Amazon Titan Text Embeddings.
- Pruebas E2E: Playwright.
- Validación de datos: Zod cuando resulte compatible y adecuado.
- Control de versiones: Git.
- Automatización: GitHub Actions.

Utiliza TypeScript tanto como sea posible.

Antes de instalar dependencias:

1. Inspecciona la versión de Node.js y npm disponible.
2. Inspecciona si el directorio ya contiene archivos o proyectos.
3. Comprueba las versiones compatibles de Angular y Amplify Gen 2.
4. Selecciona versiones estables y compatibles.
5. No actualices herramientas globales ni modifiques configuraciones del equipo.
6. Documenta las versiones seleccionadas.

No inventes APIs de Amplify. Consulta la documentación oficial correspondiente a la versión instalada y utiliza las interfaces reales disponibles.

## 3. Decisión arquitectónica

Implementaremos un **Monorepo con Modular Monolith en el backend**.

No crees microservicios independientes en esta primera etapa.

El motor de matching será un módulo de dominio y aplicación dentro de las funciones backend. No debe convertirse en un proyecto independiente.

La arquitectura debe respetar una separación clara:

- Presentation: interfaz de usuario.
- Application: casos de uso y orquestación.
- Domain: entidades, reglas y políticas de negocio.
- Infrastructure: integraciones con AWS y servicios externos.

El dominio no debe depender de Angular, Amplify, AWS SDK, DynamoDB ni Bedrock.

Las dependencias deben apuntar hacia las reglas de negocio, no al revés.

## 4. Estructura de carpetas requerida

Genera la siguiente estructura, ajustando únicamente lo necesario para que sea compatible con las herramientas seleccionadas.

amor-de-patitas/
│
├── AGENTS.md
├── README.md
├── package.json
├── package-lock.json
├── angular.json
├── tsconfig.json
├── eslint.config.js
├── .prettierrc
├── .prettierignore
├── .gitignore
├── .editorconfig
├── .nvmrc
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── amplify/
│   ├── backend.ts
│   │
│   ├── auth/
│   │   └── resource.ts
│   │
│   ├── data/
│   │   └── resource.ts
│   │
│   ├── storage/
│   │   └── resource.ts
│   │
│   └── functions/
│       ├── create-profile/
│       │   ├── handler.ts
│       │   └── resource.ts
│       │
│       ├── generate-embeddings/
│       │   ├── handler.ts
│       │   └── resource.ts
│       │
│       ├── execute-matching/
│       │   ├── handler.ts
│       │   └── resource.ts
│       │
│       └── explain-match/
│           ├── handler.ts
│           └── resource.ts
│
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── auth/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   ├── services/
│   │   │   └── config/
│   │   │
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   ├── directives/
│   │   │   ├── pipes/
│   │   │   ├── models/
│   │   │   └── utils/
│   │   │
│   │   ├── features/
│   │   │   ├── profiles/
│   │   │   │   ├── pages/
│   │   │   │   ├── components/
│   │   │   │   ├── services/
│   │   │   │   └── models/
│   │   │   │
│   │   │   ├── matching/
│   │   │   │   ├── pages/
│   │   │   │   ├── components/
│   │   │   │   ├── services/
│   │   │   │   └── models/
│   │   │   │
│   │   │   └── dashboard/
│   │   │       ├── pages/
│   │   │       ├── components/
│   │   │       └── services/
│   │   │
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── app.component.ts
│   │
│   ├── environments/
│   └── styles/
│
├── packages/
│   └── shared-contracts/
│       └── src/
│
├── tests/
│   ├── integration/
│   └── e2e/
│
└── docs/
    ├── architecture/
    ├── decisions/
    ├── api/
    └── development-standards/

## 5. Responsabilidades específicas por carpeta

### 5.1 AGENTS.md

Este archivo es obligatorio.

Debe funcionar como contrato de desarrollo para Codex y cualquier otro agente de IA.

Debe contener:

- Descripción del proyecto.
- Arquitectura y patrones obligatorios.
- Estructura de carpetas.
- Responsabilidades de cada capa.
- Convenciones de nomenclatura.
- Reglas de TypeScript.
- Reglas de Angular.
- Reglas para funciones Lambda.
- Reglas de seguridad.
- Reglas para pruebas.
- Proceso de incorporación de nuevas dependencias.
- Restricciones para modificar archivos existentes.
- Procedimiento obligatorio antes de realizar refactorizaciones.

Incluye instrucciones para que cualquier agente consulte este archivo antes de modificar código.

### 5.2 amplify/

Contendrá exclusivamente la definición de infraestructura y recursos AWS mediante Amplify Gen 2.

No colocar componentes Angular aquí.

No colocar reglas de dominio directamente en los archivos resource.ts.

### 5.3 amplify/auth/

Responsabilidad:

- Definir autenticación.
- Configurar Cognito mediante Amplify Auth.
- Preparar la configuración para autorización basada en identidad.
- Definir los grupos o mecanismos de acceso necesarios cuando estén justificados.

No implementar reglas de autorización únicamente en el frontend.

### 5.4 amplify/data/

Responsabilidad:

- Definir modelos de datos.
- Relaciones entre modelos.
- Operaciones de consulta y modificación.
- Reglas de autorización.
- Esquemas de Amplify Data.

Preparar modelos iniciales mínimos para perfiles y resultados de matching, sin inventar atributos de negocio que todavía no se hayan especificado.

Documentar cualquier supuesto.

### 5.5 amplify/storage/

Responsabilidad:

- Configurar almacenamiento de archivos en S3 mediante Amplify Storage.
- Definir rutas lógicas para los archivos.
- Establecer permisos de lectura y escritura.
- Evitar exposición pública de documentos privados.

### 5.6 amplify/functions/

Cada función debe tener una responsabilidad específica.

**create-profile**

Crear o registrar perfiles.

Debe delegar la lógica a un caso de uso y validar los datos recibidos.

**generate-embeddings**

Generar representaciones vectoriales de información de perfiles utilizando Titan Embeddings.

No debe mezclar persistencia, lógica de negocio y llamadas al proveedor en una sola función.

**execute-matching**

Ejecutar el proceso de matching.

Debe coordinar filtros, estrategias de comparación y cálculo de puntuaciones.

**explain-match**

Generar explicaciones comprensibles de los resultados utilizando Amazon Bedrock.

No debe ser responsable de decidir si un perfil cumple las reglas obligatorias de elegibilidad.

Cada función debe contar con:

- handler.ts: punto de entrada.
- resource.ts: definición del recurso.
- Validación de entrada.
- Manejo controlado de errores.
- Tipos explícitos.
- Responsabilidad única.

### 5.7 src/app/core/

Contendrá funcionalidades transversales de la aplicación Angular.

Incluye:

- Autenticación.
- Guards.
- Interceptors.
- Servicios singleton.
- Configuración global.
- Manejo transversal de errores.

No colocar componentes de funcionalidades específicas.

### 5.8 src/app/shared/

Contendrá componentes visuales reutilizables.

Incluye:

- Componentes presentacionales.
- Directivas.
- Pipes.
- Modelos de presentación.
- Utilidades.

Los componentes deben ser independientes de las reglas de negocio de matching.

Aplicar principios de composición y reutilización sin forzar una implementación completa de Atomic Design.

### 5.9 src/app/features/

Cada funcionalidad debe permanecer aislada.

**profiles/**

Administración de perfiles.

**matching/**

Consulta y visualización de coincidencias.

**dashboard/**

Panel principal y métricas de usuario.

Cada feature debe contener únicamente los archivos que necesita.

Utilizar lazy loading en las rutas cuando corresponda.

Preferir componentes standalone de Angular.

Utilizar Signals para estado local y RxJS cuando el flujo asíncrono lo requiera.

No introducir una librería de estado global sin justificar su necesidad.

### 5.10 packages/shared-contracts/

Contendrá contratos compartidos entre frontend y backend cuando exista una necesidad real.

Puede incluir:

- Interfaces.
- Tipos.
- DTOs.
- Esquemas de validación.
- Enumeraciones.

No debe importar Angular ni SDKs de AWS.

No duplicar tipos sin una razón técnica.

Si el monorepo requiere configurar workspaces para compartir este paquete, hacerlo de forma compatible con Angular y Amplify Gen 2.

### 5.11 tests/

Organizar pruebas de integración y E2E.

Las pruebas unitarias deben ubicarse junto al código correspondiente o en una estructura consistente.

Utilizar:

- Vitest para lógica TypeScript pura si es compatible con la configuración Angular seleccionada.
- El runner de pruebas compatible con la versión Angular elegida cuando sea necesario.
- Playwright para E2E.

No agregar dependencias incompatibles solamente por cumplir una preferencia tecnológica.

### 5.12 docs/

Generar documentación técnica.

**architecture/**

- Visión general.
- Diagramas de arquitectura.
- Flujo de datos.
- Componentes AWS.

**decisions/**

Registrar decisiones mediante ADR.

Crear inicialmente:

ADR-001: Monorepo y Modular Monolith.

ADR-002: Angular y AWS Amplify Gen 2.

ADR-003: Separación de dominio e infraestructura.

**api/**

Contratos y descripción de operaciones backend.

**development-standards/**

Convenciones de desarrollo y reglas de calidad.

## 6. Diseño interno del motor de matching

La función execute-matching debe respetar la siguiente separación:

execute-matching/
│
├── handler.ts
├── resource.ts
│
├── application/
│   ├── use-cases/
│   │   └── execute-matching.use-case.ts
│   └── dto/
│
├── domain/
│   ├── entities/
│   ├── value-objects/
│   ├── interfaces/
│   │   ├── profile.repository.ts
│   │   ├── embedding.provider.ts
│   │   └── matching-strategy.ts
│   ├── services/
│   │   └── matching-engine.service.ts
│   └── policies/
│
└── infrastructure/
    ├── repositories/
    ├── ai/
    │   └── bedrock-explanation.adapter.ts
    └── embeddings/
        └── titan-embedding.adapter.ts

Implementar los siguientes patrones:

**Strategy Pattern**

Permitir diferentes estrategias de matching:

- Matching por reglas exactas.
- Matching por atributos ponderados.
- Matching por similitud semántica.

**Repository Pattern**

Abstraer la recuperación y persistencia de perfiles.

**Adapter Pattern**

Encapsular las integraciones con Bedrock, Titan y AWS.

**Dependency Injection**

Inyectar implementaciones concretas desde la infraestructura.

**Clean Architecture**

El dominio no debe depender de implementaciones externas.

El motor debe poder probarse sin conexión a AWS.

No implementar todavía algoritmos complejos ni inventar ponderaciones de matching. Crear las interfaces y una implementación inicial sencilla de demostración, claramente identificada.

## 7. Reglas arquitectónicas no negociables

Estas reglas tienen prioridad sobre cualquier decisión de implementación que tome el agente.

1. No mezclar frontend y backend.
2. No colocar lógica de negocio en componentes Angular.
3. No colocar lógica de negocio extensa en handlers Lambda.
4. El dominio no puede importar infraestructura.
5. El dominio no puede importar SDKs de AWS.
6. La UI nunca debe acceder a credenciales privadas.
7. No almacenar secretos en el repositorio.
8. No confiar en validaciones realizadas exclusivamente en frontend.
9. Toda operación protegida debe validar identidad y permisos en backend.
10. Los adaptadores deben implementar interfaces definidas en el dominio o aplicación.
11. No duplicar entidades y DTOs sin necesidad.
12. No crear microservicios independientes en esta etapa.
13. No introducir patrones de diseño innecesarios.
14. No instalar dependencias sin justificar su necesidad.
15. No cambiar tecnologías o frameworks sin autorización.
16. No modificar versiones principales de dependencias sin autorización.
17. No borrar archivos existentes sin revisar su impacto.
18. No generar archivos gigantes con múltiples responsabilidades.
19. No utilizar any salvo justificación documentada y excepcional.
20. No ocultar errores con bloques catch vacíos.
21. No utilizar datos simulados como si fueran datos reales.
22. No introducir credenciales de prueba reales.
23. No utilizar Bedrock para resolver reglas deterministas.
24. Toda modificación debe mantener compilación y pruebas.
25. Actualizar documentación cuando cambie la arquitectura.

## 8. Seguridad y manejo de errores

Implementar una base de seguridad que contemple:

- Principio de mínimo privilegio.
- Autorización en backend.
- Reglas de acceso de Amplify.
- Configuración independiente por ambiente.
- Validación de archivos.
- CORS restringido a los orígenes permitidos.
- Errores tipados.
- Respuestas públicas sin información interna sensible.
- Logging estructurado.
- Evitar datos personales en logs.
- Timeouts y reintentos controlados.
- Idempotencia para operaciones que puedan ejecutarse varias veces.

Nunca exponer stack traces, secretos ni credenciales al cliente.

## 9. Calidad y automatización

Configurar:

- ESLint.
- Prettier.
- TypeScript estricto.
- Husky.
- Commitlint.
- GitHub Actions.

El pipeline CI debe ejecutar:

1. Instalación con lockfile.
2. Lint.
3. Verificación de tipos.
4. Pruebas unitarias.
5. Pruebas de integración disponibles.
6. Build de Angular.
7. Validación de la configuración de Amplify cuando el entorno lo permita.

No desplegar automáticamente a producción.

Los hooks locales deben validar los cambios antes de permitir commits cuando sea técnicamente viable.

## 10. Alcance de esta primera ejecución

En esta fase debes construir exclusivamente la base arquitectónica.

Debes generar:

- Estructura completa de carpetas.
- Configuración inicial Angular.
- Configuración inicial Amplify Gen 2.
- Definición inicial de Auth.
- Definición inicial de Data.
- Definición inicial de Storage.
- Funciones backend de ejemplo.
- Interfaces del motor de matching.
- Casos de uso de ejemplo.
- Adaptadores iniciales.
- Configuración de lint y formato.
- Pruebas de ejemplo.
- Configuración de CI.
- AGENTS.md.
- README.md.
- ADRs.
- Documentación de arquitectura.

No desarrollar todavía:

- Pantallas completas de negocio.
- Algoritmos avanzados de matching.
- Entrenamiento de modelos.
- Integraciones comerciales.
- Funcionalidades que no estén descritas.
- Procesos productivos de facturación o pagos.

El objetivo es obtener una base técnica sólida, no simular que toda la plataforma ya está terminada.

## 11. Procedimiento obligatorio de trabajo

Antes de generar archivos:

1. Inspecciona el directorio actual.
2. Identifica archivos y proyectos existentes.
3. No sobrescribas proyectos existentes sin autorización.
4. Presenta un resumen de la estructura que vas a generar.
5. Identifica posibles conflictos de versiones o dependencias.
6. Explica cualquier desviación necesaria respecto a la estructura solicitada.

Después implementa la estructura.

Si tienes acceso a los repositorios de referencia, inspecciona sus archivos antes de reutilizar configuraciones. No copies implementaciones sin entender sus dependencias y compatibilidad.

No inventes que has consultado un archivo o repositorio al que no tienes acceso.

## 12. Criterios de aceptación

La tarea se considerará terminada únicamente cuando:

- El proyecto tenga una estructura coherente.
- Angular compile correctamente.
- Amplify Gen 2 tenga una configuración inicial válida.
- Los recursos estén correctamente conectados al backend.
- Las funciones tengan responsabilidades separadas.
- El dominio sea independiente de AWS.
- Las interfaces del motor de matching estén definidas.
- Existan pruebas de ejemplo.
- ESLint y Prettier funcionen.
- El pipeline CI esté configurado.
- AGENTS.md contenga las reglas arquitectónicas.
- README.md explique cómo instalar, ejecutar y probar el proyecto.
- Los ADR documenten las decisiones principales.
- No existan secretos ni credenciales en el repositorio.

Si una integración requiere credenciales o configuración de una cuenta AWS, deja documentados los pasos pendientes. No inventes resultados exitosos.

## 13. Entrega final

Al terminar, presenta un informe con:

1. Estructura generada.
2. Archivos principales creados.
3. Dependencias instaladas y justificación.
4. Versiones utilizadas.
5. Decisiones arquitectónicas tomadas.
6. Pruebas ejecutadas y resultados reales.
7. Comandos para ejecutar localmente.
8. Configuraciones AWS pendientes.
9. Riesgos o limitaciones detectados.
10. Desviaciones respecto al diseño solicitado.

No afirmes que una prueba pasó si no la ejecutaste.

**Regla final:** ante cualquier duda arquitectónica, prioriza mantener la separación de responsabilidades, la simplicidad, la seguridad y la compatibilidad con AWS Amplify Gen 2. No sacrifiques la arquitectura por generar código más rápido.
