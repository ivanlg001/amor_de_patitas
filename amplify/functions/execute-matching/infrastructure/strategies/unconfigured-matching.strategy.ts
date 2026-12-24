import { DependencyNotConfiguredError } from '../../../shared/domain/errors.js';
import type { MatchingStrategy, MatchScore } from '../../domain/interfaces/matching-strategy.js';
import type { Profile } from '../../../shared/domain/models.js';

export class UnconfiguredMatchingStrategy implements MatchingStrategy {
  score(_source: Profile, _candidates: readonly Profile[]): readonly MatchScore[] {
    void _source;
    void _candidates;
    throw new DependencyNotConfiguredError();
  }
}
