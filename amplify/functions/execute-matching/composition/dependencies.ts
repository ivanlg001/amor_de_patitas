import { ExecuteMatchingUseCase } from '../application/execute-matching.use-case.js';
import { MatchingEngineService } from '../domain/services/matching-engine.service.js';
import { UnconfiguredMatchingStrategy } from '../infrastructure/strategies/unconfigured-matching.strategy.js';
import { AmplifyProfileRepository } from '../../shared/infrastructure/amplify-profile.repository.js';
import { createAmplifyDataClient, type DataClientEnv } from '../../shared/infrastructure/amplify-data.client.js';

export async function composeExecuteMatchingUseCase(env: DataClientEnv): Promise<ExecuteMatchingUseCase> {
  const client = await createAmplifyDataClient(env);
  const profiles = new AmplifyProfileRepository(client);
  const engine = new MatchingEngineService(new UnconfiguredMatchingStrategy());
  return new ExecuteMatchingUseCase(profiles, engine);
}
