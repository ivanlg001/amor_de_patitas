import type { Schema } from '../../data/resource.js';
import { env } from '$amplify/env/generate-embeddings';
import { authenticatedUserId } from '../shared/application/identity.js';
import { safely } from '../shared/application/safe-handler.js';
import { composeGenerateEmbeddingsUseCase } from './composition/dependencies.js';

let useCasePromise: ReturnType<typeof composeGenerateEmbeddingsUseCase> | undefined;

export const handler: Schema['generateEmbeddings']['functionHandler'] = (event) => safely(async () => {
  const ownerId = authenticatedUserId(event.identity);
  useCasePromise ??= composeGenerateEmbeddingsUseCase(env);
  await (await useCasePromise).execute(event.arguments, ownerId);
  return true;
});
