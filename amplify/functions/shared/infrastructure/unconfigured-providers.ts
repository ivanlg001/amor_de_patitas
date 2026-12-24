import { DependencyNotConfiguredError } from '../domain/errors.js';
import type { EmbeddingProvider, EmbeddingStore, ExplanationProvider } from '../domain/providers.js';
import type { MatchResult, Profile } from '../domain/models.js';

export class UnconfiguredEmbeddingProvider implements EmbeddingProvider {
  async embed(_profile: Profile): Promise<readonly number[]> { void _profile; throw new DependencyNotConfiguredError(); }
}

export class UnconfiguredEmbeddingStore implements EmbeddingStore {
  async save(_profileId: string, _ownerId: string, _embedding: readonly number[]): Promise<void> {
    void _profileId;
    void _ownerId;
    void _embedding;
    throw new DependencyNotConfiguredError();
  }
}

export class UnconfiguredExplanationProvider implements ExplanationProvider {
  async explain(_input: { readonly result: MatchResult; readonly source: Profile; readonly candidate: Profile }): Promise<string> {
    void _input;
    throw new DependencyNotConfiguredError();
  }
}
