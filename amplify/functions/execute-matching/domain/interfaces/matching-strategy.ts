import type { Profile } from './profile.repository.js';
export interface MatchScore { readonly profileId: string; readonly score: number }
export interface MatchingStrategy { score(source: Profile, candidates: readonly Profile[]): readonly MatchScore[] }
