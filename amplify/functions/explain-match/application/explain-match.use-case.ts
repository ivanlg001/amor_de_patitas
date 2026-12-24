import { z } from 'zod';
import { InvalidInputError, ResourceNotFoundError } from '../../shared/domain/errors.js';
import type { ExplanationProvider } from '../../shared/domain/providers.js';
import type { ProfileRepository } from '../../shared/domain/models.js';

const inputSchema = z.object({ matchResultId: z.string().trim().min(1).max(128) }).strict();

export class ExplainMatchUseCase {
  constructor(private readonly profiles: ProfileRepository, private readonly explanations: ExplanationProvider) {}

  async execute(input: unknown, ownerId: string): Promise<string> {
    const parsed = inputSchema.safeParse(input);
    if (!parsed.success) throw new InvalidInputError();
    const result = await this.profiles.getMatchResultById(parsed.data.matchResultId);
    if (!result || result.ownerId !== ownerId) throw new ResourceNotFoundError();

    const [source, candidate] = await Promise.all([
      this.profiles.getById(result.profileId),
      this.profiles.getById(result.candidateProfileId),
    ]);
    if (!source || !candidate || source.ownerId !== ownerId || candidate.ownerId !== ownerId) {
      throw new ResourceNotFoundError();
    }
    return this.explanations.explain({ result, source, candidate });
  }
}
