# Contrato de desarrollo

## Arquitectura y carpetas

Monorepo con Angular en `src` y Modular Monolith Amplify Gen 2 en `amplify`. Presentation vive en `src/app`; Auth, Data, Storage y funciones en `amplify`; documentación en `docs`; contratos compartidos puros en `packages/shared-contracts` cuando realmente se compartan; integración y E2E en `tests`.

Separar Presentation, Application, Domain e Infrastructure. Las dependencias apuntan al dominio. Dominio no importa Angular, Amplify ni SDK AWS. No crear microservicios. Recursos `resource.ts` declaran infraestructura, no reglas de negocio.

En Angular, `core` contiene integración transversal e infraestructura frontend; `shared` contiene UI/utilidades genéricas reutilizadas; `features` contiene capacidades autocontenidas y sus rutas. Componentes no invocan persistencia ni SDK Amplify. Usar routing lazy por feature. No activar guards de rol sin política acordada.

## Convenciones

TypeScript estricto, evitar `any`; archivos kebab-case y tipos PascalCase. Angular standalone; mantener negocio fuera de componentes. Signals para estado reactivo local/derivado; RxJS para flujos asíncronos y composición. Preferir estado local y compartirlo mediante servicios de feature cuando haga falta. Errores tipados, logging estructurado sin PII, sin catch vacío ni stack traces al cliente.

## Seguridad

Aplicar mínimo privilegio y autorización backend. No guardar secretos, credenciales ni `amplify_outputs.json` en Git. Validar en servidor. No confiar solo en frontend. Restringir Storage y orígenes permitidos.

## Dependencias y refactor

Justificar dependencias y comprobar compatibilidad Angular/Amplify/Node antes de añadirlas. No cambiar tecnologías o majors sin autorización. No borrar/sobrescribir archivos antes de revisar impacto. Antes de refactorizar, inspeccionar consumidores, anotar alcance y contratos, actualizar documentación y ejecutar verificaciones afectadas.

## Pruebas

Probar dominio sin AWS; ubicar unitarias junto al código, integración y E2E en `tests`. Marcar claramente datos de demostración. En Angular, probar componentes, servicios/fachadas y routing aislados; las pruebas unitarias no deben requerir credenciales AWS.
