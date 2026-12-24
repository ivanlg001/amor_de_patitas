import { z } from 'zod';
import { InvalidInputError, ResourceNotFoundError } from '../../shared/domain/errors.js';
import type { EmbeddingProvider, EmbeddingStore } from '../../shared/domain/providers.js';
import type { ProfileRepository } from '../../shared/domain/models.js';

const inputSchema = z.object({ profileId: z.string().trim().min(1).max(128) }).strict();

export class GenerateEmbeddingsUseCase {
  constructor(private readonly profiles: ProfileRepository, private readonly provider: EmbeddingProvider, private readonly store: EmbeddingStore) {}

  async execute(input: unknown, ownerId: string): Promise<void> {
    const parsed = inputSchema.safeParse(input);
    if (!parsed.success) throw new InvalidInputError();
    const profile = await this.profiles.getById(parsed.data.profileId);
    if (!profile || profile.ownerId !== ownerId) throw new ResourceNotFoundError();
    const embedding = await this.provider.embed(profile);
    await this.store.save(profile.id, ownerId, embedding);
  }
}
