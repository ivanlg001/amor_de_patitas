import { z } from 'zod';
import { InvalidInputError, ResourceNotFoundError } from '../../shared/domain/errors.js';
import type { ProfileRepository } from '../../shared/domain/models.js';
import type { MatchingEngineService } from '../domain/services/matching-engine.service.js';

const inputSchema = z.object({ profileId: z.string().trim().min(1).max(128), limit: z.number().int().min(1).max(50).default(20) }).strict();

export class ExecuteMatchingUseCase {
  constructor(private readonly profiles: ProfileRepository, private readonly engine: MatchingEngineService) {}

  async execute(input: unknown, ownerId: string) {
    const parsed = inputSchema.safeParse(input);
    if (!parsed.success) throw new InvalidInputError();

    const source = await this.profiles.getById(parsed.data.profileId);
    if (!source || source.ownerId !== ownerId) throw new ResourceNotFoundError();
    const candidates = await this.profiles.listCandidates(ownerId, source.id, parsed.data.limit);
    const authorizedCandidates = candidates.filter((candidate) => candidate.ownerId === ownerId && candidate.id !== source.id);
    return this.engine.score(source, authorizedCandidates);
  }
}
