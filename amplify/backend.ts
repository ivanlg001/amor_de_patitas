import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource.js';
import { data } from './data/resource.js';
import { storage } from './storage/resource.js';
import { createProfile } from './functions/create-profile/resource.js';
import { generateEmbeddings } from './functions/generate-embeddings/resource.js';
import { executeMatching } from './functions/execute-matching/resource.js';
import { explainMatch } from './functions/explain-match/resource.js';
export const backend = defineBackend({ auth, data, storage, createProfile, generateEmbeddings, executeMatching, explainMatch });
