import { defineFunction } from '@aws-amplify/backend';
export const generateEmbeddings = defineFunction({ name: 'generate-embeddings', entry: './handler.ts' });
