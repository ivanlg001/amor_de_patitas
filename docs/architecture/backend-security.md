# Backend authorization and function permissions

All custom Data operations require an authenticated Cognito user. Each handler extracts the Cognito `sub`; a missing or non-Cognito identity is rejected. Profile ownership is derived from that subject and is not accepted as client input.

The Profile and MatchResult models use owner authorization bound to `sub`. Lambda functions also use IAM to call Amplify Data. Amplify Gen 2 exposes `allow.resource(function)` at schema scope, so the resource grants are narrowed to operation types and application use cases repeat ownership checks before reading or acting on records.

| Function | Data API permission | Application authorization |
| --- | --- | --- |
| create-profile | mutate | Authenticated subject is assigned as owner; client cannot submit an owner field. |
| execute-matching | query | Source profile must belong to caller; candidate query is restricted to caller-owned profiles and bounded to 1–50. |
| generate-embeddings | query | Requested profile must belong to caller. No Bedrock/Titan permission is granted. |
| explain-match | query | Result and both referenced profiles must belong to caller. No Bedrock permission is granted. |

The Amplify Data adapter uses the generated Data client configuration and schema types. Persistence exceptions are converted to a generic public error. Logs contain only a fixed event and error category, not input, profile data, credentials, or stack traces.

Embeddings, embedding persistence, matching strategy, and explanation provider are explicitly unconfigured. Those operations return a safe unavailable error after authorization. The matching module does not emit placeholder scores.

No AWS deployment or deployed resource mutation was performed. A sandbox/deployment check remains necessary to validate synthesized IAM and AppSync authorization against an AWS account.
