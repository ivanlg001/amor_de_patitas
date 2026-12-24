import { describe, expect, it } from 'vitest';
import { DependencyNotConfiguredError } from '../../../shared/domain/errors.js';
import { UnconfiguredMatchingStrategy } from './unconfigured-matching.strategy.js';

describe('UnconfiguredMatchingStrategy', () => {
  it('fails closed instead of returning invented match scores', () => {
    const source = { id: 'source', ownerId: 'user-1', displayName: 'Source', attributes: {} };
    expect(() => new UnconfiguredMatchingStrategy().score(source, [])).toThrow(DependencyNotConfiguredError);
  });
});
