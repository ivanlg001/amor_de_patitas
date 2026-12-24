import { z } from 'zod';
import { InvalidInputError } from '../../shared/domain/errors.js';
import type { Profile, ProfileRepository } from '../../shared/domain/models.js';

const inputSchema = z.object({ displayName: z.string().trim().min(1).max(80) }).strict();

export class CreateProfileUseCase {
  constructor(private readonly profiles: ProfileRepository) {}

  async execute(input: unknown, ownerId: string): Promise<Profile> {
    const parsed = inputSchema.safeParse(input);
    if (!parsed.success) throw new InvalidInputError();
    return this.profiles.create(parsed.data.displayName, ownerId);
  }
}
