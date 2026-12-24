import type { Schema } from '../../data/resource.js';
import { env } from '$amplify/env/create-profile';
import { authenticatedUserId } from '../shared/application/identity.js';
import { safely } from '../shared/application/safe-handler.js';
import { composeCreateProfileUseCase } from './composition/dependencies.js';

let useCasePromise: ReturnType<typeof composeCreateProfileUseCase> | undefined;

export const handler: Schema['createProfile']['functionHandler'] = (event) => safely(async () => {
  const ownerId = authenticatedUserId(event.identity);
  useCasePromise ??= composeCreateProfileUseCase(env);
  const profile = await (await useCasePromise).execute(event.arguments, ownerId);
  return profile.id;
});
