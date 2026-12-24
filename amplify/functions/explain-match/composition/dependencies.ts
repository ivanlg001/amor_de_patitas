import { ExplainMatchUseCase } from '../application/explain-match.use-case.js';
import { AmplifyProfileRepository } from '../../shared/infrastructure/amplify-profile.repository.js';
import { UnconfiguredExplanationProvider } from '../../shared/infrastructure/unconfigured-providers.js';
import { createAmplifyDataClient, type DataClientEnv } from '../../shared/infrastructure/amplify-data.client.js';

export async function composeExplainMatchUseCase(env: DataClientEnv): Promise<ExplainMatchUseCase> {
  const client = await createAmplifyDataClient(env);
  return new ExplainMatchUseCase(new AmplifyProfileRepository(client), new UnconfiguredExplanationProvider());
}
