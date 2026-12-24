# AUDITORÍA TÉCNICA — AMOR DE PATITAS

Actúa como Arquitecto de Software Senior y realiza una auditoría técnica del proyecto Amor de Patitas que acabas de construir.

## Objetivo

Determinar si la implementación respeta el prompt maestro, la arquitectura Angular + AWS Amplify Gen 2 y los principios de Clean Architecture.

IMPORTANTE:
- Esta tarea es exclusivamente de auditoría.
- No modifiques archivos.
- No instales dependencias.
- No elimines archivos.
- No ejecutes despliegues.
- No crees recursos en AWS.
- No corrijas automáticamente los problemas.
- Primero entrega un diagnóstico.

## 1. Inspección de estructura

Verifica que existan las carpetas y archivos esperados:

- AGENTS.md
- docs/development-standards/
- docs/architecture/
- docs/decisions/
- amplify/
- src/app/core/
- src/app/shared/
- src/app/features/
- packages/shared-contracts/
- tests/
- .github/workflows/

Identifica:
- Archivos faltantes.
- Archivos vacíos.
- Carpetas innecesarias.
- Responsabilidades mal ubicadas.
- Archivos duplicados.

## 2. Auditoría de arquitectura

Comprueba:

1. Que Angular esté separado del backend.
2. Que las funciones Lambda tengan responsabilidades específicas.
3. Que los handlers deleguen en casos de uso.
4. Que las reglas de negocio no dependan de AWS.
5. Que el dominio no importe SDKs de AWS.
6. Que los adaptadores encapsulen las integraciones externas.
7. Que existan interfaces para repositorios y proveedores de IA.
8. Que el motor de matching esté separado de la infraestructura.
9. Que no existan dependencias circulares.
10. Que los contratos compartidos no dependan de Angular ni de AWS.

Identifica cualquier incumplimiento y proporciona la ruta exacta de los archivos afectados.

## 3. Auditoría de Angular

Verifica:

- Uso de componentes standalone.
- Organización por features.
- Separación entre componentes y servicios.
- Uso apropiado de Signals y RxJS.
- Lazy loading donde corresponda.
- Manejo de errores.
- Tipado estricto.
- Ausencia de lógica de negocio en componentes visuales.

## 4. Auditoría de Amplify Gen 2

Inspecciona:

- amplify/backend.ts
- amplify/auth/
- amplify/data/
- amplify/storage/
- amplify/functions/

Comprueba que se utilicen las APIs reales de la versión instalada de Amplify Gen 2.

Verifica:
- Registro de recursos.
- Configuración de funciones.
- Relaciones entre recursos.
- Permisos.
- Autorización.
- Variables de entorno.
- Configuración de ejecución.

No consideres válida una integración solamente porque existen archivos con nombres correctos.

## 5. Auditoría de seguridad

Busca:

- Secretos o credenciales.
- Configuraciones inseguras de CORS.
- Permisos excesivos.
- Exposición de información interna en errores.
- Datos sensibles en logs.
- Operaciones protegidas sin autorización backend.
- Acceso indebido desde frontend a recursos privilegiados.

## 6. Auditoría de calidad

Ejecuta, si están configurados:

- ESLint.
- TypeScript typecheck.
- Pruebas unitarias.
- Pruebas de integración.
- Build de Angular.

No afirmes que una validación pasó si no ejecutaste el comando correspondiente.

Registra los comandos y sus resultados.

## 7. Auditoría de documentación

Comprueba que:

- AGENTS.md contenga reglas arquitectónicas.
- PROMPT-MAESTRO.md exista o indique que está pendiente.
- README.md explique cómo ejecutar el proyecto.
- Existan ADRs.
- Las versiones documentadas coincidan con package.json.
- Los comandos documentados realmente existan.

## 8. Informe final

Entrega una tabla con:

| Área | Estado | Hallazgos | Riesgo |
|---|---|---|---|

Utiliza estos estados:

- CORRECTO
- PARCIAL
- INCORRECTO
- PENDIENTE DE VALIDACIÓN

Clasifica los hallazgos por prioridad:

- CRÍTICA
- ALTA
- MEDIA
- BAJA

Finalmente presenta:

1. Resumen ejecutivo.
2. Porcentaje de cumplimiento estimado, explicando cómo lo calculaste.
3. Problemas que deben corregirse antes de continuar.
4. Archivos que necesitan modificaciones.
5. Recomendaciones de mejora.
6. Propuesta de siguiente etapa de desarrollo.

No modifiques nada hasta recibir autorización explícita.
