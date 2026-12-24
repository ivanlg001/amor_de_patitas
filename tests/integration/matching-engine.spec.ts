import { describe, expect, it } from 'vitest';
import { MatchingEngineService } from '../../amplify/functions/execute-matching/domain/services/matching-engine.service.js';
import type { Profile } from '../../amplify/functions/shared/domain/models.js';
import type { MatchingStrategy } from '../../amplify/functions/execute-matching/domain/interfaces/matching-strategy.js';
describe('MatchingEngineService', () => {
  it('returns an empty list when there are no candidates', async () => {
    const source: Profile = { id: 'p1', ownerId: 'user-1', displayName: 'Paco', attributes: {} };
    const strategy: MatchingStrategy = { score: () => [] };
    expect(new MatchingEngineService(strategy).score(source, [])).toEqual([]);
  });
});
