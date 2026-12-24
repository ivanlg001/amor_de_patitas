import { UnauthorizedError } from '../domain/errors.js';

export function authenticatedUserId(identity: unknown): string {
  if (typeof identity !== 'object' || identity === null || !('sub' in identity)) {
    throw new UnauthorizedError();
  }

  const subject = identity.sub;
  if (typeof subject !== 'string' || subject.trim().length === 0) {
    throw new UnauthorizedError();
  }

  return subject;
}
