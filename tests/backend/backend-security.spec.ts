import { describe, expect, it, vi } from 'vitest';
import { CreateProfileUseCase } from '../../amplify/functions/create-profile/application/create-profile.use-case.js';
import { ExecuteMatchingUseCase } from '../../amplify/functions/execute-matching/application/execute-matching.use-case.js';
import { MatchingEngineService } from '../../amplify/functions/execute-matching/domain/services/matching-engine.service.js';
import type { MatchingStrategy } from '../../amplify/functions/execute-matching/domain/interfaces/matching-strategy.js';
import { GenerateEmbeddingsUseCase } from '../../amplify/functions/generate-embeddings/application/generate-embeddings.use-case.js';
import { ExplainMatchUseCase } from '../../amplify/functions/explain-match/application/explain-match.use-case.js';
import { authenticatedUserId } from '../../amplify/functions/shared/application/identity.js';
import { safely } from '../../amplify/functions/shared/application/safe-handler.js';
import { InMemoryProfileRepository } from './in-memory-profile.repository.js';

describe('backend authorization and validation', () => {
  it('requires a Cognito subject and rejects absent or non-Cognito identity', () => {
    expect(() => authenticatedUserId(undefined)).toThrow('Authentication is required.');
    expect(() => authenticatedUserId({ username: 'someone' })).toThrow('Authentication is required.');
    expect(authenticatedUserId({ sub: 'user-1' })).toBe('user-1');
  });

  it('validates profile input and sets the owner from authenticated context', async () => {
    const repository = new InMemoryProfileRepository();
    const useCase = new CreateProfileUseCase(repository);
    await expect(useCase.execute({ displayName: '   ' }, 'user-1')).rejects.toThrow('The request is invalid.');
    await expect(useCase.execute({ displayName: 'Paco', owner: 'attacker' }, 'user-1')).rejects.toThrow('The request is invalid.');
    await expect(useCase.execute({ displayName: 'Paco' }, 'user-1')).resolves.toMatchObject({ ownerId: 'user-1', displayName: 'Paco' });
  });

  it('rejects matching requests for another owner before listing candidates', async () => {
    const repository = new InMemoryProfileRepository();
    repository.profiles.set('foreign', { id: 'foreign', ownerId: 'user-2', displayName: 'Private', attributes: {} });
    const listCandidates = vi.spyOn(repository, 'listCandidates');
    const strategy: MatchingStrategy = { score: vi.fn(() => []) };
    const useCase = new ExecuteMatchingUseCase(repository, new MatchingEngineService(strategy));

    await expect(useCase.execute({ profileId: 'foreign', limit: 1000 }, 'user-1')).rejects.toThrow('The request is invalid.');
    await expect(useCase.execute({ profileId: 'foreign' }, 'user-1')).rejects.toThrow('The requested resource was not found.');
    expect(listCandidates).not.toHaveBeenCalled();
    expect(strategy.score).not.toHaveBeenCalled();
  });

  it('passes owned candidates through injected repository and strategy dependencies', async () => {
    const repository = new InMemoryProfileRepository();
    repository.profiles.set('source', { id: 'source', ownerId: 'user-1', displayName: 'Mine', attributes: {} });
    const candidate = { id: 'candidate', ownerId: 'user-1', displayName: 'Candidate', attributes: {} };
    const foreign = { id: 'foreign', ownerId: 'user-2', displayName: 'Private', attributes: {} };
    repository.profiles.set(candidate.id, candidate);
    repository.profiles.set(foreign.id, foreign);
    vi.spyOn(repository, 'listCandidates').mockResolvedValue([candidate, foreign]);
    const score = vi.fn<MatchingStrategy['score']>(() => []);
    const strategy: MatchingStrategy = { score };
    const useCase = new ExecuteMatchingUseCase(repository, new MatchingEngineService(strategy));

    await expect(useCase.execute({ profileId: 'source', limit: 1 }, 'user-1')).resolves.toEqual([]);
    expect(score).toHaveBeenCalledTimes(1);
    expect(score.mock.calls[0]?.[1]).toEqual([{ id: 'candidate', ownerId: 'user-1', displayName: 'Candidate', attributes: {} }]);
  });

  it('authorizes the source before embedding and persistence are invoked', async () => {
    const repository = new InMemoryProfileRepository();
    repository.profiles.set('foreign', { id: 'foreign', ownerId: 'user-2', displayName: 'Private', attributes: {} });
    const provider = { embed: vi.fn(async () => [0.2]) };
    const store = { save: vi.fn(async () => undefined) };
    const useCase = new GenerateEmbeddingsUseCase(repository, provider, store);

    await expect(useCase.execute({ profileId: 'foreign' }, 'user-1')).rejects.toThrow('The requested resource was not found.');
    expect(provider.embed).not.toHaveBeenCalled();
    expect(store.save).not.toHaveBeenCalled();
  });

  it('passes an owned profile through injected embedding provider and store', async () => {
    const repository = new InMemoryProfileRepository();
    repository.profiles.set('own', { id: 'own', ownerId: 'user-1', displayName: 'Mine', attributes: {} });
    const provider = { embed: vi.fn(async () => [0.2]) };
    const store = { save: vi.fn(async () => undefined) };
    const useCase = new GenerateEmbeddingsUseCase(repository, provider, store);

    await expect(useCase.execute({ profileId: 'own' }, 'user-1')).resolves.toBeUndefined();
    expect(provider.embed).toHaveBeenCalledWith(repository.profiles.get('own'));
    expect(store.save).toHaveBeenCalledWith('own', 'user-1', [0.2]);
  });

  it('checks ownership of a match result and both profiles before requesting an explanation', async () => {
    const repository = new InMemoryProfileRepository();
    repository.matchResults.set('result-1', { id: 'result-1', ownerId: 'user-2', profileId: 'p1', candidateProfileId: 'p2', score: null });
    const explanations = { explain: vi.fn(async () => 'unused') };
    const useCase = new ExplainMatchUseCase(repository, explanations);

    await expect(useCase.execute({ matchResultId: 'result-1' }, 'user-1')).rejects.toThrow('The requested resource was not found.');
    expect(explanations.explain).not.toHaveBeenCalled();
  });

  it('rejects a result whose candidate profile is owned by another user', async () => {
    const repository = new InMemoryProfileRepository();
    repository.matchResults.set('result-1', { id: 'result-1', ownerId: 'user-1', profileId: 'p1', candidateProfileId: 'p2', score: null });
    repository.profiles.set('p1', { id: 'p1', ownerId: 'user-1', displayName: 'Mine', attributes: {} });
    repository.profiles.set('p2', { id: 'p2', ownerId: 'user-2', displayName: 'Not mine', attributes: {} });
    const explanations = { explain: vi.fn(async () => 'unused') };
    const useCase = new ExplainMatchUseCase(repository, explanations);

    await expect(useCase.execute({ matchResultId: 'result-1' }, 'user-1')).rejects.toThrow('The requested resource was not found.');
    expect(explanations.explain).not.toHaveBeenCalled();
  });

  it('does not expose repository error details to callers', async () => {
    const repository = new InMemoryProfileRepository();
    vi.spyOn(repository, 'create').mockRejectedValue(new Error('sensitive database detail'));
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const useCase = new CreateProfileUseCase(repository);

    await expect(safely(() => useCase.execute({ displayName: 'Paco' }, 'user-1')))
      .rejects.toThrow('The operation could not be completed.');
    expect(log).toHaveBeenCalledWith(JSON.stringify({ event: 'backend_operation_failed', code: 'INTERNAL' }));
    log.mockRestore();
  });
});
