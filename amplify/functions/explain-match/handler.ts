import type { Schema } from '../../data/resource.js';
import { env } from '$amplify/env/explain-match';
import { authenticatedUserId } from '../shared/application/identity.js';
import { safely } from '../shared/application/safe-handler.js';
import { composeExplainMatchUseCase } from './composition/dependencies.js';

let useCasePromise: ReturnType<typeof composeExplainMatchUseCase> | undefined;

export const handler: Schema['explainMatch']['functionHandler'] = (event) => safely(async () => {
  const ownerId = authenticatedUserId(event.identity);
  useCasePromise ??= composeExplainMatchUseCase(env);
  return (await useCasePromise).execute(event.arguments, ownerId);
});
