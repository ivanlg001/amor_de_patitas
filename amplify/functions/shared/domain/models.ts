export interface Profile {
  readonly id: string;
  readonly ownerId: string;
  readonly displayName: string;
  readonly attributes: Readonly<Record<string, string>>;
}

export interface MatchResult {
  readonly id: string;
  readonly ownerId: string;
  readonly profileId: string;
  readonly candidateProfileId: string;
  readonly score: number | null;
}

export interface ProfileRepository {
  create(displayName: string, ownerId: string): Promise<Profile>;
  getById(id: string): Promise<Profile | null>;
  listCandidates(ownerId: string, excludingProfileId: string, limit: number): Promise<readonly Profile[]>;
  getMatchResultById(id: string): Promise<MatchResult | null>;
}
