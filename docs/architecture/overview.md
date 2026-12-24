# Arquitectura

```mermaid
flowchart LR
 UI[Angular] --> API[Amplify Data / AppSync]
 API --> APP[Application]
 APP --> DOM[Matching domain]
 APP --> INF[Infrastructure adapters]
 INF --> AWS[(DynamoDB / S3 / Bedrock)]
```

El motor queda dentro del backend modular. Los puertos de dominio aíslan repositorio y proveedores externos. La cuenta AWS y sandbox se configuran fuera del repositorio.
