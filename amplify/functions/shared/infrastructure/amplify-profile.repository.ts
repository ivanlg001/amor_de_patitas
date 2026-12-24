import type { AmplifyDataClient } from './amplify-data.client.js';
import { PersistenceFailureError } from '../domain/errors.js';
import type { MatchResult, Profile, ProfileRepository } from '../domain/models.js';

export class AmplifyProfileRepository implements ProfileRepository {
  constructor(private readonly client: AmplifyDataClient) {}

  async create(displayName: string, ownerId: string): Promise<Profile> {
    const { data, errors } = await this.client.models.Profile.create({ displayName, owner: ownerId });
    if (errors?.length || !data) throw new PersistenceFailureError();
    return this.toProfile(data);
  }

  async getById(id: string): Promise<Profile | null> {
    const { data, errors } = await this.client.models.Profile.get({ id });
    if (errors?.length) throw new PersistenceFailureError();
    return data ? this.toProfile(data) : null;
  }

  async listCandidates(ownerId: string, excludingProfileId: string, limit: number): Promise<readonly Profile[]> {
    const { data, errors } = await this.client.models.Profile.list({ filter: { owner: { eq: ownerId } }, limit });
    if (errors?.length) throw new PersistenceFailureError();
    return (data ?? []).filter((profile) => profile.id !== excludingProfileId).map((profile) => this.toProfile(profile));
  }

  async getMatchResultById(id: string): Promise<MatchResult | null> {
    const { data, errors } = await this.client.models.MatchResult.get({ id });
    if (errors?.length) throw new PersistenceFailureError();
    if (!data) return null;
    if (!data.owner) throw new PersistenceFailureError();
    return {
      id: data.id,
      ownerId: data.owner,
      profileId: data.profileId,
      candidateProfileId: data.candidateProfileId,
      score: data.score ?? null,
    };
  }

  private toProfile(data: NonNullable<Awaited<ReturnType<AmplifyDataClient['models']['Profile']['get']>>['data']>): Profile {
    if (!data.owner) throw new PersistenceFailureError();
    return { id: data.id, ownerId: data.owner, displayName: data.displayName, attributes: {} };
  }
}
