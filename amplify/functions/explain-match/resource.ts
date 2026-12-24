import { defineFunction } from '@aws-amplify/backend';
export const explainMatch = defineFunction({ name: 'explain-match', entry: './handler.ts' });
