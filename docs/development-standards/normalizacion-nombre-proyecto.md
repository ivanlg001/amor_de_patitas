# Tarea: Normalizar el nombre e identidad del proyecto Amor de Patitas

Actúa como un Senior Software Engineer responsable de mantener la consistencia de un proyecto Angular + AWS Amplify Gen 2.

## 1. Contexto

El nombre oficial del proyecto es:

**Amor de Patitas**

Identificador técnico recomendado:

`amor-de-patitas`

La carpeta actual del repositorio es:

`amor_de_patitas`

La carpeta del repositorio puede conservar su nombre actual. No es necesario renombrarla.

## 2. Objetivo

Revisar el repositorio completo y corregir las referencias de nombres anteriores, nombres genéricos o inconsistencias para que el proyecto se identifique correctamente como Amor de Patitas.

## 3. Archivos y elementos que debes revisar

Inspecciona, como mínimo:

- `package.json`
- `package-lock.json`, si existe.
- `angular.json`
- `README.md`
- `AGENTS.md`
- Configuración de TypeScript.
- Configuración de ESLint y Prettier.
- Configuración de Amplify Gen 2.
- Nombre de la aplicación Angular.
- Título de la aplicación en el navegador.
- Metadatos HTML.
- Documentación dentro de `docs/`.
- Archivos de configuración de CI/CD.
- Referencias al nombre del proyecto en comentarios y configuraciones.

Busca también referencias a nombres de proyectos anteriores, especialmente `smart-matching`, `Smart Matching` y otros identificadores que no correspondan a Amor de Patitas.

## 4. Reglas para realizar los cambios

1. Utiliza `Amor de Patitas` como nombre visible del producto.
2. Utiliza `amor-de-patitas` como identificador técnico cuando corresponda.
3. Conserva la carpeta física `amor_de_patitas`.
4. Actualiza las referencias inconsistentes en documentación y configuración.
5. Si existe `package-lock.json`, mantenlo sincronizado con `package.json`.
6. No cambies nombres de entidades, tablas, funciones o módulos de negocio únicamente porque tengan una nomenclatura diferente. Primero determina si representan el nombre del proyecto o un concepto funcional.
7. No renombres recursos de AWS que puedan provocar la eliminación o recreación de infraestructura.
8. No modifiques identificadores de Cognito, DynamoDB, S3, Amplify o recursos desplegados sin justificar previamente el impacto.
9. No cambies lógica de negocio.
10. No reconstruyas el proyecto ni generes archivos innecesarios.

## 5. Restricciones

Esta tarea es exclusivamente de normalización de identidad y nomenclatura.

NO debes:
- Implementar autenticación.
- Implementar funcionalidades de perfiles.
- Modificar el motor de matching.
- Implementar Bedrock o Titan.
- Corregir todavía los demás hallazgos de la auditoría.
- Instalar dependencias.
- Desplegar infraestructura AWS.
- Cambiar versiones de Angular, Node o Amplify.
- Eliminar archivos o funcionalidades existentes.

## 6. Validaciones

Después de los cambios:

- Comprueba que no queden referencias incorrectas al nombre anterior del proyecto.
- Verifica que `package.json` y `package-lock.json` sean consistentes, si ambos existen.
- Verifica que Angular conserve una configuración válida.
- Ejecuta únicamente verificaciones que ya puedan realizarse con las dependencias disponibles.
- No afirmes que una compilación fue exitosa si no se ejecutó correctamente.

## 7. Informe final

Entrega:

1. Archivos revisados.
2. Archivos modificados.
3. Nombre anterior encontrado y nombre nuevo aplicado.
4. Referencias que decidiste conservar y por qué.
5. Posibles impactos en Amplify o AWS.
6. Comandos ejecutados y resultados.
7. Confirmación de que no modificaste funcionalidades de negocio.

**Criterio de aceptación:** el repositorio debe identificarse consistentemente como Amor de Patitas, sin cambios funcionales ni modificaciones innecesarias de infraestructura.