# Amplify adapters

Frontera única para `aws-amplify`: adaptadores de Auth, Data y Storage y operaciones custom. Importar tipos generados desde `amplify/data/resource` cuando proceda; no copiar el esquema ni exponer el cliente Amplify a componentes. La configuración de entorno solo aporta `amplify_outputs.json` generado localmente o por el proceso de despliegue; nunca credenciales.
