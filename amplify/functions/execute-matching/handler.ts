import type { Schema } from '../../data/resource.js';
import { env } from '$amplify/env/execute-matching';
import { authenticatedUserId } from '../shared/application/identity.js';
import { safely } from '../shared/application/safe-handler.js';
import { composeExecuteMatchingUseCase } from './composition/dependencies.js';

let useCasePromise: ReturnType<typeof composeExecuteMatchingUseCase> | undefined;

export const handler: Schema['executeMatching']['functionHandler'] = (event) => safely(async () => {
  const ownerId = authenticatedUserId(event.identity);
  useCasePromise ??= composeExecuteMatchingUseCase(env);
  return [...(await (await useCasePromise).execute(event.arguments, ownerId))];
});
