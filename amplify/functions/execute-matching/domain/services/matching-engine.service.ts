import type { MatchingStrategy } from '../interfaces/matching-strategy.js';
import type { Profile } from '../../../shared/domain/models.js';
export class MatchingEngineService {
  constructor(private readonly strategy: MatchingStrategy) {}
  score(source: Profile, candidates: readonly Profile[]) { return this.strategy.score(source, candidates); }
}
