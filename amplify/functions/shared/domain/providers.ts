import type { MatchResult, Profile } from './models.js';

export interface EmbeddingProvider {
  embed(profile: Profile): Promise<readonly number[]>;
}

export interface EmbeddingStore {
  save(profileId: string, ownerId: string, embedding: readonly number[]): Promise<void>;
}

export interface ExplanationProvider {
  explain(input: { readonly result: MatchResult; readonly source: Profile; readonly candidate: Profile }): Promise<string>;
}
