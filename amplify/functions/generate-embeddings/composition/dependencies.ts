import { GenerateEmbeddingsUseCase } from '../application/generate-embeddings.use-case.js';
import { AmplifyProfileRepository } from '../../shared/infrastructure/amplify-profile.repository.js';
import { UnconfiguredEmbeddingProvider, UnconfiguredEmbeddingStore } from '../../shared/infrastructure/unconfigured-providers.js';
import { createAmplifyDataClient, type DataClientEnv } from '../../shared/infrastructure/amplify-data.client.js';

export async function composeGenerateEmbeddingsUseCase(env: DataClientEnv): Promise<GenerateEmbeddingsUseCase> {
  const client = await createAmplifyDataClient(env);
  return new GenerateEmbeddingsUseCase(
    new AmplifyProfileRepository(client),
    new UnconfiguredEmbeddingProvider(),
    new UnconfiguredEmbeddingStore(),
  );
}
