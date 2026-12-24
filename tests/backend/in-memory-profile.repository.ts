import type { MatchResult, Profile, ProfileRepository } from '../../amplify/functions/shared/domain/models.js';

export class InMemoryProfileRepository implements ProfileRepository {
  readonly profiles = new Map<string, Profile>();
  readonly matchResults = new Map<string, MatchResult>();
  private nextId = 1;

  async create(displayName: string, ownerId: string): Promise<Profile> {
    const profile: Profile = { id: `profile-${this.nextId++}`, ownerId, displayName, attributes: {} };
    this.profiles.set(profile.id, profile);
    return profile;
  }

  async getById(id: string): Promise<Profile | null> { return this.profiles.get(id) ?? null; }

  async listCandidates(ownerId: string, excludingProfileId: string, limit: number): Promise<readonly Profile[]> {
    return [...this.profiles.values()]
      .filter((profile) => profile.ownerId === ownerId && profile.id !== excludingProfileId)
      .slice(0, limit);
  }

  async getMatchResultById(id: string): Promise<MatchResult | null> { return this.matchResults.get(id) ?? null; }
}
