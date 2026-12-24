import { CreateProfileUseCase } from '../application/create-profile.use-case.js';
import { AmplifyProfileRepository } from '../../shared/infrastructure/amplify-profile.repository.js';
import { createAmplifyDataClient, type DataClientEnv } from '../../shared/infrastructure/amplify-data.client.js';

export async function composeCreateProfileUseCase(env: DataClientEnv): Promise<CreateProfileUseCase> {
  const client = await createAmplifyDataClient(env);
  return new CreateProfileUseCase(new AmplifyProfileRepository(client));
}
