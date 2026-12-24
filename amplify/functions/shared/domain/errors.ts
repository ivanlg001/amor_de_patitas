export type ApplicationErrorCode =
  | 'UNAUTHENTICATED'
  | 'INVALID_INPUT'
  | 'RESOURCE_NOT_FOUND'
  | 'DEPENDENCY_NOT_CONFIGURED'
  | 'PERSISTENCE_FAILURE';

const publicMessages: Record<ApplicationErrorCode, string> = {
  UNAUTHENTICATED: 'Authentication is required.',
  INVALID_INPUT: 'The request is invalid.',
  RESOURCE_NOT_FOUND: 'The requested resource was not found.',
  DEPENDENCY_NOT_CONFIGURED: 'This operation is not available yet.',
  PERSISTENCE_FAILURE: 'The operation could not be completed.',
};

export class ApplicationError extends Error {
  readonly publicMessage: string;

  constructor(readonly code: ApplicationErrorCode) {
    super(publicMessages[code]);
    this.name = 'ApplicationError';
    this.publicMessage = publicMessages[code];
  }
}

export class UnauthorizedError extends ApplicationError {
  constructor() { super('UNAUTHENTICATED'); }
}

export class InvalidInputError extends ApplicationError {
  constructor() { super('INVALID_INPUT'); }
}

export class ResourceNotFoundError extends ApplicationError {
  constructor() { super('RESOURCE_NOT_FOUND'); }
}

export class DependencyNotConfiguredError extends ApplicationError {
  constructor() { super('DEPENDENCY_NOT_CONFIGURED'); }
}

export class PersistenceFailureError extends ApplicationError {
  constructor() { super('PERSISTENCE_FAILURE'); }
}
