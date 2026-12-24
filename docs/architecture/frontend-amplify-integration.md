# Integración frontend con Amplify

Angular no debe conocer los clientes generados ni el SDK en componentes. `core/integrations/amplify` es la única frontera de infraestructura y ofrece adaptadores/fachadas de Auth, Data y Storage a la capa de aplicación de cada feature. Las páginas consumen servicios de aplicación; estos expresan necesidades de UI y delegan al puerto; el adaptador traduce a operaciones Amplify y normaliza errores.

La configuración se inicializa una vez en el arranque mediante `Amplify.configure` cuando `amplify_outputs.json` esté disponible en el entorno de ejecución. El archivo generado no se versiona. No incluir claves AWS, tokens ni secretos en variables frontend. La autorización efectiva se valida en el backend y las reglas de Storage/Data existentes continúan como fuente de control.

Las operaciones custom (`createProfile`, `executeMatching`, `generateEmbeddings`, `explainMatch`) se exponen desde adaptadores tipados de Data, no desde componentes. Reutilizar `Schema` generado por Amplify y `packages/shared-contracts`; no copiar contratos ni cambiar funciones Lambda desde el frontend.

No se añade configuración de entorno todavía: el repositorio no tiene `src/environments` ni un `amplify_outputs.json`. Al preparar despliegue local/CI, definir el origen del archivo generado y su exclusión de Git antes de habilitar la configuración.
