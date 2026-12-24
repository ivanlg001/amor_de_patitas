import { defineFunction } from '@aws-amplify/backend';
export const executeMatching = defineFunction({ name: 'execute-matching', entry: './handler.ts', timeoutSeconds: 30 });
