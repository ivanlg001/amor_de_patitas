import { a, defineData, type ClientSchema } from '@aws-amplify/backend';
import { createProfile } from '../functions/create-profile/resource.js';
import { executeMatching } from '../functions/execute-matching/resource.js';
import { generateEmbeddings } from '../functions/generate-embeddings/resource.js';
import { explainMatch } from '../functions/explain-match/resource.js';

const schema = a.schema({
  Profile: a.model({ displayName: a.string().required() }),
  MatchResult: a.model({ profileId: a.string().required(), candidateProfileId: a.string().required(), score: a.float() }),
  createProfile: a.mutation()
    .arguments({ displayName: a.string().required() })
    .returns(a.string())
    .authorization((allow) => [allow.authenticated()])
    .handler(a.handler.function(createProfile)),
  executeMatching: a.query()
    .arguments({ profileId: a.string().required(), limit: a.integer() })
    .returns(a.json().array())
    .authorization((allow) => [allow.authenticated()])
    .handler(a.handler.function(executeMatching)),
  generateEmbeddings: a.mutation()
    .arguments({ profileId: a.string().required() })
    .returns(a.boolean())
    .authorization((allow) => [allow.authenticated()])
    .handler(a.handler.function(generateEmbeddings)),
  explainMatch: a.query()
    .arguments({ matchResultId: a.string().required() })
    .returns(a.string())
    .authorization((allow) => [allow.authenticated()])
    .handler(a.handler.function(explainMatch)),
// Function IAM grants are schema-scoped in Amplify Data. Keep them operation-specific;
// handlers and use cases must also verify ownership before accessing records.
}).authorization((allow) => [
  allow.owner().identityClaim('sub'),
  allow.resource(createProfile).to(['mutate']),
  allow.resource(executeMatching).to(['query']),
  allow.resource(generateEmbeddings).to(['query']),
  allow.resource(explainMatch).to(['query']),
]);

export type Schema = ClientSchema<typeof schema>;
export const data = defineData({ schema, authorizationModes: { defaultAuthorizationMode: 'userPool' } });
